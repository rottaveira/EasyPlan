package ia

import (
	"fmt"
	"math/rand"
	"strings"

	"planofacil/internal/domain"
)

type MockService struct{}

func NewMockService() *MockService { return &MockService{} }

func (m *MockService) GerarRegistroPedagogico(
	textoAula string,
	turma domain.Turma,
	semana domain.Semana,
	bncc []domain.HabilidadeBNCC,
	diasSemAula []domain.DiaInfo,
) (*domain.AIResponse, error) {
	if textoAula == "" {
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
			Confianca:                domain.AIConfianca{Nivel: "baixa", PrecisaRevisaoHumana: true, Motivo: "Material não fornecido"},
		}, nil
	}

	lines := strings.Split(textoAula, "\n")
	trimmedLines := make([]string, 0)
	for _, l := range lines {
		l = strings.TrimSpace(l)
		if l != "" {
			trimmedLines = append(trimmedLines, l)
		}
	}

	// Extract a title from the first meaningful line
	titulo := "Registro de aula"
	if len(trimmedLines) > 0 {
		first := trimmedLines[0]
		if len(first) > 60 {
			first = first[:60] + "..."
		}
		titulo = first
	}

	// Build content summary
	conteudo := textoAula
	if len(conteudo) > 2000 {
		conteudo = conteudo[:2000]
	}

	// Build CONECTAR
	conectar := ""
	conectarUsar := false
	for _, l := range trimmedLines {
		lo := strings.ToLower(l)
		if strings.Contains(lo, "introduz") || strings.Contains(lo, "contexto") || strings.Contains(lo, "conexão") || strings.Contains(lo, "conectar") || strings.Contains(lo, "realidade") {
			conectar = fmt.Sprintf("O conteúdo foi introduzido a partir de %s, estabelecendo uma ponte com a realidade dos alunos.", l)
			conectarUsar = true
			break
		}
	}

	// Build CRESCER (always)
	crescerParts := make([]string, 0)
	for _, l := range trimmedLines {
		lo := strings.ToLower(l)
		if strings.Contains(lo, "ensin") || strings.Contains(lo, "explic") || strings.Contains(lo, "trabalh") || strings.Contains(lo, "conteúdo") || strings.Contains(lo, "leitura") || strings.Contains(lo, "conceito") || strings.Contains(lo, "tema") || strings.Contains(lo, "assunto") || strings.Contains(lo, "aprend") {
			crescerParts = append(crescerParts, l)
		}
	}
	if len(crescerParts) == 0 {
		// Use all lines as content
		crescerParts = trimmedLines
	}
	crescer := "Foi desenvolvida a aula com base no material apresentado. " + strings.Join(crescerParts, " ")
	if len(crescer) > 600 {
		crescer = crescer[:600] + "..."
	}

	// Build COMPARTILHAR
	compartilhar := ""
	compartilharUsar := false
	for _, l := range trimmedLines {
		lo := strings.ToLower(l)
		if strings.Contains(lo, "atividade") || strings.Contains(lo, "reflexão") || strings.Contains(lo, "diálogo") || strings.Contains(lo, "conversa") || strings.Contains(lo, "pergunt") || strings.Contains(lo, "particip") || strings.Contains(lo, "socializ") {
			compartilhar = fmt.Sprintf("Os alunos participaram de atividade relacionada ao conteúdo: %s", l)
			compartilharUsar = true
			break
		}
	}

	// Select BNCC codes (pick 1-3 relevant ones)
	selectedBNCC := []domain.AIAprendizagem{}
	if len(bncc) > 0 {
		count := rand.Intn(3) + 1
		if count > len(bncc) {
			count = len(bncc)
		}
		indices := rand.Perm(len(bncc))[:count]
		for _, idx := range indices {
			selectedBNCC = append(selectedBNCC, domain.AIAprendizagem{Codigo: bncc[idx].Codigo, Descricao: bncc[idx].Descricao})
		}
	}

	// Resources
	recursos := []string{"Bíblia Sagrada", "Quadro branco", "Pincel", "Caderno"}

	// Summary for parents
	resumo := fmt.Sprintf("Os alunos de %s estudaram o tema apresentado na aula de Ensino Religioso.", turma.Label)
	if len(trimmedLines) > 0 {
		first := trimmedLines[0]
		if len(first) > 80 {
			first = first[:80]
		}
		resumo = fmt.Sprintf("Os alunos de %s trabalharam com: %s.", turma.Label, first)
	}

	return &domain.AIResponse{
		Conteudo:                 domain.AIConteudo{Titulo: titulo, Texto: conteudo, UsoNoPDF: true},
		Conectar:                 domain.AIEixo{Texto: conectar, UsoNoPDF: conectarUsar},
		Crescer:                  domain.AIEixo{Texto: crescer, UsoNoPDF: true},
		Compartilhar:             domain.AIEixo{Texto: compartilhar, UsoNoPDF: compartilharUsar},
		RecursosNecessarios:      recursos,
		AprendizagensTrabalhadas: selectedBNCC,
		ParaCasa:                 "",
		ResumoPais:               resumo,
		ObservacoesParaRevisao:   "Gerado com mock — integre um modelo de IA real para registros mais precisos.",
		Confianca:                domain.AIConfianca{Nivel: "media", PrecisaRevisaoHumana: false, Motivo: "Mock — revisão recomendada"},
	}, nil
}

// Ensure interface compliance
var _ domain.AIService = (*MockService)(nil)
