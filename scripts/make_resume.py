"""Generates a clean, ATS-friendly PDF resume from the content used on the site.

The user's original PDF was not available in this workspace, so this produces an
equivalent one-page resume from the same facts. Replace the output with the
original export whenever it is available.
"""

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    HRFlowable,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
)

INK = HexColor("#1a1a1a")
GOLD = HexColor("#8a6a35")
MUTED = HexColor("#5a5a5a")

name_style = ParagraphStyle(
    "name", fontName="Helvetica-Bold", fontSize=21, leading=24, textColor=INK, spaceAfter=3
)
contact_style = ParagraphStyle(
    "contact", fontName="Helvetica", fontSize=8.6, leading=12, textColor=MUTED
)
section_style = ParagraphStyle(
    "section",
    fontName="Helvetica-Bold",
    fontSize=9.2,
    leading=11,
    textColor=GOLD,
    spaceBefore=8,
    spaceAfter=3,
)
role_style = ParagraphStyle(
    "role", fontName="Helvetica-Bold", fontSize=9.8, leading=12.6, textColor=INK
)
meta_style = ParagraphStyle(
    "meta", fontName="Helvetica-Oblique", fontSize=8.6, leading=11.4, textColor=MUTED
)
body_style = ParagraphStyle(
    "body", fontName="Helvetica", fontSize=8.4, leading=11.2, textColor=INK
)
bullet_style = ParagraphStyle(
    "bullet",
    parent=body_style,
    leftIndent=10,
    bulletIndent=0,
    spaceBefore=1,
)

DOC = SimpleDocTemplate(
    "public/Udbhav_N_Chandragiri_Resume.pdf",
    pagesize=A4,
    leftMargin=16 * mm,
    rightMargin=16 * mm,
    topMargin=12 * mm,
    bottomMargin=12 * mm,
    title="Udbhav N Chandragiri — Resume",
    author="Udbhav N Chandragiri",
)


def section(title):
    return [
        Paragraph(title.upper(), section_style),
        HRFlowable(width="100%", thickness=0.6, color=HexColor("#d8cdb8"), spaceAfter=5),
    ]


def bullets(items):
    return [Paragraph(item, bullet_style, bulletText="•") for item in items]


story = [
    Paragraph("UDBHAV N CHANDRAGIRI", name_style),
    Paragraph(
        "Mangaluru, Karnataka, India &nbsp;|&nbsp; +91 9916918871 &nbsp;|&nbsp; "
        "chandragiriudbhav@gmail.com &nbsp;|&nbsp; github.com/udbhavnc7 &nbsp;|&nbsp; "
        "linkedin.com/in/udbhav-n-c-08d15h4",
        contact_style,
    ),
    Spacer(1, 4),
    HRFlowable(width="100%", thickness=0.8, color=GOLD),
]

story += section("Profile")
story.append(
    Paragraph(
        "Third-year Computer Science Engineering (Data Science) student with experience building "
        "AI-powered, full-stack, mobile and data-driven academic applications. Project work spans "
        "predictive systems, healthcare technology, personal finance, safety applications and AI "
        "agents; recognised in national and regional hackathons.",
        body_style,
    )
)

story += section("Education")
story.append(Paragraph("St Joseph Engineering College, Mangaluru", role_style))
story.append(
    Paragraph(
        "B.E. in Computer Science Engineering with Data Science &nbsp;·&nbsp; 3rd Year",
        meta_style,
    )
)
story.append(Spacer(1, 2))
story.append(Paragraph("Sharada PU College", role_style))
story.append(Paragraph("Pre-University Education &nbsp;·&nbsp; Grade: 90", meta_style))
story.append(Spacer(1, 2))
story.append(Paragraph("Canara High School", role_style))
story.append(Paragraph("Classes 1–10 &nbsp;·&nbsp; Grade: 93", meta_style))

story += section("Technical Skills")
for label, value in [
    ("Programming", "JavaScript, TypeScript, Python, C, SQL, Kotlin"),
    ("Web & Mobile", "React, HTML, CSS, Flutter, Jetpack Compose"),
    ("Backend & Data", "Node.js, FastAPI, PostgreSQL, Firebase, Supabase, Room, Hilt"),
    (
        "AI & Integrations",
        "Retrieval-Augmented Generation (RAG), Gemini, AI/ML application development, "
        "API integration, database integration",
    ),
]:
    story.append(Paragraph(f"<b>{label}:</b> {value}", body_style))
    story.append(Spacer(1, 2))

story += section("Academic Projects")
projects = [
    (
        "LUME",
        "TypeScript | Render",
        "Land-acquisition milestone delay prediction application using project signals and "
        "evidence-backed explanations; deployed on Render.",
    ),
    (
        "NAYANA",
        "JavaScript | Vercel",
        "Gaze-tracking clinical platform offering eye-driven communication and real-time "
        "clinician telemetry for people with mobility and speech impairments; deployed on Vercel.",
    ),
    (
        "KAWACH — Smart Women Safety System",
        "React / Flutter | Firebase / Supabase",
        "Safety application supporting silent SOS, guardian alerts, live location, fake calls and "
        "emergency communication; uses Google Maps, Geolocator, FCM and speech recognition.",
    ),
    (
        "VIORIS",
        "Python",
        "Private, auditable voice-first agent combining planning, memory, specialist agents, "
        "connectors, device control and permission management.",
    ),
    (
        "SAATHI — Voice-First Recovery Companion",
        "React | TypeScript | Node.js | Gemini AI",
        "Multilingual post-discharge companion integrating prescription OCR, medication "
        "inventory, deterministic symptom triage and caretaker synchronization.",
    ),
    (
        "SANCHAY — Personal Finance Manager",
        "Kotlin | Jetpack Compose | Room | Hilt",
        "Customized Ivy Wallet-based Android finance application for managing income, expenses, "
        "budgets and financial goals.",
    ),
]
for title, stack, description in projects:
    story.append(Paragraph(f"{title} &nbsp;<font color='#5a5a5a' size='8'>{stack}</font>", role_style))
    story.append(Paragraph(description, body_style))
    story.append(Spacer(1, 3))

story += section("Achievements & Recognition")
story += bullets(
    [
        "<b>REVA RIFT — HACK.ALGO | Winner:</b> VORTEX, an AI escrow system on Algorand with AI "
        "verification, sandbox code testing and on-chain payouts ($350 prize).",
        "<b>AAKRITHI '26 — AETHERION</b> | Best Startup Award.",
        "<b>Build for Bengaluru</b> | Top 30 of 2,000 teams.",
        "<b>Coastal India Hackathon</b> | Top 30 of 800 teams.",
        "<b>SYNERGIA '25</b> | Top 30 of 1,500 teams.",
        "<b>Sambhram '25 — Line Quest</b> | 2nd Place.",
        "<b>Smart India Hackathon 2026</b> | Advanced to next round with LUME and SwasthyaSetu "
        "(team project).",
    ]
)

story += section("Certifications")
story += bullets(
    [
        "Full Stack Web Development Course — Udemy",
        "Flutter App Development Course — Udemy",
    ]
)

if __name__ == "__main__":
    DOC.build(story)
    print("wrote public/Udbhav_N_Chandragiri_Resume.pdf")
