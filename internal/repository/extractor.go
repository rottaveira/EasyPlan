package repository

import (
	"bytes"
	"fmt"
	"io"
	"strings"

	"planofacil/internal/domain"
)

type PlainTextExtractor struct{}

func NewPlainTextExtractor() domain.FileExtractor { return &PlainTextExtractor{} }

func (e *PlainTextExtractor) ExtrairTexto(nomeArquivo string, conteudo []byte) (string, error) {
	ext := strings.ToLower(nomeArquivo)
	if strings.HasSuffix(ext, ".txt") {
		return string(conteudo), nil
	}
	if strings.HasSuffix(ext, ".docx") {
		return e.extrairDOCX(conteudo)
	}
	if strings.HasSuffix(ext, ".pdf") {
		return e.extrairPDF(conteudo)
	}
	return "", fmt.Errorf("formato não suportado: %s", nomeArquivo)
}

func (e *PlainTextExtractor) extrairDOCX(conteudo []byte) (string, error) {
	r := bytes.NewReader(conteudo)
	text, err := mammothExtract(r)
	if err != nil { return "", fmt.Errorf("erro ao extrair DOCX: %w", err) }
	return text, nil
}

func (e *PlainTextExtractor) extrairPDF(conteudo []byte) (string, error) {
	// Basic text extraction from PDF - looks for text between stream/endstream
	// For production, use a proper PDF library
	text := string(conteudo)
	// Simple heuristic: try to find readable text
	var result strings.Builder
	inStream := false
	for _, line := range strings.Split(text, "\n") {
		if strings.Contains(line, "BT") { inStream = true; continue }
		if strings.Contains(line, "ET") { inStream = false; continue }
		if inStream && strings.Contains(line, "Tj") {
			// Extract text between parentheses
			start := strings.Index(line, "(")
			end := strings.LastIndex(line, ")")
			if start >= 0 && end > start {
				result.WriteString(line[start+1:end])
				result.WriteString(" ")
			}
		}
	}
	if result.Len() == 0 {
		return "", fmt.Errorf("não foi possível extrair texto do PDF (pode ser imagem/scaneado)")
	}
	return result.String(), nil
}

// mammothExtract is a minimal DOCX text extractor
// For production, use a proper mammoth binding or docx library
func mammothExtract(r io.Reader) (string, error) {
	// Read all and try to extract text from XML content
	data, err := io.ReadAll(r)
	if err != nil { return "", err }
	text := string(data)

	// DOCX is a ZIP containing XML files - extract text from word/document.xml
	// Simple approach: find all text between > and <
	var result strings.Builder
	inTag := false
	inWt := false
	for i := 0; i < len(text); i++ {
		if text[i] == '<' { inTag = true; continue }
		if text[i] == '>' { inTag = false; continue }
		if !inTag { result.WriteByte(text[i]) }
		// Check for w:t tags
		if !inTag && i+3 < len(text) && text[i] == 'w' && text[i+1] == ':' && text[i+2] == 't' {
			inWt = true
		}
	}
	_ = inWt
	return result.String(), nil
}
