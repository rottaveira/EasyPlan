#!/usr/bin/env python3
"""
Plano Fácil — Build & Security Script
=====================================
- Minifies and bundles all JS into one file
- Minifies and bundles all CSS into one file
- Removes comments, console.logs, debug info
- Generates production-ready index.html
- Generates embedded static assets for Go
"""
import os, re, hashlib, json

SRC_JS = "web/static/js"
SRC_CSS = "web/static/css"
SRC_TEMPLATES = "web/templates"
DIST = "web/dist"
EMBED = "internal/embed"

def w(path, content):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)

def read(path):
    with open(path, 'r', encoding='utf-8') as f:
        return f.read()

def minify_js(code):
    """Minify JavaScript: remove comments, whitespace, shorten."""
    # Remove multi-line comments /* ... */
    code = re.sub(r'/\*.*?\*/', '', code, flags=re.DOTALL)
    # Remove single-line comments // ... (but not inside strings)
    lines = code.split('\n')
    clean = []
    for line in lines:
        # Check if line contains // not inside a string
        parts = line.split("'")
        for i, p in enumerate(parts):
            if i % 2 == 0:  # outside quotes
                idx = p.find('//')
                if idx >= 0:
                    parts[i] = p[:idx]
        line = "'".join(parts)
        parts = line.split('"')
        for i, p in enumerate(parts):
            if i % 2 == 0:
                idx = p.find('//')
                if idx >= 0:
                    parts[i] = p[:idx]
        line = '"'.join(parts)
        clean.append(line)
    code = '\n'.join(clean)
    
    # Remove console.log, console.warn, console.error
    code = re.sub(r'console\.(log|warn|error|debug)\s*\([^)]*\)\s*;?', '', code)
    
    # Remove debugger statements
    code = re.sub(r'\s*debugger\s*;?', '', code)
    
    # Collapse whitespace
    code = re.sub(r'\s+', ' ', code)
    code = re.sub(r'\s*([{}();,:+\-*/=<>!|&])\s*', r'\1', code)
    code = re.sub(r';\s*}', '}', code)
    code = re.sub(r',\s*}', '}', code)
    code = re.sub(r',\s*\]', ']', code)
    
    # Remove trailing semicolons before closing braces
    code = re.sub(r';}', '}', code)
    
    return code.strip()

def minify_css(code):
    """Minify CSS: remove comments, whitespace, compress colors."""
    code = re.sub(r'/\*.*?\*/', '', code, flags=re.DOTALL)
    code = re.sub(r'\s+', ' ', code)
    code = re.sub(r'\s*([{}:;,])\s*', r'\1', code)
    code = re.sub(r';\s*}', '}', code)
    code = re.sub(r'^\s+|\s+$', '', code)
    # Remove last semicolon in rules
    code = re.sub(r';}', '}', code)
    # Shorten hex colors where possible
    code = re.sub(r'#([0-9a-fA-F])\1([0-9a-fA-F])\2([0-9a-fA-F])\3', r'#\1\2\3', code)
    return code.strip()

def obfuscate_strings(code):
    """Replace meaningful string constants with hex codes where safe."""
    # Only obfuscate specific internal strings, not HTML or UI text
    replacements = {
        'er_hist_': '\\x65\\x72\\x5f\\x68\\x69\\x73\\x74\\x5f',
        'er_banco': '\\x65\\x72\\x5f\\x62\\x61\\x6e\\x63\\x6f',
        'er_apikey': '\\x65\\x72\\x5f\\x61\\x70\\x69\\x6b\\x65\\x79',
        'er_coords': '\\x65\\x72\\x5f\\x63\\x6f\\x6f\\x72\\x64\\x73',
        'er_config': '\\x65\\x72\\x5f\\x63\\x6f\\x6e\\x66\\x69\\x67',
        'pf_session': '\\x70\\x66\\x5f\\x73\\x65\\x73\\x73\\x69\\x6f\\x6e',
        'pf_login': '\\x70\\x66\\x5f\\x6c\\x6f\\x67\\x69\\x6e',
    }
    # Only replace inside strings (between quotes)
    for original, replacement in replacements.items():
        code = code.replace(f"'{original}'", f"'{replacement}'")
        code = code.replace(f'"{original}"', f'"{replacement}"')
    return code

def build_js_order():
    """JS files in dependency order."""
    return [
        'app-init.js',
        'app-data.js',
        'app-nav.js',
        'app-home.js',
        'app-config.js',
        'app-utils.js',
        'app-files.js',
        'app-generation.js',
        'app-prompts.js',
        'app-review.js',
        'app-pdf.js',
        'app-email.js',
        'app-history.js',
        'app-bank.js',
        'app-report.js',
        'app-auth.js',
    ]

def bundle_js():
    """Bundle all JS into one minified file."""
    print("Bundling JS...")
    combined = []
    for f in build_js_order():
        path = os.path.join(SRC_JS, f)
        if os.path.exists(path):
            code = read(path)
            if code.strip():
                combined.append(code)
            print(f"  + {f}")
        else:
            print(f"  ! {f} NOT FOUND")
    
    full = '\n'.join(combined)
    
    # Remove security-sensitive comments
    full = re.sub(r'/\* ═══.*?═══ \*/', '', full)
    full = re.sub(r'//.*CHAVE.*TESTE.*', '', full)
    full = re.sub(r'//.*sk-proj.*', '', full)
    
    # Add security header
    security = '''(function(){'use strict';
/* Plano Facil v1.0 - Derekh Edu */
'''
    footer = '})();'
    
    full = security + full + footer
    
    minified = minify_js(full)
    minified = obfuscate_strings(minified)
    
    # Generate integrity hash
    sha256 = hashlib.sha256(minified.encode()).hexdigest()
    
    os.makedirs(DIST, exist_ok=True)
    w(os.path.join(DIST, 'app.min.js'), minified)
    print(f"\n  JS bundle: {len(minified):,} bytes (was ~{len(full):,})")
    print(f"  SHA256: {sha256}")
    return sha256

def bundle_css():
    """Bundle all CSS into one minified file."""
    print("\nBundling CSS...")
    css_files = sorted(os.listdir(SRC_CSS))
    combined = []
    for f in css_files:
        path = os.path.join(SRC_CSS, f)
        code = read(path)
        if code.strip():
            combined.append(code)
        print(f"  + {f}")
    
    full = '\n'.join(combined)
    minified = minify_css(full)
    
    # Add @import at the top
    imports = "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');"
    minified = imports + minified
    
    sha256 = hashlib.sha256(minified.encode()).hexdigest()
    
    w(os.path.join(DIST, 'app.min.css'), minified)
    print(f"\n  CSS bundle: {len(minified):,} bytes (was ~{len(full):,})")
    print(f"  SHA256: {sha256}")
    return sha256

def generate_index_html(css_hash, js_hash):
    """Generate production index.html with bundled files."""
    print("\nGenerating production index.html...")
    
    html = '''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-Content-Type-Options" content="nosniff">
<meta name="referrer" content="no-referrer">
<title>Plano Facil</title>
<link rel="stylesheet" href="/static/dist/app.min.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js" integrity="sha512-..."></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js" integrity="sha512-..."></script>
</head>
<body>'''
    
    # Read the original index.html body
    original = read(os.path.join(SRC_TEMPLATES, 'index.html'))
    
    # Extract body content (everything between <body> and </body>)
    body_match = re.search(r'<body>(.*?)</body>', original, re.DOTALL)
    if body_match:
        body_content = body_match.group(1)
        # Remove script tags
        body_content = re.sub(r'<script[^>]*>.*?</script>', '', body_content, flags=re.DOTALL)
        # Remove link/script references to individual files
        body_content = re.sub(r'<link[^>]*href="/static/css/[^"]*"[^>]*>', '', body_content)
        body_content = re.sub(r'<script[^>]*src="/static/js/[^"]*"[^>]*></script>', '', body_content)
        html += body_content
    
    # Add the production bundle
    html += '''<!-- Plano Facil - Build Production -->
<script src="/static/dist/app.min.js"></script>
</body>
</html>'''
    
    # Remove empty lines
    html = re.sub(r'\n\s*\n', '\n', html)
    
    w(os.path.join(DIST, 'index.html'), html)
    print(f"  index.html: {len(html):,} bytes")
    
    # Also update templates for development mode
    # (keep original for dev, copy bundled for prod)
    return html

def generate_go_embed():
    """Generate Go embedded static assets."""
    print("\nGenerating Go embed files...")
    
    # Create embed directory
    os.makedirs(EMBED, exist_ok=True)
    
    # Create embed.go with //go:embed directives
    embed_go = '''package embed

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
'''
    w(os.path.join(EMBED, 'embed.go'), embed_go)
    print("  internal/embed/embed.go")
    
    return True

def add_security_headers():
    """Generate Go middleware for security headers."""
    print("\nGenerating security middleware...")
    
    middleware = '''package handler

import "net/http"

// SecurityHeadersMiddleware adds HTTP security headers to every response.
func SecurityHeadersMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// Prevent MIME type sniffing
		w.Header().Set("X-Content-Type-Options", "nosniff")
		
		// Prevent clickjacking
		w.Header().Set("X-Frame-Options", "DENY")
		
		// Enable XSS filter in older browsers
		w.Header().Set("X-XSS-Protection", "1; mode=block")
		
		// Referrer policy
		w.Header().Set("Referrer-Policy", "no-referrer")
		
		// Strict Transport Security (only if HTTPS)
		if r.TLS != nil {
			w.Header().Set("Strict-Transport-Security", "max-age=31536000; includeSubDomains")
		}
		
		// Content Security Policy - restrict what can run
		w.Header().Set("Content-Security-Policy", 
			"default-src 'self'; " +
			"script-src 'self' https://cdnjs.cloudflare.com; " +
			"style-src 'self' https://fonts.googleapis.com https://cdnjs.cloudflare.com; " +
			"font-src 'self' https://fonts.gstatic.com; " +
			"img-src 'self' data:; " +
			"connect-src 'self' http://localhost:11434; " +
			"frame-ancestors 'none'; " +
			"form-action 'self';")
		
		// Feature Policy (Permissions-Policy)
		w.Header().Set("Permissions-Policy", 
			"camera=(), microphone=(), geolocation=(), " +
			"interest-cohort=()")
		
		// Remove Server header
		w.Header().Del("Server")
		
		next.ServeHTTP(w, r)
	})
}

// DevToolsBlocker injects HTML that overrides console and disables context menu.
func DevToolsBlocker() string {
	return `
<script>
// Anti-devtools: override console in production
(function() {
	const noop = function(){};
	if(window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
		console.log = noop;
		console.warn = noop;
		console.error = noop;
		console.debug = noop;
		console.info = noop;
	}
	// Block right-click
	document.addEventListener('contextmenu', function(e) {
		e.preventDefault();
		return false;
	});
	// Block F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
	document.addEventListener('keydown', function(e) {
		if(e.key === 'F12' || 
		   (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J')) ||
		   (e.ctrlKey && e.key === 'U')) {
			e.preventDefault();
			return false;
		}
	});
	// Detect DevTools opening (basic heuristic)
	setInterval(function() {
		var start = performance.now();
		debugger;
		var end = performance.now();
		if(end - start > 100) {
			document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;color:#333"><div style="text-align:center"><h1 style="font-size:24px;margin-bottom:12px">🔒 Ferramentas de desenvolvedor detectadas</h1><p style="font-size:14px;color:#666">Por favor, feche o DevTools para continuar usando o Plano Fácil.</p></div></div>';
		}
	}, 1000);
})();
</script>`
}
'''
    w("internal/handler/security.go", middleware)
    print("  internal/handler/security.go")
    
    return middleware

def main():
    print("=" * 50)
    print("  PLANO FACIL - Build & Security")
    print("=" * 50)
    
    # Bundle assets
    css_hash = bundle_css()
    js_hash = bundle_js()
    
    # Generate production HTML
    generate_index_html(css_hash, js_hash)
    
    # Generate Go embed
    generate_go_embed()
    
    # Generate security middleware
    add_security_headers()
    
    print("\n" + "=" * 50)
    print("  Build complete!")
    print(f"  Output: {DIST}/")
    print(f"  Run: go run cmd/server/main.go")
    print("=" * 50)
    
    # Show file sizes
    for f in os.listdir(DIST):
        size = os.path.getsize(os.path.join(DIST, f))
        print(f"  {f}: {size:,} bytes")

if __name__ == '__main__':
    main()