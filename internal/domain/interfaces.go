package domain

// Repository defines the persistence port.
type Repository interface {
	// Plans
	SalvarPlano(plano PlanoAula) error
	BuscarPlano(turmaKey string, semanaIdx int) (*PlanoAula, error)
	BuscarPlanoPorID(id string) (*PlanoAula, error)
	ListarPlanos() ([]PlanoAula, error)
	ListarPlanosPorTurma(turmaKey string) ([]PlanoAula, error)
	ListarPlanosPorBimestre(bim string) ([]PlanoAula, error)
	DeletarPlano(id string) error
	DeletarTodosPlanos() error

	// Content Bank
	SalvarConteudo(item ConteudoItem) error
	ListarConteudos() ([]ConteudoItem, error)
	DeletarConteudo(id float64) error
	DeletarTodosConteudos() error

	// Config
	SalvarConfig(cfg AppConfig) error
	BuscarConfig() (*AppConfig, error)

	// Coordynators
	SalvarCoordenadoras(coords map[string]string) error
	BuscarCoordenadoras() map[string]string

	// Generic key-value (for backup compatibility)
	SetItem(key string, value string) error
	GetItem(key string) (string, error)
	DeleteItem(key string) error
	GetAllByPrefix(prefix string) (map[string]string, error)
}

// AIService defines the AI integration port.
type AIService interface {
	// GerarRegistroPedagogico generates a pedagogical record from file text.
	GerarRegistroPedagogico(
		textoAula string,
		turma Turma,
		semana Semana,
		bncc []HabilidadeBNCC,
		diasSemAula []DiaInfo,
	) (*AIResponse, error)
}

// FileExtractor defines the file text extraction port.
type FileExtractor interface {
	ExtrairTexto(nomeArquivo string, conteudo []byte) (string, error)
}