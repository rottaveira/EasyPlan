package handler

import (
	"encoding/json"
	"fmt"
	"io"
	"math/rand"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"time"

	"planofacil/internal/domain"
	"planofacil/internal/usecase"
)

type Handler struct {
	uc  *usecase.PlanoUseCase
	mux *http.ServeMux
}

func NewHandler(uc *usecase.PlanoUseCase) *Handler {
	h := &Handler{uc: uc, mux: http.NewServeMux()}
	h.routes()
	return h
}

func (h *Handler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	h.mux.ServeHTTP(w, r)
}

func (h *Handler) routes() {
	h.mux.HandleFunc("/", h.serveIndex)
	h.mux.HandleFunc("/api/auth/login", h.handleLogin)
	h.mux.HandleFunc("/api/semanas", h.handleSemanas)
	h.mux.HandleFunc("/api/turmas", h.handleTurmas)
	h.mux.HandleFunc("/api/bncc", h.handleBNCC)
	h.mux.HandleFunc("/api/dias-semana", h.handleDiasSemana)
	h.mux.HandleFunc("/api/grade", h.handleGrade)
	h.mux.HandleFunc("/api/coordenadoras", h.handleCoordenadoras)
	h.mux.HandleFunc("/api/config", h.handleConfig)
	h.mux.HandleFunc("/api/upload", h.handleUpload)
	h.mux.HandleFunc("/api/generate", h.handleGenerate)
	h.mux.HandleFunc("/api/planos", h.handlePlanos)
	h.mux.HandleFunc("/api/planos/salvar", h.handleSalvarPlano)
	h.mux.HandleFunc("/api/historico", h.handleHistorico)
	h.mux.HandleFunc("/api/historico/carregar", h.handleCarregarHistorico)
	h.mux.HandleFunc("/api/historico/deletar", h.handleDeletarHistorico)
	h.mux.HandleFunc("/api/historico/limpar", h.handleLimparHistorico)
	h.mux.HandleFunc("/api/banco", h.handleBanco)
	h.mux.HandleFunc("/api/banco/salvar-autom", h.handleSalvarBancoAuto)
	h.mux.HandleFunc("/api/banco/deletar", h.handleDeletarBanco)
	h.mux.HandleFunc("/api/banco/limpar", h.handleLimparBanco)
	h.mux.HandleFunc("/api/relatorio", h.handleRelatorio)
	h.mux.HandleFunc("/api/backup/export", h.handleBackupExport)
	h.mux.HandleFunc("/api/backup/import", h.handleBackupImport)
	h.mux.HandleFunc("/api/reset", h.handleReset)
}

func jsonResp(w http.ResponseWriter, status int, data interface{}) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(data)
}

func jsonErr(w http.ResponseWriter, status int, msg string) {
	jsonResp(w, status, domain.APIResponse{Sucesso: false, Erro: msg})
}

func decodeJSON(r *http.Request, v interface{}) error {
	body, err := io.ReadAll(r.Body)
	if err != nil {
		return err
	}
	return json.Unmarshal(body, v)
}

func (h *Handler) serveIndex(w http.ResponseWriter, r *http.Request) {
	if r.URL.Path != "/" && r.URL.Path != "/index.html" {
		http.NotFound(w, r)
		return
	}
	http.ServeFile(w, r, filepath.Join("web", "templates", "index.html"))
}

func (h *Handler) handleLogin(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" {
		jsonErr(w, 405, "Method not allowed")
		return
	}
	var req domain.LoginRequest
	if err := decodeJSON(r, &req); err != nil {
		jsonErr(w, 400, "Invalid request")
		return
	}
	resp := h.uc.Login(req.Usuario, req.Senha)
	if resp.Sucesso {
		jsonResp(w, 200, resp)
	} else {
		jsonResp(w, 401, resp)
	}
}

func (h *Handler) handleSemanas(w http.ResponseWriter, r *http.Request) {
	jsonResp(w, 200, h.uc.GetSemanas())
}

func (h *Handler) handleTurmas(w http.ResponseWriter, r *http.Request) {
	jsonResp(w, 200, h.uc.GetTurmas())
}

func (h *Handler) handleBNCC(w http.ResponseWriter, r *http.Request) {
	jsonResp(w, 200, h.uc.GetBNCC())
}

func (h *Handler) handleDiasSemana(w http.ResponseWriter, r *http.Request) {
	jsonResp(w, 200, map[string]interface{}{"dias": h.uc.GetDiasSemana(), "diasPT": h.uc.GetDiasSemanaPT()})
}

func (h *Handler) handleGrade(w http.ResponseWriter, r *http.Request) {
	key := r.URL.Query().Get("turma")
	if key == "" {
		jsonErr(w, 400, "turma required")
		return
	}
	turma := h.uc.GetTurmas()[key]
	if turma.Key == "" {
		jsonErr(w, 404, "turma not found")
		return
	}
	jsonResp(w, 200, h.uc.GetGrade(turma))
}

func (h *Handler) handleCoordenadoras(w http.ResponseWriter, r *http.Request) {
	if r.Method == "POST" {
		var coords map[string]string
		if err := decodeJSON(r, &coords); err != nil {
			jsonErr(w, 400, "Invalid")
			return
		}
		h.uc.SaveCoordenadoras(coords)
		jsonResp(w, 200, domain.APIResponse{Sucesso: true})
		return
	}
	jsonResp(w, 200, h.uc.GetCoordenadoras())
}

func (h *Handler) handleConfig(w http.ResponseWriter, r *http.Request) {
	if r.Method == "POST" {
		var cfg domain.AppConfig
		if err := decodeJSON(r, &cfg); err != nil {
			jsonErr(w, 400, "Invalid")
			return
		}
		h.uc.SaveConfig(cfg)
		jsonResp(w, 200, domain.APIResponse{Sucesso: true})
		return
	}
	cfg, err := h.uc.GetConfig()
	if err != nil {
		jsonErr(w, 500, err.Error())
		return
	}
	jsonResp(w, 200, cfg)
}

func (h *Handler) handleUpload(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" {
		jsonErr(w, 405, "Method not allowed")
		return
	}
	file, header, err := r.FormFile("file")
	if err != nil {
		jsonErr(w, 400, "No file")
		return
	}
	defer file.Close()

	if header.Size > 10*1024*1024 {
		jsonErr(w, 400, "File too large (max 10MB)")
		return
	}

	conteudo, err := io.ReadAll(file)
	if err != nil {
		jsonErr(w, 500, "Read error")
		return
	}

	ext := strings.ToLower(header.Filename)
	status := "ok"
	texto := ""
	if !strings.HasSuffix(ext, ".pdf") && !strings.HasSuffix(ext, ".docx") && !strings.HasSuffix(ext, ".txt") {
		status = "erro"
	} else {
		// For now, store raw text for .txt, placeholder for PDF/DOCX
		if strings.HasSuffix(ext, ".txt") {
			texto = string(conteudo)
		} else {
			texto = fmt.Sprintf("[Conteúdo de %s — extração de texto será implementada com biblioteca adequada]", header.Filename)
		}
	}

	resp := domain.UploadResponse{
		ID:   float64(time.Now().UnixNano()) + rand.Float64(),
		Nome: header.Filename, Status: status, Texto: texto,
	}
	jsonResp(w, 200, resp)
}

func (h *Handler) handleGenerate(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" {
		jsonErr(w, 405, "Method not allowed")
		return
	}
	var req domain.GenerateRequest
	if err := decodeJSON(r, &req); err != nil {
		jsonErr(w, 400, "Invalid request")
		return
	}

	planos, err := h.uc.GerarPlanos(req.Files, req.Modelo, req.Usuario)
	if err != nil {
		jsonErr(w, 500, "Generation error: "+err.Error())
		return
	}

	// Auto-save to history
	h.uc.SalvarPlanosNoHistorico(planos)

	jsonResp(w, 200, domain.GenerateResponse{Sucesso: true, Planos: planos})
}

func (h *Handler) handlePlanos(w http.ResponseWriter, r *http.Request) {
	planos, err := h.uc.ListarHistorico()
	if err != nil {
		jsonErr(w, 500, err.Error())
		return
	}
	jsonResp(w, 200, planos)
}

func (h *Handler) handleSalvarPlano(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" {
		jsonErr(w, 405, "Method not allowed")
		return
	}
	var req domain.SavePlanRequest
	if err := decodeJSON(r, &req); err != nil {
		jsonErr(w, 400, "Invalid")
		return
	}
	if err := h.uc.SalvarPlanoNoHistorico(req.Plano); err != nil {
		jsonErr(w, 500, err.Error())
		return
	}
	jsonResp(w, 200, domain.APIResponse{Sucesso: true})
}

func (h *Handler) handleHistorico(w http.ResponseWriter, r *http.Request) {
	planos, err := h.uc.ListarHistorico()
	if err != nil {
		jsonErr(w, 500, err.Error())
		return
	}
	jsonResp(w, 200, planos)
}

func (h *Handler) handleCarregarHistorico(w http.ResponseWriter, r *http.Request) {
	key := r.URL.Query().Get("key")
	if key == "" {
		jsonErr(w, 400, "key required")
		return
	}
	planos, _ := h.uc.ListarHistorico()
	for _, p := range planos {
		if p.ID == key || strings.Contains(key, p.TurmaKey) {
			jsonResp(w, 200, p)
			return
		}
	}
	jsonErr(w, 404, "Not found")
}

func (h *Handler) handleDeletarHistorico(w http.ResponseWriter, r *http.Request) {
	id := r.URL.Query().Get("id")
	if id == "" {
		jsonErr(w, 400, "id required")
		return
	}
	h.uc.DeletarHistorico(id)
	jsonResp(w, 200, domain.APIResponse{Sucesso: true})
}

func (h *Handler) handleLimparHistorico(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" {
		jsonErr(w, 405, "Method not allowed")
		return
	}
	h.uc.DeletarTodoHistorico()
	jsonResp(w, 200, domain.APIResponse{Sucesso: true})
}

func (h *Handler) handleBanco(w http.ResponseWriter, r *http.Request) {
	if r.Method == "POST" {
		var item domain.ConteudoItem
		if err := decodeJSON(r, &item); err != nil {
			jsonErr(w, 400, "Invalid")
			return
		}
		if item.ID == 0 {
			item.ID = float64(time.Now().UnixNano())
		}
		if item.CriadoEm == "" {
			item.CriadoEm = time.Now().Format(time.RFC3339)
		}
		h.uc.SalvarConteudo(item)
		jsonResp(w, 200, domain.APIResponse{Sucesso: true})
		return
	}
	items, err := h.uc.ListarConteudos()
	if err != nil {
		jsonErr(w, 500, err.Error())
		return
	}
	jsonResp(w, 200, items)
}

func (h *Handler) handleSalvarBancoAuto(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" {
		jsonErr(w, 405, "Method not allowed")
		return
	}
	var planos []domain.PlanoAula
	if err := decodeJSON(r, &planos); err != nil {
		jsonErr(w, 400, "Invalid")
		return
	}
	count, err := h.uc.SalvarPlanosNoBanco(planos)
	if err != nil {
		jsonErr(w, 500, err.Error())
		return
	}
	jsonResp(w, 200, map[string]interface{}{"sucesso": true, "count": count})
}

func (h *Handler) handleDeletarBanco(w http.ResponseWriter, r *http.Request) {
	idStr := r.URL.Query().Get("id")
	id, _ := strconv.ParseFloat(idStr, 64)
	h.uc.DeletarConteudo(id)
	jsonResp(w, 200, domain.APIResponse{Sucesso: true})
}

func (h *Handler) handleLimparBanco(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" {
		jsonErr(w, 405, "Method not allowed")
		return
	}
	h.uc.DeletarTodosConteudos()
	jsonResp(w, 200, domain.APIResponse{Sucesso: true})
}

func (h *Handler) handleRelatorio(w http.ResponseWriter, r *http.Request) {
	bim := r.URL.Query().Get("bim")
	turma := r.URL.Query().Get("turma")
	result, err := h.uc.GerarRelatorio(bim, turma)
	if err != nil {
		jsonErr(w, 500, err.Error())
		return
	}
	jsonResp(w, 200, result)
}

func (h *Handler) handleBackupExport(w http.ResponseWriter, r *http.Request) {
	backup, err := h.uc.ExportarBackup()
	if err != nil {
		jsonErr(w, 500, err.Error())
		return
	}
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Content-Disposition", fmt.Sprintf("attachment; filename=backup-plano-facil-%s.json", time.Now().Format("2006-01-02")))
	json.NewEncoder(w).Encode(backup)
}

func (h *Handler) handleBackupImport(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" {
		jsonErr(w, 405, "Method not allowed")
		return
	}
	var payload domain.BackupPayload
	if err := decodeJSON(r, &payload); err != nil {
		jsonErr(w, 400, "Invalid")
		return
	}
	count, err := h.uc.ImportarBackup(payload)
	if err != nil {
		jsonErr(w, 500, err.Error())
		return
	}
	jsonResp(w, 200, map[string]interface{}{"sucesso": true, "count": count})
}

func (h *Handler) handleReset(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" {
		jsonErr(w, 405, "Method not allowed")
		return
	}
	h.uc.DeletarTodoHistorico()
	h.uc.DeletarTodosConteudos()
	jsonResp(w, 200, domain.APIResponse{Sucesso: true})
}

// Static file server
func (h *Handler) ServeStatic() http.Handler {
	fs := http.FileServer(http.Dir(filepath.Join("web", "static")))
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if strings.HasPrefix(r.URL.Path, "/static/") {
			r.URL.Path = strings.TrimPrefix(r.URL.Path, "/static")
			fs.ServeHTTP(w, r)
			return
		}
		h.ServeHTTP(w, r)
	})
}

// Ensure imports are used
var _ = os.Stdin
var _ = time.Now
