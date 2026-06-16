package embed

import (
	"embed"
	"io/fs"
	"net/http"
)

//go:embed dist/index.html
//go:embed dist/app.min.js
//go:embed dist/app.min.css
//go:embed ../../web/static/icons.svg
var staticFiles embed.FS

func GetFileSystem() http.FileSystem {
	sub, err := fs.Sub(staticFiles, "dist")
	if err != nil {
		panic(err)
	}
	// Combine with icons.svg from web/static
	return http.FS(sub)
}

func GetIndexHTML() ([]byte, error) {
	return staticFiles.ReadFile("dist/index.html")
}

func GetAppJS() ([]byte, error) {
	return staticFiles.ReadFile("dist/app.min.js")
}

func GetAppCSS() ([]byte, error) {
	return staticFiles.ReadFile("dist/app.min.css")
}
