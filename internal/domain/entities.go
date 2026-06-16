package domain

// ─────────────────────────────────────────────────────────────────────
// DOMAIN ENTITIES — Plano Fácil (Derekh Edu)
// ─────────────────────────────────────────────────────────────────────

// Turma represents a school class section.
type Turma struct {
	Key       string `json:"key"`
	Label     string `json:"label"`
	Seg       string `json:"seg"`       // segmento: ENSINO FUNDAMENTAL 1, etc.
	SegTipo   string `json:"segTipo"`   // F1=tarde, F2=manhã
	Ano       string `json:"ano"`       // chave para BNCC lookup
	Entrada   string `json:"entrada"`   // horário entrada do professor
	DiaER     string `json:"diaER"`     // dia da semana da aula de ER
	HorarioER string `json:"horarioER"` // horário da aula de ER
}

// Semana represents a school week.
type Semana struct {
	N   string `json:"n"`   // número da semana ("01".."46")
	L   string `json:"l"`   // legenda ("12/01 a 16/01")
	S   string `json:"s"`   // data ISO de início (segunda-feira)
	Bim string `json:"bim"` // bimestre ("1º".."4º")
}

// DiaInfo contains info about a specific day.
type DiaInfo struct {
	ISO      string `json:"iso"`      // "2026-01-12"
	Fmt      string `json:"fmt"`      // "12/01"
	SemAula  string `json:"semAula"`  // motivo ou ""
	Evento   string `json:"evento"`   // descrição do evento ou ""
}

// EventoBloqueante defines which event types block ER classes.
type EventoBloqueante string

const (
	EventoEncontroColetivo EventoBloqueante = "Encontro coletivo"
	EventoAvaliacao        EventoBloqueante = "Avaliação"
	EventoRecuperacao      EventoBloqueante = "Recuperação"
	EventoConselhoClasse   EventoBloqueante = "Conselho de Classe"
)

// HabilidadeBNCC represents a BNCC competency code.
type HabilidadeBNCC struct {
	Codigo    string `json:"codigo"`
	Descricao string `json:"descricao"`
}

// GradeSlot is a cell in the weekly schedule grid.
type GradeSlot struct {
	Horario    string `json:"horario"`
	Aula       string `json:"aula"`
	Tipo       string `json:"tipo"` // "aula" or "lanche"
}

// GradeCell contains the ER content for a specific slot in the grid.
type GradeCell struct {
	Conteudo       string `json:"conteudo"`
	Conectar       string `json:"conectar"`
	Crescer        string `json:"crescer"`
	Compartilhar   string `json:"compartilhar"`
	SemAula        bool   `json:"_semAula"`
	MotivoSemAula  string `json:"_motivoSemAula,omitempty"`
	Confianca      *NivelConfianca `json:"_confianca,omitempty"`
}

// NivelConfianca represents the AI confidence level.
type NivelConfianca struct {
	Nivel                string `json:"nivel"` // "alta", "media", "baixa"
	PrecisaRevisaoHumana bool   `json:"precisa_revisao_humana"`
	Motivo               string `json:"motivo"`
}

// ─── AI Response Schema ─────────────────────────────────────────────

// AIConteudo is the content section from AI response.
type AIConteudo struct {
	Titulo     string `json:"titulo"`
	Texto      string `json:"texto"`
	UsoNoPDF   bool   `json:"usar_no_pdf"`
}

// AIEixo is a section (conectar, crescer, compartilhar) from AI.
type AIEixo struct {
	Texto    string `json:"texto"`
	UsoNoPDF bool   `json:"usar_no_pdf"`
}

// AIAprendizagem is a BNCC item from AI response.
type AIAprendizagem struct {
	Codigo    string `json:"codigo"`
	Descricao string `json:"descricao"`
}

// AIConfianca is the confidence metadata from AI.
type AIConfianca struct {
	Nivel                string `json:"nivel"`
	PrecisaRevisaoHumana bool   `json:"precisa_revisao_humana"`
	Motivo               string `json:"motivo"`
}

// AIResponse is the structured response from the AI service.
type AIResponse struct {
	Conteudo               AIConteudo         `json:"conteudo"`
	Conectar               AIEixo             `json:"conectar"`
	Crescer                AIEixo             `json:"crescer"`
	Compartilhar           AIEixo             `json:"compartilhar"`
	RecursosNecessarios    []string           `json:"recursos_necessarios"`
	AprendizagensTrabalhadas []AIAprendizagem  `json:"aprendizagens_trabalhadas"`
	ParaCasa               string             `json:"para_casa"`
	ResumoPais             string             `json:"resumo_pais"`
	ObservacoesParaRevisao string             `json:"observacoes_para_revisao"`
	Confianca              AIConfianca        `json:"confianca"`
}

// ─── Plan Entity ────────────────────────────────────────────────────

// PlanoAula is the complete lesson plan.
type PlanoAula struct {
	ID         string            `json:"id"`
	FileName   string            `json:"fileName"`
	TurmaKey   string            `json:"turmaKey"`
	SemanaIdx  int               `json:"semanaIdx"`
	Cfg        Turma             `json:"cfg"`
	Sem        Semana            `json:"sem"`
	Dias       []DiaInfo         `json:"dias"`
	Grade      map[int]map[string]interface{} `json:"grade"`
	Modo       string            `json:"modo"`
	ResumoPais string            `json:"resumo_pais"`
	Review     ReviewData        `json:"review"`
	SalvadoEm  string            `json:"salvadoEm,omitempty"`
}

// ReviewData holds the editable review fields.
type ReviewData struct {
	Seg    string `json:"seg"`
	Turma  string `json:"turma"`
	Ent    string `json:"ent"`
	Sem    string `json:"sem"`
	Prof   string `json:"prof"`
	Coord  string `json:"coord"`
	Ori    string `json:"ori"`
	Rec    string `json:"rec"`
	BNCC   string `json:"bncc"`
	Casa   string `json:"casa"`
	Contrib string `json:"contrib"`
	Obs    string `json:"obs"`
}

// ─── File Upload Entity ─────────────────────────────────────────────

// UploadedFile represents an uploaded file.
type UploadedFile struct {
	ID         float64  `json:"id"`
	Nome       string   `json:"nome"`
	Texto      string   `json:"texto"`
	TurmaKeys  []string `json:"turmaKeys"`
	SemanaBase *int     `json:"semanaBase"`
	Overrides  map[string]interface{} `json:"overrides"`
	Status     string   `json:"status"` // "lendo", "ok", "erro"
	ForcarGerar bool    `json:"forcarGerar"`
}

// ─── Banco de Conteúdos ─────────────────────────────────────────────

// ConteudoItem is an item in the content bank.
type ConteudoItem struct {
	ID           float64  `json:"id"`
	TurmaKey     string   `json:"turmaKey"`
	TurmaLabel   string   `json:"turmaLabel"`
	Bim          string   `json:"bim"`
	Titulo       string   `json:"titulo"`
	Crescer      string   `json:"crescer"`
	Compartilhar string   `json:"compartilhar"`
	Tags         []string `json:"tags"`
	Obs          string   `json:"obs"`
	CriadoEm     string   `json:"criadoEm"`
	AutoSalvo    bool     `json:"autoSalvo,omitempty"`
}

// ─── Config ─────────────────────────────────────────────────────────

// AppConfig holds user configuration.
type AppConfig struct {
	Modelo          string            `json:"modelo"` // "gpt4omini", "gpt4o", "o3mini"
	Modo            string            `json:"modo"`   // "descritivo"
	Coordenadoras   map[string]string `json:"coordenadoras"`
	Emails          string            `json:"emails"`
}

// ─── Auth ───────────────────────────────────────────────────────────

// Usuario is a system user.
type Usuario struct {
	Usuario  string `json:"usuario"`
	Senha    string `json:"senha"`
	Nome     string `json:"nome"`
	Papel    string `json:"papel"`
	Ecola    string `json:"escola"`
}

// Sessao is an active user session.
type Sessao struct {
	User  string `json:"user"`
	Nome  string `json:"nome"`
	Ts    int64  `json:"ts"`
}

// ─── API Request/Response ───────────────────────────────────────────

// LoginRequest is the login payload.
type LoginRequest struct {
	Usuario string `json:"usuario"`
	Senha   string `json:"senha"`
}

// LoginResponse is returned after successful login.
type LoginResponse struct {
	Sucesso bool   `json:"sucesso"`
	Nome    string `json:"nome,omitempty"`
	Papel  string `json:"papel,omitempty"`
	Erro   string `json:"erro,omitempty"`
}

// UploadResponse is returned after file upload.
type UploadResponse struct {
	ID     float64 `json:"id"`
	Nome   string  `json:"nome"`
	Status string  `json:"status"`
	Texto  string  `json:"texto,omitempty"`
	Erro   string  `json:"erro,omitempty"`
}

// GenerateRequest is the plan generation payload.
type GenerateRequest struct {
	Files     []UploadedFile `json:"files"`
	Modelo    string         `json:"modelo"`
	Modo      string         `json:"modo"`
	Usuario   string         `json:"usuario"`
}

// GenerateResponse is returned after generation.
type GenerateResponse struct {
	Sucesso bool       `json:"sucesso"`
	Planos  []PlanoAula `json:"planos"`
	Erro    string     `json:"erro,omitempty"`
}

// SavePlanRequest is used to save/update a plan.
type SavePlanRequest struct {
	Plano PlanoAula `json:"plano"`
}

// BackupPayload is the backup export format.
type BackupPayload struct {
	App        string                 `json:"_app"`
	Versao     int                    `json:"_versao"`
	ExportadoEm string               `json:"_exportadoEm"`
	Itens      map[string]string     `json:"itens"`
}

// BimestreRelatorio is a per-turma bimester report.
type BimestreRelatorio struct {
	TurmaKey string      `json:"turmaKey"`
	Label    string      `json:"label"`
	Semanas  []PlanoAula `json:"semanas"`
}

// APIResponse is a generic API response wrapper.
type APIResponse struct {
	Sucesso bool        `json:"sucesso"`
	Dados   interface{} `json:"dados,omitempty"`
	Erro    string      `json:"erro,omitempty"`
}