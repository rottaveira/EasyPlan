package repository

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"sync"

	"planofacil/internal/domain"
)

type JSONRepository struct {
	mu       sync.RWMutex
	dataDir  string
	items    map[string]string
}

func NewJSONRepository(dataDir string) (*JSONRepository, error) {
	r := &JSONRepository{dataDir: dataDir, items: make(map[string]string)}
	os.MkdirAll(dataDir, 0755)
	r.load()
	return r, nil
}

func (r *JSONRepository) filePath() string { return filepath.Join(r.dataDir, "data.json") }

func (r *JSONRepository) load() {
	data, err := os.ReadFile(r.filePath())
	if err != nil { return }
	json.Unmarshal(data, &r.items)
}

func (r *JSONRepository) save() error {
	data, err := json.MarshalIndent(r.items, "", "  ")
	if err != nil { return err }
	return os.WriteFile(r.filePath(), data, 0644)
}

func (r *JSONRepository) SetItem(key, value string) error {
	r.mu.Lock(); defer r.mu.Unlock()
	r.items[key] = value
	return r.save()
}

func (r *JSONRepository) GetItem(key string) (string, error) {
	r.mu.RLock(); defer r.mu.RUnlock()
	v, ok := r.items[key]
	if !ok { return "", fmt.Errorf("not found: %s", key) }
	return v, nil
}

func (r *JSONRepository) DeleteItem(key string) error {
	r.mu.Lock(); defer r.mu.Unlock()
	delete(r.items, key)
	return r.save()
}

func (r *JSONRepository) GetAllByPrefix(prefix string) (map[string]string, error) {
	r.mu.RLock(); defer r.mu.RUnlock()
	result := make(map[string]string)
	for k, v := range r.items {
		if strings.HasPrefix(k, prefix) { result[k] = v }
	}
	return result, nil
}

func (r *JSONRepository) SalvarPlano(p domain.PlanoAula) error {
	key := fmt.Sprintf("er_hist_%s_%d", p.TurmaKey, p.SemanaIdx)
	data, err := json.Marshal(p)
	if err != nil { return err }
	return r.SetItem(key, string(data))
}

func (r *JSONRepository) BuscarPlano(turmaKey string, semanaIdx int) (*domain.PlanoAula, error) {
	key := fmt.Sprintf("er_hist_%s_%d", turmaKey, semanaIdx)
	return r.buscarPlanoByKey(key)
}

func (r *JSONRepository) BuscarPlanoPorID(id string) (*domain.PlanoAula, error) {
	r.mu.RLock(); defer r.mu.RUnlock()
	for k, v := range r.items {
		if strings.HasPrefix(k, "er_hist_") {
			var p domain.PlanoAula
			if json.Unmarshal([]byte(v), &p) == nil && p.ID == id { return &p, nil }
		}
	}
	return nil, fmt.Errorf("plano not found: %s", id)
}

func (r *JSONRepository) buscarPlanoByKey(key string) (*domain.PlanoAula, error) {
	v, err := r.GetItem(key)
	if err != nil { return nil, err }
	var p domain.PlanoAula
	if err := json.Unmarshal([]byte(v), &p); err != nil { return nil, err }
	return &p, nil
}

func (r *JSONRepository) ListarPlanos() ([]domain.PlanoAula, error) {
	r.mu.RLock(); defer r.mu.RUnlock()
	var planos []domain.PlanoAula
	for k, v := range r.items {
		if !strings.HasPrefix(k, "er_hist_") { continue }
		var p domain.PlanoAula
		if json.Unmarshal([]byte(v), &p) == nil { planos = append(planos, p) }
	}
	return planos, nil
}

func (r *JSONRepository) ListarPlanosPorTurma(turmaKey string) ([]domain.PlanoAula, error) {
	prefix := "er_hist_" + turmaKey + "_"
	r.mu.RLock(); defer r.mu.RUnlock()
	var planos []domain.PlanoAula
	for k, v := range r.items {
		if strings.HasPrefix(k, prefix) {
			var p domain.PlanoAula
			if json.Unmarshal([]byte(v), &p) == nil { planos = append(planos, p) }
		}
	}
	return planos, nil
}

func (r *JSONRepository) ListarPlanosPorBimestre(bim string) ([]domain.PlanoAula, error) {
	r.mu.RLock(); defer r.mu.RUnlock()
	var planos []domain.PlanoAula
	for k, v := range r.items {
		if !strings.HasPrefix(k, "er_hist_") { continue }
		var p domain.PlanoAula
		if json.Unmarshal([]byte(v), &p) == nil && p.Sem.Bim == bim { planos = append(planos, p) }
	}
	return planos, nil
}

func (r *JSONRepository) DeletarPlano(id string) error {
	r.mu.Lock(); defer r.mu.Unlock()
	for k, v := range r.items {
		if strings.HasPrefix(k, "er_hist_") {
			var p domain.PlanoAula
			if json.Unmarshal([]byte(v), &p) == nil && p.ID == id { delete(r.items, k); return r.save() }
		}
	}
	return nil
}

func (r *JSONRepository) DeletarTodosPlanos() error {
	r.mu.Lock(); defer r.mu.Unlock()
	for k := range r.items {
		if strings.HasPrefix(k, "er_hist_") { delete(r.items, k) }
	}
	return r.save()
}

func (r *JSONRepository) SalvarConteudo(item domain.ConteudoItem) error {
	data, _ := json.Marshal(item)
	key := fmt.Sprintf("er_banco_%d", int(item.ID))
	return r.SetItem(key, string(data))
}

func (r *JSONRepository) ListarConteudos() ([]domain.ConteudoItem, error) {
	r.mu.RLock(); defer r.mu.RUnlock()
	var items []domain.ConteudoItem
	for k, v := range r.items {
		if strings.HasPrefix(k, "er_banco_") {
			var item domain.ConteudoItem
			if json.Unmarshal([]byte(v), &item) == nil { items = append(items, item) }
		}
	}
	return items, nil
}

func (r *JSONRepository) DeletarConteudo(id float64) error {
	r.mu.Lock(); defer r.mu.Unlock()
	key := fmt.Sprintf("er_banco_%d", int(id))
	delete(r.items, key)
	return r.save()
}

func (r *JSONRepository) DeletarTodosConteudos() error {
	r.mu.Lock(); defer r.mu.Unlock()
	for k := range r.items {
		if strings.HasPrefix(k, "er_banco_") { delete(r.items, k) }
	}
	return r.save()
}

func (r *JSONRepository) SalvarConfig(cfg domain.AppConfig) error {
	data, _ := json.Marshal(cfg)
	return r.SetItem("er_config", string(data))
}

func (r *JSONRepository) BuscarConfig() (*domain.AppConfig, error) {
	v, err := r.GetItem("er_config")
	if err != nil {
		return &domain.AppConfig{Modelo: "gpt4omini", Modo: "descritivo", Coordenadoras: make(map[string]string)}, nil
	}
	var cfg domain.AppConfig
	json.Unmarshal([]byte(v), &cfg)
	return &cfg, nil
}

func (r *JSONRepository) SalvarCoordenadoras(coords map[string]string) error {
	data, _ := json.Marshal(coords)
	return r.SetItem("er_coords", string(data))
}

func (r *JSONRepository) BuscarCoordenadoras() map[string]string {
	v, err := r.GetItem("er_coords")
	if err != nil { return make(map[string]string) }
	var coords map[string]string
	json.Unmarshal([]byte(v), &coords)
	return coords
}
