"""Generates the downloadable CV PDFs (static/CV_Andrea_Dondoni-{it,en}.pdf).

The content lives in CONTENT below: edit it there, then regenerate.

Usage (from the repo root):
    python3 -m venv .venv && .venv/bin/pip install -r scripts/cv/requirements.txt
    .venv/bin/python scripts/cv/generate_cv.py            # writes to static/
    .venv/bin/python scripts/cv/generate_cv.py <out_dir>  # writes elsewhere

Both PDFs must stay at 2 pages: check after every content change.
"""

import sys
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_JUSTIFY
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import HRFlowable, KeepTogether, Paragraph, SimpleDocTemplate, Spacer

ACCENT = colors.Color(0.121569, 0.305882, 0.47451)
TEXT = colors.Color(0.2, 0.2, 0.2)
MUTED = colors.Color(1 / 3, 1 / 3, 1 / 3)
LINK = colors.Color(0, 0, 1)


def link(label, href):
    return f'<a href="{href}" color="#0000FF">{escape(label)}</a>'


CONTENT = {
    "it": {
        "contact": [
            "Cell. 333 4200235  ·  andrea.dondoni91@gmail.com",
            "LinkedIn: " + link("linkedin.com/in/andrea-dondoni-4b717978", "https://linkedin.com/in/andrea-dondoni-4b717978"),
            "GitHub: " + link("github.com/andreaDondoni91", "https://github.com/andreaDondoni91"),
            "Portfolio: " + link("www.andreadondoni.com", "https://www.andreadondoni.com"),
        ],
        "summary": "Frontend Developer con oltre 10 anni di esperienza nello sviluppo di applicazioni web, specializzato in JavaScript, React e nell'ottimizzazione dell'esperienza utente. Attualmente responsabile della manutenzione e dello sviluppo frontend dei siti pubblici aziendali in DeAgostini Publishing, con crescente utilizzo di strumenti di sviluppo assistito da AI.",
        "tech": "Tecnologie:",
        "sections": ["ESPERIENZE PROFESSIONALI", "PROGETTI PERSONALI", "COMPETENZE TECNICHE", "ISTRUZIONE", "LINGUE", "PATENTE"],
        "jobs": [
            ("Frontend Developer | DeAgostini Publishing", "Dal 12 settembre 2022 – oggi", [
                "Owner principale della manutenzione e dello sviluppo della parte frontend dei due siti pubblici aziendali",
                "Sviluppo di applicazioni end-to-end, dal brief al deploy in produzione, garantendo qualità ed efficacia delle interfacce utente",
                "Gestione e aggiornamento continuo di librerie e framework",
                "Ottimizzazione dell'esperienza utente (UX)",
                "Scrittura di test sul frontend con Jest",
                "Realizzazione di una suite di test automatici sui siti live con Playwright",
                "Integrazione di strumenti di sviluppo assistito da intelligenza artificiale (es. GitHub Copilot, Claude) per velocizzare il ciclo di sviluppo",
                "Utilizzo di Docker per l'ambiente di sviluppo locale e di servizi cloud AWS e Heroku per il deployment",
            ], "JavaScript, React, Next.js, Gatsby, CSS, HTML5, Tailwind, PHP, Jest, Playwright, Git, Docker, AWS, Heroku"),
            ("Consulente IT | Fincons Group, presso Banca Mediolanum", "Gennaio 2020 – Settembre 2022", [
                "Sviluppo e test di nuove funzionalità all'interno degli applicativi",
                "Collaborazione con cliente e project manager per perfezionare il disegno dell'architettura",
                "Redazione di documenti dettagliati di specifica",
            ], "Frontend: JavaScript, jQuery, HTML5, CSS (media query), framework Aria — Backend: Java (pattern MVC), JBoss, EJB, OSB, C++, PL/SQL — Versionamento: Git (Gitflow, feature branching)"),
            ("Consulente IT | Banca Mediolanum", "22 giugno 2015 – Gennaio 2020", [
                "Sviluppo di nuove funzionalità dell'home banking",
                "Analisi tecniche delle criticità sulle modifiche da effettuare, con relativa stima",
                "Manutenzione applicativa",
            ], "JavaScript, HTML5, CSS, Java (pattern MVC), Ajax, jQuery, JBoss, EJB, OSB, C++, stored procedure, Git, Oracle (Toad)"),
            ("Sviluppatore | People Lab S.r.l.", "Da gennaio 2015", [
                "Sviluppo di un nuovo applicativo internet per la gestione presenze",
            ], "HTML5, CSS, ASP.NET, JavaScript, Ajax, jQuery, Bootstrap, C#, SQL Server"),
            ("Consulente IT | People Lab S.r.l., presso Allianz (Milano)", "Da ottobre 2013", [
                "Sviluppo di nuove funzionalità per un'applicazione di gestione polizze assicurative",
            ], "Visual Basic, HTML, JavaScript, SQL Server"),
            ("Consulente IT | Target Sistemi S.r.l., presso Aler (Milano)", "Marzo – Luglio 2013", [
                "Manutenzione dei sistemi del ciclo attivo e gestione ordinaria del sistema informativo",
            ], "JavaScript, ASP.NET, ASP, VBScript, Oracle (Toad)"),
            ("Stagista | DHL Supply Chain S.p.A., Peschiera Borromeo", "2 aprile – 2 ottobre 2012", [
                "Sviluppo della parte grafica di un nuovo tool per il miglioramento dei processi e la riorganizzazione delle informazioni",
                "Progettazione di un sistema di monitoraggio KPI (Key Performance Indicators) legati alle attività operative",
            ], "JavaScript, ASP.NET, VBScript, MySQL"),
            ("Addetto al magazzino | Tower Light S.r.l. e Ateck S.r.l.", "25 agosto 2010 – 31 dicembre 2011 (interinale)", [
                "Approvvigionamento del materiale alle linee di produzione, ricevimento merci e spedizione del prodotto finito",
                "Utilizzo di SAP per la gestione del magazzino e del carrello elevatore",
            ], None),
        ],
        "projects": [
            ("Switchback | Agente AI per road trip", "2026 · ", ("switchback-trip.vercel.app", "https://switchback-trip.vercel.app/?demo"), [
                "Pianifica road trip rispettando ore di guida, budget e date, con strumenti reali e una fonte per ogni dato",
                "Ripianifica solo i giorni coinvolti da un imprevisto; un validatore deterministico controlla ogni modifica",
                "Unit test (Jest), test end-to-end su 8 dispositivi (Playwright) e valutazione automatica su 12 scenari",
            ], "Next.js, React, TypeScript, Supabase, Leaflet, Docker, API Claude / Gemini"),
            ("Eventi della settimana | Aggregatore di eventi", "2026 · ", ("events-silk-one.vercel.app", "https://events-silk-one.vercel.app/"), [
                "Raccoglie gli eventi della settimana di una città da biglietterie, siti e post social e li classifica con modelli AI",
            ], "Next.js, React, TypeScript, Tailwind, Redis, Docker"),
            ("Portfolio personale", "2026 · ", ("www.andreadondoni.com", "https://www.andreadondoni.com"), [
                "Sito bilingue in Gatsby e Tailwind, con CI/CD su Netlify e test Jest e Playwright su GitHub Actions",
            ], None),
        ],
        "skills": [
            ("Frontend", "JavaScript, React, Next.js, Gatsby, jQuery, HTML5, CSS, Tailwind, Bootstrap, Ajax"),
            ("Testing", "Jest, Playwright"),
            ("Backend", "Java (MVC), C++, C#, ASP.NET, PL/SQL, EJB, OSB, PHP"),
            ("Database", "Oracle (Toad), SQL Server, MySQL"),
            ("Versionamento", "Git (Gitflow, feature branching)"),
            ("Cloud & DevOps", "Docker, AWS, Heroku"),
            ("Altro", "Sviluppo assistito da AI (GitHub Copilot, Claude)"),
        ],
        "education": ("I.T.I.S. G. Cardano, Pavia", "2005 – 2010 — Diploma di Perito Informatico",
                      "Corso di formazione per addetto al montaggio meccanico — Aprile 2011"),
        "languages": ["Italiano: madrelingua", "Inglese: livello B1"],
        "license": "Patente B, automunito",
        "gdpr": "Autorizzo il trattamento dei dati personali contenuti nel presente CV ai sensi del Regolamento UE 2016/679 (GDPR).",
    },
    "en": {
        "contact": [
            "Mobile: 333 4200235  ·  andrea.dondoni91@gmail.com",
            "LinkedIn: " + link("linkedin.com/in/andrea-dondoni-4b717978", "https://linkedin.com/in/andrea-dondoni-4b717978"),
            "GitHub: " + link("github.com/andreaDondoni91", "https://github.com/andreaDondoni91"),
            "Portfolio: " + link("www.andreadondoni.com", "https://www.andreadondoni.com"),
        ],
        "summary": "Frontend Developer with over 10 years of experience building web applications, specialising in JavaScript, React and user-experience optimisation. Currently responsible for the maintenance and frontend development of DeAgostini Publishing's public-facing websites, with growing use of AI-assisted development tools.",
        "tech": "Technologies:",
        "sections": ["PROFESSIONAL EXPERIENCE", "PERSONAL PROJECTS", "TECHNICAL SKILLS", "EDUCATION", "LANGUAGES", "DRIVING LICENCE"],
        "jobs": [
            ("Frontend Developer | DeAgostini Publishing", "September 12, 2022 – present", [
                "Owner of the maintenance and development of the frontend for the company's two public websites",
                "End-to-end application development, from brief to production deployment, ensuring quality and effective user interfaces",
                "Ongoing management and updating of libraries and frameworks",
                "User experience (UX) optimisation",
                "Frontend testing with Jest",
                "Built an automated test suite running against the live websites with Playwright",
                "Integration of AI-assisted development tools (e.g. GitHub Copilot, Claude) to speed up the development cycle",
                "Use of Docker for the local development environment and AWS/Heroku cloud services for deployment",
            ], "JavaScript, React, Next.js, Gatsby, CSS, HTML5, Tailwind, PHP, Jest, Playwright, Git, Docker, AWS, Heroku"),
            ("IT Consultant | Fincons Group, at Banca Mediolanum", "January 2020 – September 2022", [
                "Development and testing of new features within the applications",
                "Collaboration with the client and project manager to refine the architecture design",
                "Drafting of detailed specification documents",
            ], "Frontend: JavaScript, jQuery, HTML5, CSS (media queries), Aria framework — Backend: Java (MVC pattern), JBoss, EJB, OSB, C++, PL/SQL — Version control: Git (Gitflow, feature branching)"),
            ("IT Consultant | Banca Mediolanum", "June 22, 2015 – January 2020", [
                "Development of new home-banking features",
                "Technical analysis of issues related to planned changes, including effort estimation",
                "Application maintenance",
            ], "JavaScript, HTML5, CSS, Java (MVC pattern), Ajax, jQuery, JBoss, EJB, OSB, C++, stored procedures, Git, Oracle (Toad)"),
            ("Developer | People Lab S.r.l.", "From January 2015", [
                "Development of a new web-based attendance management application",
            ], "HTML5, CSS, ASP.NET, JavaScript, Ajax, jQuery, Bootstrap, C#, SQL Server"),
            ("IT Consultant | People Lab S.r.l., at Allianz (Milan)", "From October 2013", [
                "Development of new features for an insurance policy management application",
            ], "Visual Basic, HTML, JavaScript, SQL Server"),
            ("IT Consultant | Target Sistemi S.r.l., at Aler (Milan)", "March – July 2013", [
                "Maintenance of accounts-receivable systems and routine management of the information system",
            ], "JavaScript, ASP.NET, ASP, VBScript, Oracle (Toad)"),
            ("Intern | DHL Supply Chain S.p.A., Peschiera Borromeo", "April 2, 2012 – October 2, 2012", [
                "Development of the front-end graphics for a new tool aimed at improving processes and reorganising information",
                "Design of a KPI (Key Performance Indicator) monitoring system tied to operational activities",
            ], "JavaScript, ASP.NET, VBScript, MySQL"),
            ("Warehouse Operator | Tower Light S.r.l. and Ateck S.r.l.", "August 25, 2010 – December 31, 2011 (temporary agency contract)", [
                "Supplying materials to production lines, receiving goods and shipping finished products",
                "Use of SAP for warehouse management and forklift operation",
            ], None),
        ],
        "projects": [
            ("Switchback | AI road-trip agent", "2026 · ", ("switchback-trip.vercel.app", "https://switchback-trip.vercel.app/?demo"), [
                "Plans road trips within driving-hour, budget and date limits, using real tools and citing a source for every figure",
                "Re-plans only the days affected by a change; a deterministic validator checks every update",
                "Unit tests (Jest), end-to-end tests on 8 devices (Playwright) and automated evaluation on 12 scenarios",
            ], "Next.js, React, TypeScript, Supabase, Leaflet, Docker, Claude / Gemini APIs"),
            ("Eventi della settimana | Events aggregator", "2026 · ", ("events-silk-one.vercel.app", "https://events-silk-one.vercel.app/"), [
                "Collects a city's weekly events from ticketing, websites and social posts, classified with AI",
            ], "Next.js, React, TypeScript, Tailwind, Redis, Docker"),
            ("Personal portfolio", "2026 · ", ("www.andreadondoni.com", "https://www.andreadondoni.com"), [
                "Bilingual Gatsby and Tailwind site with CI/CD on Netlify and Jest and Playwright tests on GitHub Actions",
            ], None),
        ],
        "skills": [
            ("Frontend", "JavaScript, React, Next.js, Gatsby, jQuery, HTML5, CSS, Tailwind, Bootstrap, Ajax"),
            ("Testing", "Jest, Playwright"),
            ("Backend", "Java (MVC), C++, C#, ASP.NET, PL/SQL, EJB, OSB, PHP"),
            ("Databases", "Oracle (Toad), SQL Server, MySQL"),
            ("Version Control", "Git (Gitflow, feature branching)"),
            ("Cloud & DevOps", "Docker, AWS, Heroku"),
            ("Other", "AI-assisted development (GitHub Copilot, Claude)"),
        ],
        "education": ("I.T.I.S. G. Cardano, Pavia", "2005 – 2010 — Diploma in IT Technology (Perito Informatico)",
                      "Mechanical Assembly Operator training course — April 2011"),
        "languages": ["Italian: native speaker", "English: B1 level"],
        "license": "Category B licence, own vehicle",
        "gdpr": "I authorise the processing of my personal data contained in this CV pursuant to EU Regulation 2016/679 (GDPR).",
    },
}

base = dict(fontName="Helvetica", fontSize=9.5, leading=13, textColor=colors.black)
ST = {
    "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=20, leading=24,
                           textColor=colors.Color(0.101961, 0.101961, 0.101961), spaceAfter=8),
    "title": ParagraphStyle("title", fontName="Helvetica", fontSize=12, leading=15, textColor=TEXT, spaceAfter=10),
    "contact": ParagraphStyle("contact", **{**base, "textColor": TEXT}),
    "summary": ParagraphStyle("summary", fontName="Helvetica-Oblique", fontSize=10, leading=14,
                              alignment=TA_JUSTIFY, spaceBefore=10),
    "section": ParagraphStyle("section", fontName="Helvetica-Bold", fontSize=11.5, leading=12, textColor=ACCENT),
    "role": ParagraphStyle("role", fontName="Helvetica-Bold", fontSize=10.5, leading=12, spaceBefore=6),
    "dates": ParagraphStyle("dates", fontName="Helvetica-Oblique", fontSize=9.5, leading=12, textColor=MUTED, spaceAfter=3),
    "bullet": ParagraphStyle("bullet", **base, leftIndent=22, bulletIndent=1, bulletFontSize=9.5),
    "tech": ParagraphStyle("tech", **{**base, "fontName": "Helvetica-Oblique", "textColor": TEXT}, spaceBefore=3),
    "skill": ParagraphStyle("skill", **{**base, "leading": 14}),
    "indented": ParagraphStyle("indented", **base, leftIndent=10),
    "gdpr": ParagraphStyle("gdpr", fontName="Helvetica", fontSize=8, leading=12,
                           textColor=colors.Color(0.4, 0.4, 0.4), spaceBefore=6),
}


def section(title, first=False):
    return [
        Spacer(1, 8),
        Paragraph(escape(title), ST["section"]),
        HRFlowable(width="100%", thickness=0.75, color=ACCENT, spaceBefore=4.75, spaceAfter=4),
    ]


def entry(role, dates_html, bullets, tech, tech_label):
    block = [Paragraph(escape(role), ST["role"]), Paragraph(dates_html, ST["dates"])]
    block += [Paragraph(escape(b), ST["bullet"], bulletText="•") for b in bullets]
    if tech:
        block.append(Paragraph(f'<font name="Helvetica-BoldOblique">{escape(tech_label)}</font> {escape(tech)}', ST["tech"]))
    return KeepTogether(block)


def build(lang, out_dir):
    c = CONTENT[lang]
    out = Path(out_dir) / f"CV_Andrea_Dondoni-{lang}.pdf"
    doc = SimpleDocTemplate(str(out), pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm,
                            topMargin=18 * mm, bottomMargin=14 * mm,
                            title="CV Andrea Dondoni", author="Andrea Dondoni")
    s = c["sections"]
    story = [
        Paragraph("ANDREA DONDONI", ST["name"]),
        Paragraph("Frontend Developer", ST["title"]),
        Paragraph("<br/>".join(c["contact"]), ST["contact"]),
        Paragraph(escape(c["summary"]), ST["summary"]),
    ]
    story += section(s[0])
    for role, dates, bullets, tech in c["jobs"]:
        story.append(entry(role, escape(dates), bullets, tech, c["tech"]))

    story += section(s[1])
    for role, prefix, (label, href), bullets, tech in c["projects"]:
        story.append(entry(role, escape(prefix) + link(label, href), bullets, tech, c["tech"]))

    story += section(s[2])
    story += [Paragraph(f"<b>{escape(k)}:</b> {escape(v)}", ST["skill"]) for k, v in c["skills"]]

    school, diploma, course = c["education"]
    story += section(s[3])
    story.append(Paragraph(f"<b>{escape(school)}</b><br/>{escape(diploma)}", ST["indented"]))
    story.append(Paragraph(escape(course), ST["indented"]))

    story += section(s[4])
    story.append(Paragraph("<br/>".join(escape(x) for x in c["languages"]), ST["indented"]))

    story += section(s[5])
    story.append(Paragraph(escape(c["license"]), ST["indented"]))
    story.append(Paragraph(escape(c["gdpr"]), ST["gdpr"]))

    doc.build(story)
    print("wrote", out)


if __name__ == "__main__":
    out_dir = sys.argv[1] if len(sys.argv) > 1 else Path(__file__).resolve().parents[2] / "static"
    for lang in CONTENT:
        build(lang, out_dir)
