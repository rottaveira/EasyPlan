#!/usr/bin/env python3
"""
Rebuild the PlanoFacil frontend from the original index.html backup.
This ensures all CSS and JS content is correctly extracted.
"""
import os, re, hashlib

def w(path, content):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"  {path}")

def read(path):
    with open(path, 'r', encoding='utf-8') as f:
        return f.read()

# Read the original backup
if not os.path.exists('index_original.backup'):
    print("ERROR: no backup found at index_original.backup")
    exit(1)

html = read('index_original.backup')

# ─── 1. Extract ALL CSS between <style> and </style> ────────────────
css_match = re.search(r'<style>(.*?)</style>', html, re.DOTALL)
full_css = css_match.group(1) if css_match else ""
print(f"Extracted CSS: {len(full_css)} chars")

# Write ALL CSS into a single file (safest approach)
w("web/static/css/style.css", full_css)

# ─── 2. Extract JS blocks ──────────────────────────────────────────
script_blocks = re.findall(r'<script>(.*?)</script>', html, re.DOTALL)
if len(script_blocks) >= 1:
    w("web/static/js/app-init.js", script_blocks[0].strip())
    print(f"Extracted init JS: {len(script_blocks[0])} chars")

if len(script_blocks) >= 2:
    w("web/static/js/app-main.js", script_blocks[1].strip())
    print(f"Extracted main JS: {len(script_blocks[1])} chars")

if len(script_blocks) >= 3:
    w("web/static/js/app-auth.js", script_blocks[2].strip())
    print(f"Extracted auth JS: {len(script_blocks[2])} chars")

# ─── 3. Extract SVG icons ──────────────────────────────────────────
svg_match = re.search(r'<svg xmlns="http://www.w3.org/2000/svg".*?</svg>', html, re.DOTALL)
if svg_match:
    w("web/static/icons.svg", svg_match.group(0))

# ─── 4. Create clean index.html ─────────────────────────────────────
# Extract body content
body_match = re.search(r'<body>(.*?)</body>', html, re.DOTALL)
body_content = body_match.group(1) if body_match else ""

# Remove script tags from body
body_clean = re.sub(r'<script>.*?</script>', '', body_content, flags=re.DOTALL)

# Get the SVG
svg_block = svg_match.group(0) if svg_match else ""

new_html = f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Plano Fácil</title>
<link rel="stylesheet" href="/static/css/style.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
<script>{script_blocks[0] if len(script_blocks) >= 1 else ''}</script>
</head>
<body>
{svg_block}
{body_clean}
<script src="/static/js/app-main.js"></script>
<script src="/static/js/app-auth.js"></script>
</body>
</html>'''

w("web/templates/index.html", new_html)
print(f"\nNew index.html: {len(new_html)} chars")

# ─── 5. Create production bundle ────────────────────────────────────
# JS bundle
main_js = script_blocks[1] if len(script_blocks) >= 2 else ""
auth_js = script_blocks[2] if len(script_blocks) >= 3 else ""
init_js = script_blocks[0] if len(script_blocks) >= 1 else ""

combined_js = f"""(function(){{'use strict';
/* Plano Facil */
{init_js}
{main_js}
{auth_js}
}})();
"""

# Remove comments
combined_js = re.sub(r'/\*.*?\*/', '', combined_js, flags=re.DOTALL)

# Remove console logs
combined_js = re.sub(r'console\.(log|warn|error|debug)\s*\([^)]*\)\s*;?', '', combined_js)

# Minify spaces
combined_js = re.sub(r'\s+', ' ', combined_js)
combined_js = re.sub(r'\s*([{}();,:+\-*/=<>!|&])\s*', r'\1', combined_js)
combined_js = re.sub(r';\s*}', '}', combined_js)

os.makedirs("web/dist", exist_ok=True)
w("web/dist/app.min.js", combined_js)
print(f"JS bundle: {len(combined_js):,} bytes")

# CSS bundle (already single file)
css_min = full_css
css_min = re.sub(r'/\*.*?\*/', '', css_min, flags=re.DOTALL)
css_min = re.sub(r'\s+', ' ', css_min)
css_min = re.sub(r'\s*([{}:;,])\s*', r'\1', css_min)
css_min = re.sub(r';\s*}', '}', css_min)
css_min = "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');" + css_min

w("web/dist/app.min.css", css_min)
print(f"CSS bundle: {len(css_min):,} bytes")

# Production index.html
prod_html = f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Plano Facil</title>
<link rel="stylesheet" href="/static/dist/app.min.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
<script>if(localStorage.getItem('pf_session'))document.body.classList.add('logged');</script>
</head>
<body>
{svg_block}
{body_clean}
<script src="/static/dist/app.min.js"></script>
</body>
</html>'''
w("web/dist/index.html", prod_html)
print(f"Prod HTML: {len(prod_html):,} bytes")

# Copy dist to embed
import shutil
os.makedirs("internal/embed/dist", exist_ok=True)
for f in ["index.html", "app.min.js", "app.min.css"]:
    shutil.copy2(f"web/dist/{f}", f"internal/embed/dist/{f}")

print("\n✅ Rebuild complete!")
print("   Development: go run cmd/server/main.go (uses web/static/)")
print("   Production:  python rebuild.py && go run cmd/server/main.go (uses embedded)")