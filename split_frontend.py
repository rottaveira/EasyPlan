#!/usr/bin/env python3
"""
Split the monolithic index.html into separate CSS, JS, and HTML files.
Reads web/templates/index.html and generates organized files.
"""
import os, re

def w(path, content):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"  {path}")

print("Splitting index.html into components...")

# Read original file
with open("web/templates/index.html", "r", encoding="utf-8") as f:
    html = f.read()

# Extract CSS (between <style> and </style>)
css_match = re.search(r'<style>(.*?)</style>', html, re.DOTALL)
css_full = css_match.group(1) if css_match else ""

# Extract first <script> block (main app logic, lines 1111-3109)
script_blocks = re.findall(r'<script>(.*?)</script>', html, re.DOTALL)
# script_blocks[0] = anti-flash
# script_blocks[1] = main app JS (huge)
# script_blocks[2] = auth JS

anti_flash = script_blocks[0] if len(script_blocks) > 0 else ""
main_js = script_blocks[1] if len(script_blocks) > 1 else ""
auth_js = script_blocks[2] if len(script_blocks) > 2 else ""

# ═══ CSS SPLIT ═══
css_lines = css_full.split('\n')

def extract_section(start_marker, end_marker=None):
    """Extract CSS lines between markers."""
    lines = []
    capturing = False
    for line in css_lines:
        if start_marker in line:
            capturing = True
        if capturing:
            lines.append(line)
        if capturing and end_marker and end_marker in line and line != css_lines[css_lines.index(line) if line in css_lines else 0]:
            break
    return '\n'.join(lines)

# Split CSS into logical sections
css_sections = {}
current_section = "base"
current_lines = []

for line in css_lines:
    # Detect section boundaries by comment markers
    if '/* ═══' in line and 'TOPBAR' in line:
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "layout"
        current_lines = [line]
    elif '/* ═══' in line and 'STEPPER' in line:
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "layout"
        current_lines = [line]
    elif '/* ═══' in line and ('CARDS' in line or 'FORMS' in line or 'BOTÕES' in line or 'DESTAQUES' in line):
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "components"
        current_lines = [line]
    elif '/* ═══' in line and 'UPLOAD' in line:
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "components"
        current_lines = [line]
    elif '/* ═══' in line and ('ARQUIVOS' in line or 'SEGMENTED' in line or 'LOADING' in line or 'PROGRESSO' in line):
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "extras"
        current_lines = [line]
    elif '/* ═══' in line and 'ABAS DE PLANOS' in line:
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "review"
        current_lines = [line]
    elif '/* ═══' in line and ('GRADE SEMANAL' in line):
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "grid"
        current_lines = [line]
    elif '/* ═══' in line and 'PDF' in line:
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "pdf"
        current_lines = [line]
    elif '/* ═══' in line and 'MODAL' in line:
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "modals"
        current_lines = [line]
    elif '/* ═══' in line and 'E-MAIL' in line:
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "email"
        current_lines = [line]
    elif '/* ═══' in line and 'HISTÓRICO' in line:
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "extras"
        current_lines = [line]
    elif '/* ═══' in line and 'BANCO' in line:
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "extras"
        current_lines = [line]
    elif '/* ═══' in line and 'RELATÓRIO' in line:
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "extras"
        current_lines = [line]
    elif '/* ═══' in line and 'FILTROS' in line:
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "extras"
        current_lines = [line]
    elif '/* ═══' in line and ('SEM AULA' in line or 'CHIPS DE TURMA' in line or 'CHIPS DE SEMANA' in line or 'DRAG' in line or 'PROGRESSO POR TURMA' in line):
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "extras"
        current_lines = [line]
    elif '/* ═══' in line and ('APP SHELL' in line):
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "layout"
        current_lines = [line]
    elif '/* ═══' in line and 'DASHBOARD' in line:
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "dashboard"
        current_lines = [line]
    elif '/* ═══' in line and 'EM CONSTRUÇÃO' in line:
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "extras"
        current_lines = [line]
    elif '/* ═══' in line and 'ÍCONES' in line:
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "components"
        current_lines = [line]
    elif '/* ═══' in line and 'LOGIN' in line:
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "login"
        current_lines = [line]
    elif '/* ═══' in line and 'SELEÇÃO' in line:
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "extras"
        current_lines = [line]
    elif '/* ═' in line and 'HEADLINE' in line:
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "login"
        current_lines = [line]
    elif '/* ═══' in line and 'PADRONIZAÇÃO' in line:
        css_sections[current_section] = '\n'.join(current_lines)
        current_section = "components"
        current_lines = [line]
    else:
        current_lines.append(line)

css_sections[current_section] = '\n'.join(current_lines)

# Write CSS files
css_base = """/* ═══ PLANO FÁCIL — Base Reset & Design Tokens ═══ */
:root{
  --indigo:#0F1533;
  --blue:#7B68FF;--blue-mid:#5f4ce0;--blue-soft:#f0edff;--blue-ring:rgba(123,104,255,.20);
  --green:#20BA7A;--green-dark:#17915f;--green-soft:#e6f7ef;
  --purple:#7B68FF;--purple-soft:#f0edff;
  --gold:#d97706;--amber-soft:#fdf3e3;
  --red:#dc2626;--red-soft:#fdf1ef;
  --gray-bg:#F6F4F1;--surface:#ffffff;--surface-2:#fbf9f4;
  --line:#ebe5d9;--line-strong:#ddd6c8;
  --muted:#6f7382;--ink:#24292E;
  --r-sm:10px;--r:14px;--r-lg:18px;
  --sh-xs:0 1px 2px rgba(15,19,51,.05);
  --sh-sm:0 1px 2px rgba(15,19,51,.05),0 2px 4px rgba(15,19,51,.05);
  --sh-md:0 4px 10px -2px rgba(15,19,51,.08),0 2px 4px -2px rgba(15,19,51,.05);
  --sh-lg:0 14px 28px -8px rgba(15,19,51,.16),0 4px 10px -4px rgba(15,19,51,.06);
  --pdf-blue:#1e3a6e;--pdf-blue-deep:#16305a;--pdf-green:#5aab3c;--pdf-green-dark:#3d7a28;
}
*{box-sizing:border-box;margin:0;padding:0;}
html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;}
body{font-family:'Inter',system-ui,sans-serif;background:var(--gray-bg);color:var(--ink);font-size:14px;line-height:1.55;}
::selection{background:var(--blue-soft);color:var(--blue-mid)}
::-webkit-scrollbar{width:10px;height:10px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:#d8d2c4;border-radius:8px;border:2px solid var(--gray-bg)}
::-webkit-scrollbar-thumb:hover{background:#c5beae}
button{font-family:inherit}
:focus-visible{outline:none;box-shadow:0 0 0 3px var(--blue-ring)}
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
"""

# Write each CSS section
for name, content in css_sections.items():
    content = content.strip()
    if content:
        w(f"web/static/css/{name}.css", content)

w("web/static/css/base.css", css_base)

# ═══ JS SPLIT ═══
# Split the main JS into modules
js_lines = main_js.split('\n')

def find_section(lines, start_pattern, end_patterns):
    """Find lines matching a section."""
    result = []
    capturing = False
    for line in lines:
        if re.search(start_pattern, line):
            capturing = True
        if capturing:
            result.append(line)
        if capturing and any(re.search(p, line) for p in end_patterns):
            if len(result) > 1:
                break
    return '\n'.join(result) if result else None

# Extract sections by comment markers
sections = {}
section_markers = {
    'data': (r'// ═══ DADOS', r'// ═══ STATE'),
    'state': (r'// ═══ STATE', r'function getDatas'),
    'navigation': (r'// ═══ NAV', r'function setModelo'),
    'home': (r'function renderHome', r'function setModelo'),
    'config': (r'function setModelo', r'// ── Coordenadora'),
    'coordinates': (r'// ── Coordenadora por turma', r'function limparHistorico'),
    'cleanup': (r'function limparHistoricoTudo', r'// ── Backup'),
    'backup': (r'// ── Backup / Restauração', r'function goFiles'),
    'files_nav': (r'function goFiles', r'// ═══ ARQUIVOS'),
    'files': (r'// ═══ ARQUIVOS', r'// ═══ GERAÇÃO'),
    'generation': (r'// ═══ GERAÇÃO', r'// ═══ PROMPTS FIXOS'),
    'prompts': (r'// ═══ PROMPTS FIXOS', r'// ═══ CHAMADA À API'),
    'api_call': (r'// ═══ CHAMADA À API', r'// ═══ GERAÇÃO — dispatcher'),
    'dispatcher': (r'// ═══ GERAÇÃO — dispatcher', r'// ═══ ABAS DOS PLANOS'),
    'tabs': (r'// ═══ ABAS DOS PLANOS', r'// ═══ MODAL'),
    'modal': (r'// ═══ MODAL', r'// ═══ PDF'),
    'pdf': (r'// ═══ PDF', r'// ═══ EMAIL'),
    'email': (r'// ═══ EMAIL', r'// ═══ RESET'),
    'reset': (r'// ═══ RESET', r'// ═══════════════════════════════════════════'),
    'history': (r'// ═══════════════════════════════════════════════════', r'// ═══════════════════════════════════════════════════'),
}

# For the main JS, just split at top-level function/variable boundaries
# This is simpler and more reliable
print("  Splitting JS into modules...")

# Write the entire main JS as modules
# Group related functions together

# Module: app-data.js - All static data
data_start = main_js.find('// ═══ DADOS ═══')
nav_start = main_js.find('// ═══ NAV ═══')
if data_start >= 0 and nav_start >= 0:
    w("web/static/js/app-data.js", main_js[data_start:nav_start].strip())

# Module: app-nav.js - Navigation and display logic  
nav_end = main_js.find('function renderHome')
if nav_start >= 0 and nav_end >= 0:
    w("web/static/js/app-nav.js", main_js[nav_start:nav_end].strip())

# Module: app-home.js - Home dashboard
home_end = main_js.find('function setModelo')
if nav_end >= 0 and home_end >= 0:
    w("web/static/js/app-home.js", main_js[nav_end:home_end].strip())

# Module: app-config.js - Configuration (coordenadoras, model, etc.)
config_end = main_js.find('function limparHistoricoTudo')
if home_end >= 0 and config_end >= 0:
    w("web/static/js/app-config.js", main_js[home_end:config_end].strip())

# Module: app-utils.js - Cleanup, backup
backup_end = main_js.find('function goFiles')
if config_end >= 0 and backup_end >= 0:
    w("web/static/js/app-utils.js", main_js[config_end:backup_end].strip())

# Module: app-files.js - File upload and week resolution
gen_start = main_js.find('// ═══ GERAÇÃO ═══')
if backup_end >= 0 and gen_start >= 0:
    w("web/static/js/app-files.js", main_js[backup_end:gen_start].strip())

# Module: app-generation.js - AI generation
prompt_start = main_js.find('// ═══ PROMPTS FIXOS')
if gen_start >= 0 and prompt_start >= 0:
    w("web/static/js/app-generation.js", main_js[gen_start:prompt_start].strip())

# Module: app-prompts.js - AI prompts and API calls
modal_start = main_js.find('// ═══ MODAL ═══')
if prompt_start >= 0 and modal_start >= 0:
    w("web/static/js/app-prompts.js", main_js[prompt_start:modal_start].strip())

# Module: app-review.js - Plan review, tabs, grade rendering, modal
pdf_start = main_js.find('// ═══ PDF ═══')
if modal_start >= 0 and pdf_start >= 0:
    w("web/static/js/app-review.js", main_js[modal_start:pdf_start].strip())

# Module: app-pdf.js - PDF generation
email_start = main_js.find('// ═══ EMAIL ═══')
if pdf_start >= 0 and email_start >= 0:
    w("web/static/js/app-pdf.js", main_js[pdf_start:email_start].strip())

# Module: app-email.js - Email
reset_start = main_js.find('// ═══ RESET ═══')
if email_start >= 0 and reset_start >= 0:
    w("web/static/js/app-email.js", main_js[email_start:reset_start].strip())

# Module: app-history.js - History
banco_marker = '// BANCO DE CONTEÚDOS'
banco_idx = main_js.find(banco_marker)
if reset_start >= 0 and banco_idx >= 0:
    # Find the start of the section (go back to find the ═══ line)
    section_start = main_js.rfind('// ═══', 0, banco_idx)
    if section_start < 0:
        section_start = reset_start
    w("web/static/js/app-history.js", main_js[section_start:banco_idx].strip())

# Module: app-bank.js - Content bank
relat_marker = '// RELATÓRIO BIMESTRAL'
relat_idx = main_js.find(relat_marker)
if banco_idx >= 0 and relat_idx >= 0:
    section_start = main_js.rfind('// ═══', 0, relat_idx)
    if section_start < 0:
        section_start = banco_idx
    w("web/static/js/app-bank.js", main_js[section_start:relat_idx].strip())

# Module: app-report.js - Reports + remaining
report_section_start = main_js.rfind('// ═══', 0, relat_idx + 50) if relat_idx >= 0 else -1
if report_section_start < 0:
    report_section_start = relat_idx
remaining = main_js[report_section_start:].strip() if report_section_start >= 0 else ""
w("web/static/js/app-report.js", remaining)

# Auth JS
w("web/static/js/app-auth.js", auth_js.strip())

# Anti-flash
w("web/static/js/app-init.js", anti_flash.strip())

# ═══ NEW INDEX.HTML ═══
print("  Generating new index.html...")

# Extract just the HTML markup (between <body> and <script>)
body_start = html.find('<body>') + len('<body>')
first_script = html.find('<script>')
html_body = html[body_start:first_script].strip()

# Remove SVG sprite definitions and inline them as a separate file
svg_match = re.search(r'(<svg xmlns="http://www.w3.org/2000/svg".*?</svg>)', html_body, re.DOTALL)
svg_block = ""
if svg_match:
    svg_block = svg_match.group(1)
    html_body = html_body.replace(svg_block, '').strip()

w("web/static/icons.svg", svg_block)

# Generate new slim index.html
new_html = f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Plano Fácil — Planeje melhor. Ensine com mais leveza.</title>
<link rel="stylesheet" href="/static/css/base.css">
<link rel="stylesheet" href="/static/css/layout.css">
<link rel="stylesheet" href="/static/css/components.css">
<link rel="stylesheet" href="/static/css/dashboard.css">
<link rel="stylesheet" href="/static/css/login.css">
<link rel="stylesheet" href="/static/css/grid.css">
<link rel="stylesheet" href="/static/css/review.css">
<link rel="stylesheet" href="/static/css/pdf.css">
<link rel="stylesheet" href="/static/css/modals.css">
<link rel="stylesheet" href="/static/css/email.css">
<link rel="stylesheet" href="/static/css/extras.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
</head>
<body>
{svg_block}
{html_body}
<!-- Scripts: data first, then modules in dependency order -->
<script src="/static/js/app-init.js"></script>
<script src="/static/js/app-data.js"></script>
<script src="/static/js/app-nav.js"></script>
<script src="/static/js/app-home.js"></script>
<script src="/static/js/app-config.js"></script>
<script src="/static/js/app-utils.js"></script>
<script src="/static/js/app-files.js"></script>
<script src="/static/js/app-generation.js"></script>
<script src="/static/js/app-prompts.js"></script>
<script src="/static/js/app-review.js"></script>
<script src="/static/js/app-pdf.js"></script>
<script src="/static/js/app-email.js"></script>
<script src="/static/js/app-history.js"></script>
<script src="/static/js/app-bank.js"></script>
<script src="/static/js/app-report.js"></script>
<script src="/static/js/app-auth.js"></script>
</body>
</html>'''

w("web/templates/index.html", new_html)

# ═══ FINAL DIRECTORY LISTING ═══
print("\nDone! File structure:")
for root, dirs, files in os.walk("web"):
    level = root.replace("web", "").count(os.sep)
    indent = "  " * level
    print(f"{indent}{os.path.basename(root)}/")
    subindent = "  " * (level + 1)
    for f in sorted(files):
        size = os.path.getsize(os.path.join(root, f))
        print(f"{subindent}{f} ({size:,} bytes)")