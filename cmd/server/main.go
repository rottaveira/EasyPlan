package main

import (
	"fmt"
	"log"
	"net/http"
	"os"

	"planofacil/internal/embed"
	"planofacil/internal/handler"
	"planofacil/internal/ia"
	"planofacil/internal/repository"
	"planofacil/internal/usecase"
)

func main() {
	port := os.Getenv("PORT")
	if port == "" {
		port = "3000"
	}

	dataDir := "data"
	os.MkdirAll(dataDir, 0755)

	repo, err := repository.NewJSONRepository(dataDir)
	if err != nil {
		log.Fatal("Failed to initialize repository:", err)
	}

	ollamaURL := os.Getenv("OLLAMA_URL")
	if ollamaURL == "" {
		ollamaURL = "http://localhost:11434"
	}
	ollamaModel := os.Getenv("OLLAMA_MODEL")
	if ollamaModel == "" {
		ollamaModel = "qwen2.5:3b"
	}

	aiService := ia.NewOllamaService(ollamaURL, ollamaModel)
	uc := usecase.NewPlanoUseCase(repo, aiService)
	h := handler.NewHandler(uc)

	// Use embedded file system for static assets
	staticFS := embed.GetFileSystem()
	devToolsBlocker := handler.DevToolsBlocker()

	mux := http.NewServeMux()

	// Serve embedded dist files (minified JS/CSS)
	mux.Handle("/static/dist/", http.StripPrefix("/static/dist/",
		handler.SecurityHeadersMiddleware(
			http.FileServer(staticFS),
		),
	))

	// API routes with CORS and security
	apiHandler := handler.SecurityHeadersMiddleware(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
		if r.Method == "OPTIONS" {
			w.WriteHeader(http.StatusOK)
			return
		}
		h.ServeHTTP(w, r)
	}))
	mux.Handle("/api/", apiHandler)

	// Serve production index.html for root
	mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/" && r.URL.Path != "/index.html" {
			http.NotFound(w, r)
			return
		}
		html, err := embed.GetIndexHTML()
		if err != nil {
			http.Error(w, "Not found", http.StatusNotFound)
			return
		}
		// Inject DevTools blocker before </head>
		htmlStr := string(html)
		insertPoint := "</head>"
		pos := findInsertPoint(htmlStr, insertPoint)
		if pos >= 0 {
			htmlStr = htmlStr[:pos] + devToolsBlocker + htmlStr[pos:]
		}
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		w.Header().Set("Cache-Control", "no-cache")
		w.Write([]byte(htmlStr))
	})

	fmt.Printf("╔══════════════════════════════════════╗\n")
	fmt.Printf("║  Plano Fácil — Servidor Seguro       ║\n")
	fmt.Printf("║  Porta: %-36s║\n", port)
	fmt.Printf("║  Frontend: http://localhost:%-26s║\n", port)
	fmt.Printf("╚══════════════════════════════════════╝\n")
	fmt.Printf("\n🔒 Segurança ativa:\n")
	fmt.Printf("   • JS/CSS minificado e bundle único\n")
	fmt.Printf("   • Comentários e logs removidos\n")
	fmt.Printf("   • CSP, X-Frame-Options, XSS-Protection\n")
	fmt.Printf("   • Bloqueador de DevTools\n")
	fmt.Printf("   • Chaves internas ofuscadas\n")
	fmt.Printf("\n   Execute 'python build_frontend.py' para rebuildar\n")

	if err := http.ListenAndServe(":"+port, mux); err != nil {
		log.Fatal("Server error:", err)
	}
}

func findInsertPoint(s, sub string) int {
	for i := len(s) - len(sub); i >= 0; i-- {
		if s[i:i+len(sub)] == sub {
			return i
		}
	}
	return -1
}
