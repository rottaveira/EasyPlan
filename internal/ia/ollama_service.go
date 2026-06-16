package ia

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"math/rand"
	"net/http"
	"strings"
	"time"

	"planofacil/internal/calendar"
	"planofacil/internal/domain"
)

// OllamaService implements AIService using a local Ollama instance.
type OllamaService struct {
	baseURL string
	model   string
	client  *http.Client
}

// NewOllamaService creates a new Ollama-backed AI service.
func NewOllamaService(baseURL, model string) *OllamaService {
	return &OllamaService{
		baseURL: strings.TrimRight(baseURL, "/"),
		model:   model,
		client:  &http.Client{Timeout: 120 * time.Second},
	}
}

type ollamaRequest struct {
	Model    string          `json:"model"`
	Messages []ollamaMessage `json:"messages"`
	Format   json.RawMessage `json:"format,omitempty"`
	Options  *ollamaOptions  `json:"options,omitempty"`
	Stream   bool            `json:"stream"`
}

type ollamaMessage struct {
	Role    string `json:"role"`
	Content string `json:"content"`
}

type ollamaOptions struct {
	Temperature   float64 `json:"temperature"`
	NumPredict    int     `json:"num_predict"`
	TopP          float64 `json:"top_p"`
	RepeatPenalty float64 `json:"repeat_penalty"`
}

type ollamaResponse struct {
	Message struct {
		Content string `json:"content"`
	} `json:"message"`
	Done    bool  `json:"done"`
	EvalDur int64 `json:"eval_duration"`
}

func (s *OllamaService) GerarRegistroPedagogico(
	textoAula string,
	turma domain.Turma,
	semana domain.Semana,
	bncc []domain.HabilidadeBNCC,
	diasSemAula []domain.DiaInfo,
) (*domain.AIResponse, error) {

	if textoAula == "" {
		return s.mockEmpty(), nil
	}

	systemPrompt := s.buildSystemPrompt()

	bnccList := ""
	for _, b := range bncc {
		bnccList += fmt.Sprintf("- %s: %s\n", b.Codigo, b.Descricao)
	}

	fer := ""
	for _, d := range diasSemAula {
		if d.SemAula != "" {
			if fer != "" {
				fer += ", "
			}
			fer += d.Fmt + " — " + d.SemAula
		}
	}

	userPrompt := fmt.Sprintf(`════════════════════════════════════════
DADOS DA AULA
═════════════════════════════════════════
Turma: %s
Segmento: %s
Dia e horário: %s, %s
Semana: %s (%s)
%s

═════════════════════════════════════════
HABILIDADES BNCC DISPONÍVEIS PARA ESTA TURMA
═════════════════════════════════════════
%s

═════════════════════════════════════════
ANOTAÇÕES DE AULA DO PROFESSOR
═════════════════════════════════════════
%s

═════════════════════════════════════════
TAREFA
═════════════════════════════════════════
Com base EXCLUSIVAMENTE nas anotações acima, gere o registro pedagógico descritivo institucional em formato JSON.
NÃO invente nada que não esteja nas anotações.
NÃO use linguagem genérica.
NÃO crie plano de aula — descreva o que foi feito.
Se o material for insuficiente: confianca.nivel "baixa", precisa_revisao_humana: true.`,
		turma.Label, turma.Seg, turma.DiaER, turma.HorarioER,
		semana.N, semana.L,
		fer,
		bnccList,
		s.truncate(textoAula, 4000),
	)

	// JSON schema for structured output
	schemaJSON := `{
		"type": "object",
		"properties": {
			"conteudo": {
				"type": "object",
				"properties": {
					"titulo": {"type": "string"},
					"texto": {"type": "string"},
					"usar_no_pdf": {"type": "boolean"}
				},
				"required": ["titulo", "texto", "usar_no_pdf"]
			},
			"conectar": {
				"type": "object",
				"properties": {
					"texto": {"type": "string"},
					"usar_no_pdf": {"type": "boolean"}
				},
				"required": ["texto", "usar_no_pdf"]
			},
			"crescer": {
				"type": "object",
				"properties": {
					"texto": {"type": "string"},
					"usar_no_pdf": {"type": "boolean"}
				},
				"required": ["texto", "usar_no_pdf"]
			},
			"compartilhar": {
				"type": "object",
				"properties": {
					"texto": {"type": "string"},
					"usar_no_pdf": {"type": "boolean"}
				},
				"required": ["texto", "usar_no_pdf"]
			},
			"recursos_necessarios": {
				"type": "array",
				"items": {"type": "string"}
			},
			"aprendizagens_trabalhadas": {
				"type": "array",
				"items": {
					"type": "object",
					"properties": {
						"codigo": {"type": "string"},
						"descricao": {"type": "string"}
					},
					"required": ["codigo", "descricao"]
				}
			},
			"para_casa": {"type": "string"},
			"resumo_pais": {"type": "string"},
			"observacoes_para_revisao": {"type": "string"},
			"confianca": {
				"type": "object",
				"properties": {
					"nivel": {"type": "string", "enum": ["alta", "media", "baixa"]},
					"precisa_revisao_humana": {"type": "boolean"},
					"motivo": {"type": "string"}
				},
				"required": ["nivel", "precisa_revisao_humana", "motivo"]
			}
		},
		"required": ["conteudo", "conectar", "crescer", "compartilhar", "recursos_necessarios", "aprendizagens_trabalhadas", "para_casa", "resumo_pais", "observacoes_para_revisao", "confianca"]
	}`

	reqBody := ollamaRequest{
		Model: s.model,
		Messages: []ollamaMessage{
			{Role: "system", Content: systemPrompt},
			{Role: "user", Content: userPrompt},
		},
		Format: json.RawMessage(schemaJSON),
		Options: &ollamaOptions{
			Temperature:   0.15,
			NumPredict:    2500,
			TopP:          0.9,
			RepeatPenalty: 1.1,
		},
		Stream: false,
	}

	body, err := json.Marshal(reqBody)
	if err != nil {
		return nil, fmt.Errorf("failed to marshal request: %w", err)
	}

	resp, err := s.client.Post(s.baseURL+"/api/chat", "application/json", bytes.NewReader(body))
	if err != nil {
		return nil, fmt.Errorf("ollama connection error: %w", err)
	}
	defer resp.Body.Close()

	respBody, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, fmt.Errorf("failed to read response: %w", err)
	}

	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("ollama error [%d]: %s", resp.StatusCode, string(respBody))
	}

	var ollamaResp ollamaResponse
	if err := json.Unmarshal(respBody, &ollamaResp); err != nil {
		return nil, fmt.Errorf("failed to parse response: %w", err)
	}

	raw := ollamaResp.Message.Content
	if raw == "" {
		return nil, fmt.Errorf("empty response from ollama")
	}

	// Parse JSON response with repair
	aiResp, err := s.parseJSON(raw)
	if err != nil {
		return nil, fmt.Errorf("failed to parse AI response as JSON: %w\nRaw: %s", err, s.truncate(raw, 500))
	}

	return aiResp, nil
}

func (s *OllamaService) buildSystemPrompt() string {
	return `Você é um assistente pedagógico institucional especializado em Ensino Religioso de escola cristã reformada.

SUA ÚNICA FUNÇÃO é transformar as anotações de aula do professor em um REGISTRO PEDAGÓGICO DESCRITIVO para envio à coordenação.

O QUE VOCÊ NÃO FAZ:
- NÃO cria plano de aula
- NÃO reescreve a aula inteira
- NÃO inventa conteúdo, personagens, dinâmicas ou textos bíblicos ausentes no material
- NÃO usa linguagem informal, devocional ou de sermão
- NÃO copia literalmente as anotações do professor
- NÃO gera texto genérico que poderia servir para qualquer aula

O QUE VOCÊ FAZ:
- Descreve de forma breve, profissional e institucional o que foi efetivamente trabalhado em sala
- Transforma anotações em linguagem pedagógica descritiva
- Usa terceira pessoa e tempo passado
- Frases aceitas: "Foi realizada a leitura...", "Os alunos compreenderam...", "Foi desenvolvida a explicação..."

ESTRUTURA DOS CAMPOS:

CONTEUDO.TITULO: Título curto e direto da aula.

CONECTAR: Descreva como o conteúdo foi introduzido e qual conexão foi feita. 2 a 4 linhas. usar_no_pdf: false se não houver contextualização.

CRESCER (SEMPRE obrigatório): Resuma o que foi efetivamente ensinado. 4 a 8 linhas.

COMPARTILHAR: Descreva como os alunos participaram. 2 a 4 linhas. usar_no_pdf: false se não houver atividade.

APRENDIZAGENS_TRABALHADAS: Use APENAS códigos BNCC fornecidos que realmente se relacionam.

PARA_CASA: Somente se houver tarefa real.

RESUMO_PAIS: 1 frase de até 20 palavras para pais.

RECURSOS_NCESSARIOS: Liste apenas itens mencionados no material.

CONFIANCA: "alta" se material claro, "media" se parcial, "baixa" se insuficiente.

CRITÉRIOS FINAIS:
1. Jamais inventar o que não está no material
2. Princípios bíblicos → de forma pedagógica, nunca devocional
3. Textos curtos, objetivos
4. Acabamento pedagógico de FORMA, jamais de conteúdo

FORMATO: Responda SOMENTE com JSON válido.`

}

func (s *OllamaService) parseJSON(raw string) (*domain.AIResponse, error) {
	// Try to find JSON in the response
	start := strings.Index(raw, "{")
	if start < 0 {
		return nil, fmt.Errorf("no JSON found in response")
	}

	jsonStr := raw[start:]

	// Try parsing directly first
	var resp domain.AIResponse
	if err := json.Unmarshal([]byte(jsonStr), &resp); err == nil {
		return &resp, nil
	}

	// Repair common JSON issues
	jsonStr = s.repairJSON(jsonStr)

	if err := json.Unmarshal([]byte(jsonStr), &resp); err != nil {
		return nil, fmt.Errorf("JSON repair failed: %w", err)
	}

	return &resp, nil
}

func (s *OllamaService) repairJSON(js string) string {
	// Count braces and brackets to fix imbalance
	openBraces := 0
	openBrackets := 0
	inString := false
	escaped := false

	for _, ch := range js {
		if escaped {
			escaped = false
			continue
		}
		if ch == '\\' && inString {
			escaped = true
			continue
		}
		if ch == '"' {
			inString = !inString
			continue
		}
		if inString {
			continue
		}
		switch ch {
		case '{':
			openBraces++
		case '}':
			openBraces--
		case '[':
			openBrackets++
		case ']':
			openBrackets--
		}
	}

	// Close unclosed strings
	if inString {
		js += `"`
	}

	// Close unclosed brackets and braces
	for i := 0; i < openBrackets; i++ {
		js += "]"
	}
	for i := 0; i < openBraces; i++ {
		js += "}"
	}

	return js
}

func (s *OllamaService) truncate(text string, maxLen int) string {
	if len(text) <= maxLen {
		return text
	}
	return text[:maxLen] + "..."
}

func (s *OllamaService) mockEmpty() *domain.AIResponse {
	return &domain.AIResponse{
		Conteudo:                 domain.AIConteudo{Titulo: "Material não fornecido", Texto: "", UsoNoPDF: true},
		Conectar:                 domain.AIEixo{Texto: "", UsoNoPDF: false},
		Crescer:                  domain.AIEixo{Texto: "", UsoNoPDF: false},
		Compartilhar:             domain.AIEixo{Texto: "", UsoNoPDF: false},
		RecursosNecessarios:      []string{"Bíblia Sagrada", "Quadro branco", "Pincel", "Caderno"},
		AprendizagensTrabalhadas: []domain.AIAprendizagem{},
		ParaCasa:                 "",
		ResumoPais:               "Conteúdo será retomado na próxima aula.",
		ObservacoesParaRevisao:   "Material insuficiente para gerar registro completo.",
		Confianca: domain.AIConfianca{
			Nivel: "baixa", PrecisaRevisaoHumana: true, Motivo: "Material não fornecido",
		},
	}
}

// Ensure interface compliance
var _ domain.AIService = (*OllamaService)(nil)

// BNCC reference helper (kept for reference)
func _() { _ = calendar.Semanas() }

// Unused import guard
var _ = rand.Intn
