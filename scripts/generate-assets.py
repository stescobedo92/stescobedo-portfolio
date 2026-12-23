"""Generate ATS-friendly CV PDFs (EN + ES) with vector icons matching /resume,
emerald bullets, clean spacing, 2-column book-style projects (10 total: 5+5),
plus a 1200x630 OpenGraph banner."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from reportlab.graphics.shapes import (
    Circle,
    Drawing,
    Line,
    Path as RLPath,
    PolyLine,
    Polygon,
    Rect,
)
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import (
    HRFlowable,
    KeepTogether,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
PUBLIC.mkdir(parents=True, exist_ok=True)

NAVY = colors.HexColor("#0f172a")
SLATE = colors.HexColor("#334155")
MUTED = colors.HexColor("#64748b")
EMERALD = colors.HexColor("#059669")
EMERALD_BG = colors.HexColor("#ecfdf5")
EMERALD_BORDER = colors.HexColor("#6ee7b7")
BORDER = colors.HexColor("#cbd5e1")
SOFT_RULE = colors.HexColor("#e2e8f0")
WHITE = colors.white

BULLET = '<font color="#059669"><b>&#8226;</b></font>&nbsp;&nbsp;'
USABLE_WIDTH = 7.34 * inch  # letter (8.5in) - 2 * 0.58in margins


def _svg_mapper(size: float, pad: float = 0.0):
    """Map 24x24 top-down SVG coordinates into positive ReportLab Drawing coordinates."""
    span = size - 2.0 * pad
    scale = span / 24.0

    def pt(x: float, y: float) -> tuple[float, float]:
        return (pad + x * scale, size - pad - y * scale)

    return pt, scale


def _add_polyline(d: Drawing, coords: list[tuple[float, float]], pt, **kwargs):
    flat: list[float] = []
    for x, y in coords:
        px, py = pt(x, y)
        flat.extend([px, py])
    d.add(PolyLine(flat, **kwargs))


def _add_polygon(d: Drawing, coords: list[tuple[float, float]], pt, **kwargs):
    flat: list[float] = []
    for x, y in coords:
        px, py = pt(x, y)
        flat.extend([px, py])
    d.add(Polygon(flat, **kwargs))


def _github_path(pt) -> RLPath:
    """Exact GitHub Octocat vector path matching Icon.astro (24x24 viewBox)."""
    p = RLPath(fillColor=EMERALD, strokeColor=None, strokeWidth=0)

    def m(x, y):
        p.moveTo(*pt(x, y))

    def c(x1, y1, x2, y2, x, y):
        p.curveTo(*pt(x1, y1), *pt(x2, y2), *pt(x, y))

    def l(x, y):
        p.lineTo(*pt(x, y))

    m(12.0, 0.0)
    c(5.37, 0.0, 0.0, 5.37, 0.0, 12.0)
    c(0.0, 17.30, 3.44, 21.80, 8.21, 23.39)
    c(8.81, 23.50, 9.00, 23.13, 9.00, 22.81)
    l(9.00, 20.58)
    c(5.66, 21.31, 4.97, 19.16, 4.97, 19.16)
    c(4.42, 17.77, 3.64, 17.40, 3.64, 17.40)
    c(2.55, 16.66, 3.72, 16.67, 3.72, 16.67)
    c(4.92, 16.75, 5.56, 17.91, 5.56, 17.91)
    c(6.63, 19.74, 8.37, 19.21, 9.05, 18.91)
    c(9.16, 18.13, 9.47, 17.60, 9.81, 17.30)
    c(7.15, 17.00, 4.34, 15.97, 4.34, 11.37)
    c(4.34, 10.06, 4.81, 8.99, 5.58, 8.15)
    c(5.46, 7.85, 5.04, 6.63, 5.70, 4.97)
    c(5.70, 4.97, 6.71, 4.65, 9.00, 6.20)
    c(9.96, 5.93, 10.98, 5.80, 12.00, 5.80)
    c(13.02, 5.80, 14.05, 5.93, 15.00, 6.20)
    c(17.29, 4.65, 18.30, 4.97, 18.30, 4.97)
    c(18.95, 6.63, 18.54, 7.85, 18.42, 8.15)
    c(19.19, 8.99, 19.66, 10.06, 19.66, 11.37)
    c(19.66, 15.98, 16.85, 16.99, 14.18, 17.29)
    c(14.61, 17.66, 15.00, 18.39, 15.00, 19.51)
    l(15.00, 22.80)
    c(15.00, 23.12, 15.19, 23.49, 15.80, 23.38)
    c(20.56, 21.80, 24.0, 17.30, 24.0, 12.0)
    c(24.0, 5.37, 18.63, 0.0, 12.0, 0.0)
    p.closePath()
    return p


def make_contact_icon(kind: str, size: float = 10.5) -> Drawing:
    """Create a crisp native-vector contact icon matching /resume."""
    d = Drawing(size, size)
    pt, s = _svg_mapper(size, pad=0.3)
    sw = max(0.85, 1.9 * s)

    if kind == "pin":
        p = RLPath(fillColor=None, strokeColor=EMERALD, strokeWidth=sw, strokeLineJoin=1, strokeLineCap=1)
        p.moveTo(*pt(12, 22))
        p.curveTo(*pt(7.2, 17.2), *pt(4, 13.4), *pt(4, 10))
        p.curveTo(*pt(4, 5.58), *pt(7.58, 2), *pt(12, 2))
        p.curveTo(*pt(16.42, 2), *pt(20, 5.58), *pt(20, 10))
        p.curveTo(*pt(20, 13.4), *pt(16.8, 17.2), *pt(12, 22))
        p.closePath()
        d.add(p)
        cx, cy = pt(12, 9.8)
        d.add(Circle(cx, cy, 2.9 * s, fillColor=None, strokeColor=EMERALD, strokeWidth=sw))

    elif kind == "mail":
        x0, y0 = pt(2, 20)
        d.add(
            Rect(
                x0,
                y0,
                20 * s,
                16 * s,
                rx=2.0 * s,
                ry=2.0 * s,
                fillColor=None,
                strokeColor=EMERALD,
                strokeWidth=sw,
            )
        )
        _add_polyline(
            d,
            [(2.4, 6.8), (12.0, 13.2), (21.6, 6.8)],
            pt,
            strokeColor=EMERALD,
            strokeWidth=sw,
            strokeLineCap=1,
            strokeLineJoin=1,
        )

    elif kind == "globe":
        cx, cy = pt(12, 12)
        d.add(Circle(cx, cy, 9.8 * s, fillColor=None, strokeColor=EMERALD, strokeWidth=sw))
        d.add(Line(*pt(2.2, 12), *pt(21.8, 12), strokeColor=EMERALD, strokeWidth=sw * 0.85))
        meridian = RLPath(fillColor=None, strokeColor=EMERALD, strokeWidth=sw * 0.85)
        meridian.moveTo(*pt(12, 2.2))
        meridian.curveTo(*pt(16.2, 6.2), *pt(16.2, 17.8), *pt(12, 21.8))
        meridian.curveTo(*pt(7.8, 17.8), *pt(7.8, 6.2), *pt(12, 2.2))
        d.add(meridian)

    elif kind == "github":
        d.add(_github_path(pt))

    elif kind == "linkedin":
        x0, y0 = pt(0.8, 23.2)
        d.add(
            Rect(
                x0,
                y0,
                22.4 * s,
                22.4 * s,
                rx=3.2 * s,
                ry=3.2 * s,
                fillColor=EMERALD,
                strokeColor=None,
            )
        )
        # White 'i' dot + bar
        ix, iy = pt(6.2, 6.4)
        d.add(Circle(ix, iy, 1.85 * s, fillColor=WHITE, strokeColor=None))
        bx, by = pt(4.6, 19.6)
        d.add(Rect(bx, by, 3.2 * s, 9.8 * s, fillColor=WHITE, strokeColor=None))
        # White 'n' stem + arch
        np = RLPath(fillColor=WHITE, strokeColor=None)
        np.moveTo(*pt(10.0, 19.6))
        np.lineTo(*pt(10.0, 9.8))
        np.lineTo(*pt(13.0, 9.8))
        np.lineTo(*pt(13.0, 11.3))
        np.curveTo(*pt(13.6, 10.2), *pt(14.7, 9.4), *pt(16.3, 9.4))
        np.curveTo(*pt(18.9, 9.4), *pt(20.0, 11.1), *pt(20.0, 14.1))
        np.lineTo(*pt(20.0, 19.6))
        np.lineTo(*pt(16.8, 19.6))
        np.lineTo(*pt(16.8, 14.6))
        np.curveTo(*pt(16.8, 13.1), *pt(16.2, 12.2), *pt(15.0, 12.2))
        np.curveTo(*pt(13.7, 12.2), *pt(13.2, 13.1), *pt(13.2, 14.6))
        np.lineTo(*pt(13.2, 19.6))
        np.closePath()
        d.add(np)

    elif kind == "stackoverflow":
        # Exact Stack Overflow tray + 5 rising tilted bars from Icon.astro
        _add_polygon(
            d,
            [
                (3.0, 15.0),
                (4.71, 15.0),
                (4.71, 20.13),
                (17.36, 20.13),
                (17.36, 15.0),
                (19.07, 15.0),
                (19.07, 22.0),
                (3.0, 22.0),
            ],
            pt,
            fillColor=EMERALD,
            strokeColor=None,
        )
        bars = [
            [(6.42, 18.10), (15.00, 18.10), (15.00, 16.39), (6.42, 16.39)],
            [(6.69, 14.13), (15.05, 15.91), (15.41, 14.24), (7.04, 12.46)],
            [(7.85, 10.21), (15.59, 13.82), (16.31, 12.27), (8.57, 8.65)],
            [(10.12, 6.43), (16.68, 11.89), (17.77, 10.58), (11.22, 5.12)],
            [(13.44, 1.04), (18.62, 8.01), (20.01, 6.96), (14.84, 0.0)],
        ]
        for bar in bars:
            _add_polygon(d, bar, pt, fillColor=EMERALD, strokeColor=None)

    return d


def make_section_icon_badge(kind: str, size: float = 15.0) -> Drawing:
    """Create a rounded emerald-tinted icon badge matching .cv-h2-icon in /resume."""
    d = Drawing(size, size)
    d.add(
        Rect(
            0.4,
            0.4,
            size - 0.8,
            size - 0.8,
            rx=3.2,
            ry=3.2,
            fillColor=EMERALD_BG,
            strokeColor=EMERALD_BORDER,
            strokeWidth=0.65,
        )
    )
    pt, s = _svg_mapper(size, pad=2.7)
    sw = max(0.85, 2.0 * s)

    if kind == "user":
        cx, cy = pt(12, 7.2)
        d.add(Circle(cx, cy, 3.9 * s, fillColor=None, strokeColor=EMERALD, strokeWidth=sw))
        sh = RLPath(fillColor=None, strokeColor=EMERALD, strokeWidth=sw, strokeLineCap=1)
        sh.moveTo(*pt(4.5, 20.5))
        sh.lineTo(*pt(4.5, 18.8))
        sh.curveTo(*pt(4.5, 16.0), *pt(6.8, 14.5), *pt(9.5, 14.5))
        sh.lineTo(*pt(14.5, 14.5))
        sh.curveTo(*pt(17.2, 14.5), *pt(19.5, 16.0), *pt(19.5, 18.8))
        sh.lineTo(*pt(19.5, 20.5))
        d.add(sh)

    elif kind == "code":
        _add_polyline(
            d,
            [(8.5, 6.2), (2.5, 12.0), (8.5, 17.8)],
            pt,
            strokeColor=EMERALD,
            strokeWidth=sw,
            strokeLineCap=1,
            strokeLineJoin=1,
        )
        _add_polyline(
            d,
            [(15.5, 6.2), (21.5, 12.0), (15.5, 17.8)],
            pt,
            strokeColor=EMERALD,
            strokeWidth=sw,
            strokeLineCap=1,
            strokeLineJoin=1,
        )

    elif kind == "briefcase":
        x0, y0 = pt(2.2, 20.5)
        d.add(
            Rect(
                x0,
                y0,
                19.6 * s,
                13.0 * s,
                rx=2.0 * s,
                ry=2.0 * s,
                fillColor=None,
                strokeColor=EMERALD,
                strokeWidth=sw,
            )
        )
        handle = RLPath(fillColor=None, strokeColor=EMERALD, strokeWidth=sw, strokeLineCap=1)
        handle.moveTo(*pt(8.5, 7.5))
        handle.lineTo(*pt(8.5, 5.2))
        handle.curveTo(*pt(8.5, 4.0), *pt(9.3, 3.5), *pt(10.4, 3.5))
        handle.lineTo(*pt(13.6, 3.5))
        handle.curveTo(*pt(14.7, 3.5), *pt(15.5, 4.0), *pt(15.5, 5.2))
        handle.lineTo(*pt(15.5, 7.5))
        d.add(handle)
        d.add(Line(*pt(2.6, 12.6), *pt(21.4, 12.6), strokeColor=EMERALD, strokeWidth=sw * 0.75))

    elif kind == "folder":
        fp = RLPath(fillColor=None, strokeColor=EMERALD, strokeWidth=sw, strokeLineJoin=1, strokeLineCap=1)
        fp.moveTo(*pt(2.5, 7.0))
        fp.curveTo(*pt(2.5, 5.5), *pt(3.4, 4.8), *pt(4.8, 4.8))
        fp.lineTo(*pt(9.6, 4.8))
        fp.lineTo(*pt(11.6, 7.2))
        fp.lineTo(*pt(19.2, 7.2))
        fp.curveTo(*pt(20.6, 7.2), *pt(21.5, 8.0), *pt(21.5, 9.4))
        fp.lineTo(*pt(21.5, 17.8))
        fp.curveTo(*pt(21.5, 19.2), *pt(20.6, 20.0), *pt(19.2, 20.0))
        fp.lineTo(*pt(4.8, 20.0))
        fp.curveTo(*pt(3.4, 20.0), *pt(2.5, 19.2), *pt(2.5, 17.8))
        fp.closePath()
        d.add(fp)

    elif kind == "award":
        cx, cy = pt(12, 8.6)
        d.add(Circle(cx, cy, 5.6 * s, fillColor=None, strokeColor=EMERALD, strokeWidth=sw))
        _add_polyline(
            d,
            [(8.5, 13.4), (7.2, 21.2), (12.0, 18.4), (16.8, 21.2), (15.5, 13.4)],
            pt,
            strokeColor=EMERALD,
            strokeWidth=sw,
            strokeLineCap=1,
            strokeLineJoin=1,
        )

    return d


def make_section_header(icon_kind: str, title: str, title_style: ParagraphStyle) -> Table:
    """Build a section header row pairing a vector icon badge with the title."""
    badge = make_section_icon_badge(icon_kind, size=14.5)
    tbl = Table(
        [[badge, Paragraph(title, title_style)]],
        colWidths=[20.0, USABLE_WIDTH - 20.0],
    )
    tbl.setStyle(
        TableStyle(
            [
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
                ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
            ]
        )
    )
    return tbl


def make_contact_cell(icon_kind: str, html_text: str, text_style: ParagraphStyle, col_width: float) -> Table:
    """Pair a crisp contact icon with its label/hyperlink."""
    icon = make_contact_icon(icon_kind, size=9.8)
    tbl = Table(
        [[icon, Paragraph(html_text, text_style)]],
        colWidths=[13.5, col_width - 13.5],
    )
    tbl.setStyle(
        TableStyle(
            [
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
                ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
            ]
        )
    )
    return tbl


def build_resume_pdf(output_path: Path, lang: str) -> None:
    is_es = lang == "es"
    title_meta = (
        "Sergio Triana Escobedo - CV (ES)"
        if is_es
        else "Sergio Triana Escobedo - Resume (EN)"
    )
    subject_meta = (
        "Desarrollador Full Stack & Backend Senior (.NET, Rust, Cloud)"
        if is_es
        else "Senior Full Stack & Backend Software Engineer (.NET, Rust, Cloud)"
    )

    doc = SimpleDocTemplate(
        str(output_path),
        pagesize=letter,
        leftMargin=0.58 * inch,
        rightMargin=0.58 * inch,
        topMargin=0.46 * inch,
        bottomMargin=0.44 * inch,
        title=title_meta,
        author="Sergio Triana Escobedo",
        subject=subject_meta,
    )

    base = getSampleStyleSheet()
    name_style = ParagraphStyle(
        "CVName",
        parent=base["Title"],
        fontName="Helvetica-Bold",
        fontSize=19.5,
        leading=23,
        textColor=NAVY,
        alignment=0,
        spaceAfter=1.5,
    )
    role_style = ParagraphStyle(
        "CVRole",
        parent=base["Normal"],
        fontName="Helvetica-Bold",
        fontSize=10.2,
        leading=13,
        textColor=EMERALD,
        spaceAfter=6,
    )
    contact_cell_style = ParagraphStyle(
        "CVContactCell",
        parent=base["Normal"],
        fontName="Helvetica",
        fontSize=8.0,
        leading=10.8,
        textColor=SLATE,
    )
    section_title_style = ParagraphStyle(
        "CVSectionTitle",
        parent=base["Heading2"],
        fontName="Helvetica-Bold",
        fontSize=9.6,
        leading=12.0,
        textColor=EMERALD,
        spaceBefore=0,
        spaceAfter=0,
    )
    body_style = ParagraphStyle(
        "CVBody",
        parent=base["Normal"],
        fontName="Helvetica",
        fontSize=8.85,
        leading=12.6,
        textColor=SLATE,
        spaceBefore=3,
        spaceAfter=3,
    )
    skill_bullet_style = ParagraphStyle(
        "CVSkillBullet",
        parent=base["Normal"],
        fontName="Helvetica",
        fontSize=8.75,
        leading=12.3,
        leftIndent=12,
        firstLineIndent=-9,
        textColor=SLATE,
        spaceAfter=2.5,
    )
    job_title_style = ParagraphStyle(
        "CVJobTitle",
        parent=base["Normal"],
        fontName="Helvetica-Bold",
        fontSize=9.5,
        leading=12.4,
        textColor=NAVY,
    )
    job_meta_style = ParagraphStyle(
        "CVJobMeta",
        parent=base["Normal"],
        fontName="Helvetica",
        fontSize=8.3,
        leading=12.0,
        textColor=MUTED,
        alignment=2,
    )
    bullet_style = ParagraphStyle(
        "CVBullet",
        parent=base["Normal"],
        fontName="Helvetica",
        fontSize=8.65,
        leading=12.2,
        leftIndent=13,
        firstLineIndent=-9.5,
        textColor=SLATE,
        spaceBefore=0.8,
        spaceAfter=2.0,
    )
    book_proj_style = ParagraphStyle(
        "CVBookProj",
        parent=base["Normal"],
        fontName="Helvetica",
        fontSize=8.25,
        leading=11.4,
        leftIndent=11,
        firstLineIndent=-8.5,
        textColor=SLATE,
        alignment=0,  # Clean left-aligned narrow book columns (no stretched spacing)
        spaceBefore=1,
        spaceAfter=5.5,
    )
    stack_inline_style = ParagraphStyle(
        "CVStackInline",
        parent=base["Normal"],
        fontName="Helvetica-Oblique",
        fontSize=8.0,
        leading=11.0,
        leftIndent=4,
        textColor=MUTED,
        spaceBefore=1.5,
        spaceAfter=4.5,
    )

    story = []

    # Header: Name + Role + 2-Row Vector-Icon Contact Grid
    story.append(Paragraph("SERGIO TRIANA ESCOBEDO", name_style))
    story.append(
        Paragraph(
            "Desarrollador Full Stack &amp; Ingeniero Backend (8+ años)"
            if is_es
            else "Full Stack Developer &amp; Backend Software Engineer (8+ Years)",
            role_style,
        )
    )

    r1_widths = [1.85 * inch, 1.90 * inch, 1.44 * inch, 2.15 * inch]
    loc_label = "Cuernavaca, México (Remoto)" if is_es else "Cuernavaca, Mexico (Remote)"
    contact_row1 = Table(
        [
            [
                make_contact_cell("pin", loc_label, contact_cell_style, r1_widths[0]),
                make_contact_cell(
                    "mail",
                    '<a href="mailto:stescobedo.31@gmail.com" color="#334155">stescobedo.31@gmail.com</a>',
                    contact_cell_style,
                    r1_widths[1],
                ),
                make_contact_cell(
                    "globe",
                    '<a href="https://stescobedo.com" color="#334155">stescobedo.com</a>',
                    contact_cell_style,
                    r1_widths[2],
                ),
                make_contact_cell(
                    "github",
                    '<a href="https://github.com/stescobedo92" color="#334155">github.com/stescobedo92</a>',
                    contact_cell_style,
                    r1_widths[3],
                ),
            ]
        ],
        colWidths=r1_widths,
    )
    contact_row1.setStyle(
        TableStyle(
            [
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 4),
                ("TOPPADDING", (0, 0), (-1, -1), 1),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
                ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
            ]
        )
    )
    story.append(contact_row1)

    r2_widths = [3.44 * inch, 3.90 * inch]
    contact_row2 = Table(
        [
            [
                make_contact_cell(
                    "linkedin",
                    '<a href="https://www.linkedin.com/in/sergio-triana-escobedo-81a452b9/" color="#334155">'
                    "linkedin.com/in/sergio-triana-escobedo-81a452b9</a>",
                    contact_cell_style,
                    r2_widths[0],
                ),
                make_contact_cell(
                    "stackoverflow",
                    '<a href="https://stackoverflow.com/users/10401911/sergio-triana-escobedo" color="#334155">'
                    "stackoverflow.com/users/10401911/sergio-triana-escobedo</a>",
                    contact_cell_style,
                    r2_widths[1],
                ),
            ]
        ],
        colWidths=r2_widths,
    )
    contact_row2.setStyle(
        TableStyle(
            [
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 4),
                ("TOPPADDING", (0, 0), (-1, -1), 1),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
            ]
        )
    )
    story.append(contact_row2)
    story.append(HRFlowable(width="100%", thickness=1.4, color=EMERALD, spaceAfter=7))

    # Summary
    story.append(
        make_section_header(
            "user",
            "PERFIL PROFESIONAL" if is_es else "PROFESSIONAL SUMMARY",
            section_title_style,
        )
    )
    summary_text = (
        "Ingeniero de Software Full Stack con más de 8 años de experiencia diseñando y "
        "entregando servicios backend confiables, arquitecturas cloud y herramientas de "
        "desarrollo. Especializado en .NET, Rust, Node.js, Python, C/C++, TypeScript, "
        "AWS/Azure, Docker y PostgreSQL, con enfoque en contratos limpios de API, "
        "automatización y mantenibilidad a largo plazo."
        if is_es
        else "Full Stack Software Engineer with 8+ years of experience building reliable "
        "backend services, cloud-native architectures, and developer tooling. Specialized "
        "in .NET, Rust, Node.js, Python, C/C++, TypeScript, AWS/Azure, Docker, and "
        "PostgreSQL, focusing on clean API boundaries, automation, and maintainable delivery."
    )
    story.append(Paragraph(summary_text, body_style))

    # Skills
    story.append(Spacer(1, 5))
    story.append(
        make_section_header(
            "code",
            "STACK TECNICO" if is_es else "TECHNICAL SKILLS",
            section_title_style,
        )
    )
    story.append(Spacer(1, 3))
    skill_lines = (
        [
            "<b>Lenguajes y Runtimes:</b> .NET (C#), Rust, TypeScript, Node.js, Python, C/C++, Go, SQL",
            "<b>Cloud y DevOps:</b> AWS (Lambda), Azure, Docker, GitHub Actions, Linux, CI/CD, Git",
            "<b>Arquitectura y Datos:</b> Sistemas Distribuidos, Microservicios, REST APIs, PostgreSQL, Seguridad y CLI Tooling",
        ]
        if is_es
        else [
            "<b>Languages &amp; Runtimes:</b> .NET (C#), Rust, TypeScript, Node.js, Python, C/C++, Go, SQL",
            "<b>Cloud &amp; DevOps:</b> AWS (Lambda), Azure, Docker, GitHub Actions, Linux, CI/CD, Git",
            "<b>Architecture &amp; Data:</b> Distributed Systems, Microservices, REST APIs, PostgreSQL, Security &amp; CLI Tooling",
        ]
    )
    for line in skill_lines:
        story.append(Paragraph(f"{BULLET}{line}", skill_bullet_style))

    # Experience
    story.append(Spacer(1, 5))
    story.append(
        make_section_header(
            "briefcase",
            "EXPERIENCIA LABORAL" if is_es else "WORK EXPERIENCE",
            section_title_style,
        )
    )
    story.append(HRFlowable(width="100%", thickness=0.6, color=BORDER, spaceBefore=3, spaceAfter=5))

    experiences = (
        [
            (
                "Ingeniero de Desarrollo de Software — Apex Systems",
                "Sep 2022 - Actual  |  Remoto",
                [
                    "Entrega de servicios backend escalables en producción con contratos de API limpios y desacoplados.",
                    "Mejora de flujos cloud y automatización backend con enfoque en confiabilidad operativa.",
                    "Colaboración continua en equipos distribuidos y ciclos predecibles de despliegue.",
                ],
                "Stack: .NET, C#, AWS Lambda, Docker, GitHub Actions, PostgreSQL",
            ),
            (
                "Desarrollador Full-Stack .NET — Peraton",
                "May 2023 - Oct 2024  |  Remoto",
                [
                    "Implementación de funcionalidades full-stack e integraciones backend en .NET con flujos seguros.",
                    "Soporte a plataformas cloud y entregas a producción bajo arquitectura modular mantenible.",
                ],
                "Stack: .NET, C#, REST APIs, TypeScript, Cloud Platform",
            ),
            (
                "Desarrollador de Software Backend — Kimia Group",
                "Mar 2022 - Ago 2022  |  Remoto",
                [
                    "Desarrollo de componentes backend e integraciones para sistemas de alto rendimiento.",
                    "Trabajo en flujos de datos, confiabilidad de servicios y guardrails operativos.",
                ],
                "Stack: Node.js, .NET, Microservicios, Azure, PostgreSQL",
            ),
            (
                "Ingeniero de Desarrollo de Software — GSoft Innovation",
                "Abr 2021 - Abr 2022  |  Remoto",
                [
                    "Desarrollo de módulos empresariales y flujos backend priorizando entregas predecibles.",
                    "Participación activa en code reviews, calidad de código y preparación de releases.",
                ],
                "Stack: .NET, C#, SQL, REST APIs, Git",
            ),
            (
                "Desarrollador Full-Stack — MC Systems",
                "Abr 2021 - Abr 2022  |  Remoto",
                [
                    "Construcción de funcionalidades full-stack e integración de APIs para sistemas internos.",
                    "Mantenimiento de estándares de calidad, documentación técnica y hábitos de pruebas.",
                ],
                "Stack: .NET, TypeScript, REST APIs, SQL",
            ),
            (
                "Desarrollador de Software Backend — NTSprint",
                "May 2020 - Mar 2021  |  Remoto",
                [
                    "Implementación de servicios backend y lógica de datos para aplicaciones orientadas a servicios.",
                    "Soporte a producción y consolidación de arquitectura de capa de datos.",
                ],
                "Stack: .NET, C#, Servicios Backend, SQL",
            ),
        ]
        if is_es
        else [
            (
                "Software Developer Engineer — Apex Systems",
                "Sep 2022 - Present  |  Remote",
                [
                    "Delivered scalable backend and cloud-facing production services with clean API boundaries.",
                    "Improved cloud workflows and backend automation focused on operational clarity and reliability.",
                    "Collaborated across distributed engineering teams and continuous release cycles.",
                ],
                "Stack: .NET, C#, AWS Lambda, Docker, GitHub Actions, PostgreSQL",
            ),
            (
                "Full-Stack .NET Developer — Peraton",
                "May 2023 - Oct 2024  |  Remote",
                [
                    "Built full-stack features and backend integrations with .NET emphasizing secure flows and clear service contracts.",
                    "Supported cloud platform operations, production delivery, and maintainable application architecture.",
                ],
                "Stack: .NET, C#, REST APIs, TypeScript, Cloud Platform",
            ),
            (
                "Backend Software Developer — Kimia Group",
                "Mar 2022 - Aug 2022  |  Remote",
                [
                    "Developed backend components and API integrations for high-throughput systems with operational guardrails.",
                    "Strengthened data pipelines and service reliability through iterative delivery cycles.",
                ],
                "Stack: Node.js, .NET, Microservices, Azure, PostgreSQL",
            ),
            (
                "Software Developer Engineer — GSoft Innovation",
                "Apr 2021 - Apr 2022  |  Remote",
                [
                    "Created business application modules and backend workflows with predictable delivery.",
                    "Contributed to code reviews, release readiness, and maintainable architecture.",
                ],
                "Stack: .NET, C#, SQL, REST APIs, Git",
            ),
            (
                "Full-Stack Developer — MC Systems",
                "Apr 2021 - Apr 2022  |  Remote",
                [
                    "Built full-stack enterprise features connecting user-facing workflows with backend APIs.",
                    "Maintained clear implementation standards, API integration quality, and testing habits.",
                ],
                "Stack: .NET, TypeScript, REST APIs, SQL",
            ),
            (
                "Backend Software Developer — NTSprint",
                "May 2020 - Mar 2021  |  Remote",
                [
                    "Delivered backend functionality, service layers, and data handling improvements for production apps.",
                    "Strengthened foundations for service-oriented architecture and full-stack delivery.",
                ],
                "Stack: .NET, C#, Backend Services, SQL",
            ),
        ]
    )

    for idx, (heading, dates, bullets, stack_line) in enumerate(experiences):
        tbl = Table(
            [[Paragraph(heading, job_title_style), Paragraph(dates, job_meta_style)]],
            colWidths=[4.9 * inch, 2.44 * inch],
        )
        tbl.setStyle(
            TableStyle(
                [
                    ("LEFTPADDING", (0, 0), (-1, -1), 0),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                    ("TOPPADDING", (0, 0), (-1, -1), 4),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 2.5),
                    ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ]
            )
        )
        job_block = [tbl]
        for b in bullets:
            job_block.append(Paragraph(f"{BULLET}{b}", bullet_style))
        job_block.append(Paragraph(stack_line, stack_inline_style))
        story.append(KeepTogether(job_block))
        if idx < len(experiences) - 1:
            story.append(
                HRFlowable(
                    width="100%",
                    thickness=0.4,
                    color=SOFT_RULE,
                    spaceBefore=1,
                    spaceAfter=6,
                )
            )

    # Selected Open-Source Projects — Two-Column Book Spread (10 projects: 5 left + 5 right)
    projects_data = (
        [
            (
                ".NET Version Manager",
                "Rust, .NET, CLI · v0.4.0",
                "https://github.com/stescobedo92/dotnet-version-manager",
                "CLI multiplataforma para descubrir e intercambiar versiones del SDK de .NET de forma atómica (27+ stars).",
            ),
            (
                "jwmv",
                "C#, .NET, CLI · v2.0.0",
                "https://github.com/stescobedo92/jwmv",
                "Utilidad CLI rápida y ligera para instalar, gestionar y alternar múltiples versiones de JVM (11+ stars).",
            ),
            (
                "apppass",
                "Rust, Seguridad, CLI · v2.1.0",
                "https://github.com/stescobedo92/apppass",
                "Generador y gestor local-first de contraseñas de alta entropía con superficie CLI mínima (GPL-3.0).",
            ),
            (
                "swagger-cpp",
                "C++23, OpenAPI · v0.4.0",
                "https://github.com/stescobedo92/swagger-cpp",
                "Librería moderna en C++23 para leer, escribir y validar especificaciones OpenAPI y Swagger (6+ stars).",
            ),
            (
                "vscode-wpf-xml-preview",
                "JavaScript, VS Code · v1.1.0",
                "https://github.com/stescobedo92/vscode-wpf-xml-preview",
                "Extensión de VS Code con previsualización XML en tiempo real y renderizado visual estilo WPF (6+ stars).",
            ),
            (
                "Keep Assets Protected Securely (kaps)",
                "Rust, Criptografía · v0.2.0",
                "https://github.com/stescobedo92/kaps",
                "Utilidad CLI local que combina cifrado autenticado (AEAD) con ergonomía simple para proteger activos (GPL-3.0).",
            ),
            (
                "GenericDtoSourceGenerator",
                "C#, Roslyn · v1.1.0",
                "https://github.com/stescobedo92/GenericDtoSourceGenerator",
                "Source generator en C# (Roslyn) que emite DTOs en tiempo de compilación sin sobrecosto de reflexión.",
            ),
            (
                "envsync",
                "C#, Seguridad Cloud · v0.1.0",
                "https://github.com/stescobedo92/envsync",
                "CLI multiplataforma que sincroniza secretos desde Azure Key Vault y AWS Secrets Manager a entornos locales.",
            ),
            (
                "VelaMiniCompiler",
                "C#, Compiladores · v0.7.0",
                "https://github.com/stescobedo92/VelaMiniCompiler",
                "Lenguaje y compilador Vela orientado a nativo con soporte para GUI, REST, GraphQL y gRPC (128+ commits).",
            ),
            (
                "SqlStudio",
                "Rust, SQL Server · v1.0.0",
                "https://github.com/stescobedo92/SqlStudio",
                "Editor nativo de escritorio en Rust para consultas en Microsoft SQL Server y Azure SQL (105+ commits).",
            ),
        ]
        if is_es
        else [
            (
                ".NET Version Manager",
                "Rust, .NET, CLI · v0.4.0",
                "https://github.com/stescobedo92/dotnet-version-manager",
                "Cross-platform CLI simplifying discovery and atomic switching of multiple .NET SDK versions (27+ stars).",
            ),
            (
                "jwmv",
                "C#, .NET, CLI · v2.0.0",
                "https://github.com/stescobedo92/jwmv",
                "Fast, lightweight CLI tool to install, manage, and switch between multiple JVM versions (11+ stars).",
            ),
            (
                "apppass",
                "Rust, Security, CLI · v2.1.0",
                "https://github.com/stescobedo92/apppass",
                "Local-first CLI utility for generating, managing, and securing high-entropy passwords (GPL-3.0).",
            ),
            (
                "swagger-cpp",
                "C++23, OpenAPI · v0.4.0",
                "https://github.com/stescobedo92/swagger-cpp",
                "Modern C++23 library for reading, writing, and validating OpenAPI and Swagger specifications (6+ stars).",
            ),
            (
                "vscode-wpf-xml-preview",
                "JavaScript, VS Code · v1.1.0",
                "https://github.com/stescobedo92/vscode-wpf-xml-preview",
                "VS Code extension delivering real-time XML preview with WPF-style visual rendering (6+ stars).",
            ),
            (
                "Keep Assets Protected Securely (kaps)",
                "Rust, Cryptography · v0.2.0",
                "https://github.com/stescobedo92/kaps",
                "Local security CLI combining authenticated encryption (AEAD) workflows with simple ergonomics (GPL-3.0).",
            ),
            (
                "GenericDtoSourceGenerator",
                "C#, Roslyn · v1.1.0",
                "https://github.com/stescobedo92/GenericDtoSourceGenerator",
                "C# Roslyn source generator emitting compile-time Data Transfer Objects with zero reflection overhead.",
            ),
            (
                "envsync",
                "C#, Cloud Security · v0.1.0",
                "https://github.com/stescobedo92/envsync",
                "Cross-platform CLI syncing secrets from Azure Key Vault and AWS Secrets Manager into local workflows.",
            ),
            (
                "VelaMiniCompiler",
                "C#, Compilers · v0.7.0",
                "https://github.com/stescobedo92/VelaMiniCompiler",
                "Native-first Vela language and compiler toolchain targeting GUI, REST, GraphQL, and gRPC (128+ commits).",
            ),
            (
                "SqlStudio",
                "Rust, SQL Server · v1.0.0",
                "https://github.com/stescobedo92/SqlStudio",
                "Native desktop SQL query editor built in Rust for Microsoft SQL Server and Azure SQL (105+ commits).",
            ),
        ]
    )

    def _proj_paragraph(item: tuple[str, str, str, str]) -> Paragraph:
        name, meta, url, desc = item
        return Paragraph(
            f'{BULLET}<a href="{url}" color="#0f172a"><b>{name}</b></a> '
            f'<font color="#059669" size="7.6">({meta})</font><br/>{desc}',
            book_proj_style,
        )

    left_col = [_proj_paragraph(item) for item in projects_data[:5]]
    right_col = [_proj_paragraph(item) for item in projects_data[5:10]]
    book_table = Table(
        [[left_col, right_col]],
        colWidths=[USABLE_WIDTH / 2.0, USABLE_WIDTH / 2.0],
    )
    book_table.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (0, -1), 0),
                ("RIGHTPADDING", (0, 0), (0, -1), 11),
                ("LEFTPADDING", (1, 0), (1, -1), 11),
                ("RIGHTPADDING", (1, 0), (1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 2),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
                ("LINEAFTER", (0, 0), (0, -1), 0.5, SOFT_RULE),
            ]
        )
    )

    projects_block = [
        Spacer(1, 6),
        make_section_header(
            "folder",
            "PROYECTOS OPEN-SOURCE DESTACADOS (github.com/stescobedo92 · 159 repos)"
            if is_es
            else "SELECTED OPEN-SOURCE PROJECTS (github.com/stescobedo92 · 159 repos)",
            section_title_style,
        ),
        HRFlowable(width="100%", thickness=0.6, color=BORDER, spaceBefore=3, spaceAfter=6),
        book_table,
    ]
    story.append(KeepTogether(projects_block))

    # Certifications & Languages
    cert_block = [
        Spacer(1, 7),
        make_section_header(
            "award",
            "FORMACION CONTINUA E IDIOMAS"
            if is_es
            else "CONTINUOUS ENGINEERING &amp; LANGUAGES",
            section_title_style,
        ),
        HRFlowable(width="100%", thickness=0.6, color=BORDER, spaceBefore=3, spaceAfter=5),
    ]
    if is_es:
        cert_block.append(
            Paragraph(
                f"{BULLET}<b>Arquitectura Full Stack y Cloud</b> — Práctica de Ingeniería de Software (Udemy, 2018 - Actual): Sistemas backend, flujos cloud, seguridad y tooling para desarrolladores.",
                bullet_style,
            )
        )
        cert_block.append(
            Paragraph(
                f"{BULLET}<b>Idiomas:</b> Español (Nativo)  |  Inglés (Profesional / Técnico)",
                bullet_style,
            )
        )
    else:
        cert_block.append(
            Paragraph(
                f"{BULLET}<b>Full Stack and Cloud Architecture</b> — Software Engineering Practice (Udemy, 2018 - Present): Backend systems, cloud workflows, security, and developer tooling.",
                bullet_style,
            )
        )
        cert_block.append(
            Paragraph(
                f"{BULLET}<b>Languages:</b> Spanish (Native)  |  English (Professional Working Proficiency)",
                bullet_style,
            )
        )
    story.append(KeepTogether(cert_block))

    doc.build(story)


def load_font(candidates: list[str], size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for path in candidates:
        p = Path(path)
        if p.exists():
            try:
                return ImageFont.truetype(str(p), size=size)
            except OSError:
                continue
    return ImageFont.load_default()


def build_og_card(output_path: Path) -> None:
    width, height = 1200, 630
    img = Image.new("RGB", (width, height), (13, 22, 42))
    draw = ImageDraw.Draw(img)

    grid_color = (26, 39, 70)
    for x in range(0, width, 48):
        draw.line([(x, 0), (x, height)], fill=grid_color, width=1)
    for y in range(0, height, 48):
        draw.line([(0, y), (width, y)], fill=grid_color, width=1)

    draw.rectangle([(0, 0), (width, 6)], fill=(52, 211, 153))
    draw.rounded_rectangle(
        [(48, 46), (width - 48, height - 46)],
        radius=20,
        fill=(22, 30, 52),
        outline=(52, 211, 153),
        width=2,
    )

    bold_fonts = [
        r"C:\Windows\Fonts\segoeuib.ttf",
        r"C:\Windows\Fonts\arialbd.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    ]
    regular_fonts = [
        r"C:\Windows\Fonts\segoeui.ttf",
        r"C:\Windows\Fonts\arial.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    mono_fonts = [
        r"C:\Windows\Fonts\consolab.ttf",
        r"C:\Windows\Fonts\consola.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
    ]

    f_badge = load_font(bold_fonts, 30)
    f_eyebrow = load_font(mono_fonts, 20)
    f_name = load_font(bold_fonts, 60)
    f_role = load_font(regular_fonts, 30)
    f_pill = load_font(mono_fonts, 20)
    f_foot = load_font(mono_fonts, 20)

    draw.rounded_rectangle([(92, 90), (156, 154)], radius=14, fill=(52, 211, 153))
    draw.text((110, 102), "S.", fill=(13, 22, 42), font=f_badge)

    draw.text((178, 98), "stescobedo.com", fill=(248, 250, 252), font=f_badge)
    draw.text(
        (178, 134),
        "SOFTWARE ENGINEERING  ·  CUERNAVACA / MEXICO",
        fill=(110, 231, 183),
        font=f_eyebrow,
    )

    draw.text((92, 205), "const developer = {", fill=(110, 231, 183), font=f_eyebrow)
    draw.text((92, 244), "Sergio Triana Escobedo.", fill=(248, 250, 252), font=f_name)
    draw.text(
        (92, 328),
        "Full Stack & Backend Software Engineer  ·  8+ Years Building Reliable Systems",
        fill=(203, 213, 225),
        font=f_role,
    )

    skills = [".NET", "Rust", "Node.js", "Python", "C/C++", "TypeScript", "AWS", "Docker"]
    px = 92
    py = 406
    for skill in skills:
        bbox = draw.textbbox((0, 0), skill, font=f_pill)
        tw = bbox[2] - bbox[0]
        pw = tw + 34
        draw.rounded_rectangle(
            [(px, py), (px + pw, py + 42)],
            radius=999,
            fill=(15, 34, 58),
            outline=(52, 211, 153),
            width=1,
        )
        draw.text((px + 17, py + 10), skill, fill=(187, 247, 208), font=f_pill)
        px += pw + 14

    draw.line([(92, 496), (width - 92, 496)], fill=(48, 62, 98), width=1)
    draw.text(
        (92, 518),
        "github.com/stescobedo92   ·   159+ repositories   ·   Available for hire",
        fill=(148, 163, 184),
        font=f_foot,
    )

    img.save(str(output_path), format="PNG", optimize=True)


def main() -> None:
    build_resume_pdf(PUBLIC / "Sergio_Triana_Escobedo_CV.pdf", "en")
    build_resume_pdf(PUBLIC / "Sergio_Triana_Escobedo_CV_ES.pdf", "es")
    build_og_card(PUBLIC / "og-card.png")
    print("Generated CV PDFs (EN/ES) with vector icons + 2-column 10-project layout and og-card.png.")


if __name__ == "__main__":
    main()
