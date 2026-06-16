package handler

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
