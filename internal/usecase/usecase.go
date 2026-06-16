package usecase

import (
	"fmt"
	"time"

	"planofacil/internal/domain"
	"planofacil/internal/calendar"
)

type PlanoUseCase struct {
	repo domain.Repository
	ai   domain.AIService
}

func NewPlanoUseCase(repo domain.Repository, ai domain.AIService) *PlanoUseCase {
	return &PlanoUseCase{repo: repo, ai: ai}
}

func (uc *PlanoUseCase) GetSemanas() []domain.Semana { return calendar.Semanas() }
func (uc *PlanoUseCase) GetTurmas() map[string]domain.Turma { return calendar.Turmas() }
func (uc *PlanoUseCase) GetTurmaOrdem() []string { return calendar.TurmaOrdem() }
func (uc *PlanoUseCase) GetBNCC() map[string][]domain.HabilidadeBNCC { return calendar.BNCC() }

func (uc *PlanoUseCase) GetDiasSemana() []string { return calendar.DiasSemana }
func (uc *PlanoUseCase) GetDiasSemanaPT() []string { return calendar.DiasSemanaPT }
func (uc *PlanoUseCase) GetGrade(turma domain.Turma) []domain.GradeSlot { return calendar.GetGrade(turma) }

func (uc *PlanoUseCase) GetCoordenadoras() map[string]string {
	saved := uc.repo.BuscarCoordenadoras()
	defaults := calendar.CoordenadorasDefault()
	merged := make(map[string]string)
	for k, v := range defaults { merged[k] = v }
	for k, v := range saved { if v != "" { merged[k] = v } }
	return merged
}

func (uc *PlanoUseCase) GetOrientacao(segTipo string) string {
	if segTipo == "F2" { return calendar.OrientacaoF2() }
	return calendar.OrientacaoF1()
}

func (uc *PlanoUseCase) SaveCoordenadoras(coords map[string]string) error {
	return uc.repo.SalvarCoordenadoras(coords)
}

func (uc *PlanoUseCase) GetConfig() (*domain.AppConfig, error) { return uc.repo.BuscarConfig() }
func (uc *PlanoUseCase) SaveConfig(cfg domain.AppConfig) error { return uc.repo.SalvarConfig(cfg) }

// ResolveAtribuicoes resolves week assignments for all files.
func (uc *PlanoUseCase) ResolveAtribuicoes(files []domain.UploadedFile) map[string][]Atribuicao {
	result := make(map[string][]Atribuicao)
	ocup := make(map[string]string)

	for _, f := range files {
		var atribs []Atribuicao
		for _, tk := range f.TurmaKeys {
			atrib := Atribuicao{TurmaKey: tk}

			// Check override
			if ov, ok := f.Overrides[tk]; ok {
				if ovStr, ok := ov.(string); ok && ovStr != "auto" && ovStr != "" {
					// Manual override
					var idx int
					fmt.Sscanf(ovStr, "%d", &idx)
					sd := getSemanaDatos(idx, tk)
					atrib.SemanaIdx = &idx
					atrib.Auto = false
					atrib.Status = sd
					key := fmt.Sprintf("%s:%d", tk, idx)
					if prev, exists := ocup[key]; exists {
						atrib.Conflito = prev
					}
					atribs = append(atribs, atrib)
					ocup[key] = f.Nome
					continue
				}
			}

			if f.SemanaBase == nil {
				atribs = append(atribs, atrib)
				continue
			}

			idx, saltos := calendar.ResolverSemanaParaTurma(tk, *f.SemanaBase, 8, ocup)
			if idx >= 0 {
				atrib.SemanaIdx = &idx
				atrib.Auto = true
				atrib.Saltos = saltos
				sd := getSemanaDatos(idx, tk)
				atrib.Status = sd
				key := fmt.Sprintf("%s:%d", tk, idx)
				ocup[key] = f.Nome
			}
			atribs = append(atribs, atrib)
		}
		result[fmt.Sprintf("%.0f", f.ID)] = atribs
	}
	return result
}

type Atribuicao struct {
	TurmaKey  string
	SemanaIdx *int
	Auto      bool
	Saltos    []calendar.SemanaSalto
	Status    *SemanaStatus
	Conflito  string
}

type SemanaStatus struct {
	Tipo   string
	Motivo string
	Fmt    string
}

func getSemanaDatos(idx int, turmaKey string) *SemanaStatus {
	sem := calendar.GetSemanaByIndex(idx)
	if sem == nil { return nil }
	datas := calendar.GetDatas(sem.S)
	turma := calendar.GetTurmaByKey(turmaKey)
	if turma == nil { return nil }
	diaIdx := calendar.GetDiaIndex(turma.DiaER)
	if diaIdx < 0 || diaIdx >= len(datas) { return nil }
	dia := datas[diaIdx]
	if dia.SemAula != "" { return &SemanaStatus{Tipo: "sem_aula", Motivo: dia.SemAula, Fmt: dia.Fmt} }
	if dia.Evento != "" {
		tipo := "evento"
		if calendar.EventoBloqueia(dia.Evento) { tipo = "bloqueante" }
		return &SemanaStatus{Tipo: tipo, Motivo: dia.Evento, Fmt: dia.Fmt}
	}
	return &SemanaStatus{Tipo: "ok", Fmt: dia.Fmt}
}

// GerarPlanos generates lesson plans for all files.
func (uc *PlanoUseCase) GerarPlanos(files []domain.UploadedFile, modelo, usuario string) ([]domain.PlanoAula, error) {
	atribuicoes := uc.ResolveAtribuicoes(files)
	coords := uc.GetCoordenaturas()
	var planos []domain.PlanoAula

	for _, f := range files {
		key := fmt.Sprintf("%.0f", f.ID)
		atribs := atribuicoes[key]
		for _, atrib := range atribs {
			if atrib.SemanaIdx == nil { continue }
			plano, err := uc.gerarUmPlano(f, atrib, coords, usuario)
			if err != nil { continue }
			planos = append(planos, *plano)
		}
	}
	return planos, nil
}

func (uc *PlanoUseCase) GetCoordenaturas() map[string]string {
	return uc.GetCoordenadoras()
}

func (uc *PlanoUseCase) gerarUmPlano(f domain.UploadedFile, atrib Atribuicao, coords map[string]string, usuario string) (*domain.PlanoAula, error) {
	turma := calendar.GetTurmaByKey(atrib.TurmaKey)
	if turma == nil { return nil, fmt.Errorf("turma not found") }
	sem := calendar.GetSemanaByIndex(*atrib.SemanaIdx)
	if sem == nil { return nil, fmt.Errorf("semana not found") }
	dias := calendar.GetDatas(sem.S)

	// Check if ER day is without class
	diaIdx := calendar.GetDiaIndex(turma.DiaER)
	isSemAula := false
	motivoSemAula := ""
	if diaIdx >= 0 && diaIdx < len(dias) && dias[diaIdx].SemAula != "" {
		isSemAula = true
		motivoSemAula = dias[diaIdx].SemAula
	}

	var aiResp *domain.AIResponse
	if isSemAula && !f.ForcarGerar {
		aiResp = &domain.AIResponse{
			Conteudo: domain.AIConteudo{Titulo: "Não houve aula de Ensino Religioso", UsoNoPDF: true},
			Confianca: domain.AIConfianca{Nivel: "alta", PrecisaRevisaoHumana: false},
		}
	} else {
		bncc := calendar.GetBNCCForTurma(*turma)
		var err error
		aiResp, err = uc.ai.GerarRegistroPedagogico(f.Texto, *turma, *sem, bncc, dias)
		if err != nil { return nil, err }
	}

	grade := make(map[int]map[string]interface{})
	slots := calendar.GetGrade(*turma)
	for hi := range slots {
		grade[hi] = make(map[string]interface{})
		for _, d := range calendar.DiasSemana {
			grade[hi][d] = ""
		}
	}

	// Find the ER slot and fill it
	for hi, slot := range slots {
		if slot.Tipo == "lanche" { continue }
		if slot.Horario == turma.HorarioER {
			if isSemAula && !f.ForcarGerar {
				grade[hi][turma.DiaER] = map[string]interface{}{
					"conteudo": "Não houve aula de Ensino Religioso",
					"_semAula": true, "_motivoSemAula": motivoSemAula,
				}
			} else {
				cell := map[string]interface{}{"conteudo": aiResp.Conteudo.Titulo}
				if aiResp.Conectar.UsoNoPDF { cell["conectar"] = aiResp.Conectar.Texto }
				if aiResp.Crescer.UsoNoPDF { cell["crescer"] = aiResp.Crescer.Texto }
				if aiResp.Compartilhar.UsoNoPDF { cell["compartilhar"] = aiResp.Compartilhar.Texto }
				cell["_confianca"] = aiResp.Confianca
				grade[hi][turma.DiaER] = cell
			}
			break
		}
	}

	bnccList := ""
	for i, b := range aiResp.AprendizagensTrabalhadas {
		if i > 0 { bnccList += "\n" }
		bnccList += b.Codigo + " — " + b.Descricao
	}

	recursos := aiResp.RecursosNecessarios
	if len(recursos) == 0 { recursos = []string{"Bíblia Sagrada", "Quadro branco", "Pincel", "Caderno"} }

	coordName := coords[turma.Key]
	if coordName == "" { coordName = "—" }

	ori := uc.GetOrientacao(turma.SegTipo)

	return &domain.PlanoAula{
		ID: fmt.Sprintf("%s_%d_%d", turma.Key, *atrib.SemanaIdx, time.Now().UnixNano()),
		FileName: f.Nome, TurmaKey: turma.Key, SemanaIdx: *atrib.SemanaIdx,
		Cfg: *turma, Sem: *sem, Dias: dias, Grade: grade, Modo: "descritivo",
		ResumoPais: aiResp.ResumoPais,
		Review: domain.ReviewData{
			Seg: turma.Seg, Turma: turma.Label, Ent: turma.Entrada,
			Sem: fmt.Sprintf("Semana %s — %s", sem.N, sem.L),
			Prof: "Matheus Gomes Da Silva", Coord: coordName, Ori: ori,
			Rec: joinStrings(recursos), BNCC: bnccList,
			Casa: aiResp.ParaCasa, Obs: aiResp.ObservacoesParaRevisao,
		},
	}, nil
}

func joinStrings(ss []string) string {
	result := ""
	for i, s := range ss { if i > 0 { result += "\n" }; result += s }
	return result
}

// ─── History ────────────────────────────────────────────────────────

func (uc *PlanoUseCase) ListarHistorico() ([]domain.PlanoAula, error) {
	return uc.repo.ListarPlanos()
}

func (uc *PlanoUseCase) BuscarHistorico(turmaKey string, semanaIdx int) (*domain.PlanoAula, error) {
	return uc.repo.BuscarPlano(turmaKey, semanaIdx)
}

func (uc *PlanoUseCase) CarregarDoHistorico(key string) (*domain.PlanoAula, error) {
	return uc.repo.BuscarPlanoPorID(key)
}

func (uc *PlanoUseCase) DeletarHistorico(id string) error {
	return uc.repo.DeletarPlano(id)
}

func (uc *PlanoUseCase) DeletarTodoHistorico() error {
	return uc.repo.DeletarTodosPlanos()
}

func (uc *PlanoUseCase) SalvarPlanoNoHistorico(p domain.PlanoAula) error {
	return uc.repo.SalvarPlano(p)
}

func (uc *PlanoUseCase) SalvarPlanosNoHistorico(planos []domain.PlanoAula) error {
	for _, p := range planos {
		if err := uc.repo.SalvarPlano(p); err != nil { return err }
	}
	return nil
}

// ─── Content Bank ───────────────────────────────────────────────────

func (uc *PlanoUseCase) ListarConteudos() ([]domain.ConteudoItem, error) {
	return uc.repo.ListarConteudos()
}

func (uc *PlanoUseCase) SalvarConteudo(item domain.ConteudoItem) error {
	return uc.repo.SalvarConteudo(item)
}

func (uc *PlanoUseCase) DeletarConteudo(id float64) error {
	return uc.repo.DeletarConteudo(id)
}

func (uc *PlanoUseCase) DeletarTodosConteudos() error {
	return uc.repo.DeletarTodosConteudos()
}

func (uc *PlanoUseCase) SalvarPlanosNoBanco(planos []domain.PlanoAula) (int, error) {
	existing, _ := uc.repo.ListarConteudos()
	existSet := make(map[string]bool)
	for _, c := range existing {
		key := c.TurmaKey + "|" + c.Bim + "|" + c.Titulo
		existSet[key] = true
	}
	count := 0
	for _, p := range planos {
		slots := calendar.GetGrade(p.Cfg)
		for hi := range slots {
			if slots[hi].Tipo == "lanche" { continue }
			v, ok := p.Grade[hi][p.Cfg.DiaER]
			if !ok { continue }
			if cell, ok := v.(map[string]interface{}); ok {
				titulo, _ := cell["conteudo"].(string)
				if titulo == "" { continue }
				key := p.TurmaKey + "|" + p.Sem.Bim + "|" + titulo
				if existSet[key] { continue }
				item := domain.ConteudoItem{
					ID: float64(time.Now().UnixNano()), TurmaKey: p.TurmaKey,
					TurmaLabel: p.Cfg.Label, Bim: p.Sem.Bim, Titulo: titulo,
					Crescer: fmt.Sprintf("%v", cell["crescer"]),
					Compartilhar: fmt.Sprintf("%v", cell["compartilhar"]),
					CriadoEm: time.Now().Format(time.RFC3339), AutoSalvo: true,
				}
				uc.repo.SalvarConteudo(item)
				count++
				existSet[key] = true
			}
		}
	}
	return count, nil
}

// ─── Relatório ─────────────────────────────────────────────────────

func (uc *PlanoUseCase) GerarRelatorio(bim string, turmaKey string) ([]domain.BimestreRelatorio, error) {
	planos, err := uc.repo.ListarPlanos()
	if err != nil { return nil, err }

	byTurma := make(map[string][]domain.PlanoAula)
	for _, p := range planos {
		if p.Sem.Bim != bim { continue }
		if turmaKey != "" && p.TurmaKey != turmaKey { continue }
		byTurma[p.TurmaKey] = append(byTurma[p.TurmaKey], p)
	}

	var result []domain.BimestreRelatorio
	for tk, ps := range byTurma {
		turma := calendar.GetTurmaByKey(tk)
		label := tk
		if turma != nil { label = turma.Label }
		result = append(result, domain.BimestreRelatorio{TurmaKey: tk, Label: label, Semanas: ps})
	}
	return result, nil
}

// ─── Backup ─────────────────────────────────────────────────────────

func (uc *PlanoUseCase) ExportarBackup() (*domain.BackupPayload, error) {
	items := make(map[string]string)
	all, err := uc.repo.GetAllByPrefix("er_")
	if err != nil { return nil, err }
	for k, v := range all { items[k] = v }
	return &domain.BackupPayload{
		App: "planejamento-er", Versao: 1, ExportadoEm: time.Now().Format(time.RFC3339), Itens: items,
	}, nil
}

func (uc *PlanoUseCase) ImportarBackup(payload domain.BackupPayload) (int, error) {
	count := 0
	for k, v := range payload.Itens {
		if err := uc.repo.SetItem(k, v); err != nil { return count, err }
		count++
	}
	return count, nil
}

// ─── Auth ───────────────────────────────────────────────────────────

var usuarios = map[string]domain.Usuario{
	"matheus": {Usuario: "matheus", Senha: "matheus", Nome: "Professor Matheus Gomes Da Silva", Papel: "professor", Ecola: "Colégio Confessional Cristão"},
}

func (uc *PlanoUseCase) Login(usuario, senha string) *domain.LoginResponse {
	u, ok := usuarios[usuario]
	if !ok || u.Senha != senha {
		return &domain.LoginResponse{Sucesso: false, Erro: "Usuário ou senha inválidos."}
	}
	return &domain.LoginResponse{Sucesso: true, Nome: u.Nome, Papel: u.Papel}
}
