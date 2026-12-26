use serde::Deserialize;
use std::{fs, path::PathBuf};

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Card {
    pub title: String,
    pub domain: String,
    pub one_breath: String,
    pub levels: Levels,
    pub analogies: Vec<Analogy>,
    pub key_takeaway: String,
    pub why_it_matters: String,
}

#[derive(Debug, Deserialize)]
pub struct Levels { pub kid: String, pub teen: String, pub adult: String }

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Analogy { pub title: String, pub story: String, pub everyday_object: String }

fn code(char: char) -> u8 {
    let c = char as u32;
    if (0x20..=0x7e).contains(&c) || (0xa0..=0xff).contains(&c) { return c as u8; }
    match c {
        0x20ac => 0x80, 0x201a => 0x82, 0x0192 => 0x83, 0x201e => 0x84,
        0x2026 => 0x85, 0x2020 => 0x86, 0x2021 => 0x87, 0x02c6 => 0x88,
        0x2030 => 0x89, 0x0160 => 0x8a, 0x2039 => 0x8b, 0x0152 => 0x8c,
        0x017d => 0x8e, 0x2018 => 0x91, 0x2019 => 0x92, 0x201c => 0x93,
        0x201d => 0x94, 0x2022 => 0x95, 0x2013 => 0x96, 0x2014 => 0x97,
        0x02dc => 0x98, 0x2122 => 0x99, 0x0161 => 0x9a, 0x203a => 0x9b,
        0x0153 => 0x9c, 0x017e => 0x9e, 0x0178 => 0x9f, _ => b'?',
    }
}

fn hex_text(text: &str) -> String {
    let mut out = String::with_capacity(text.len() * 2 + 2);
    out.push('<');
    for ch in text.chars() { out.push_str(&format!("{:02X}", code(if ch.is_control() { ' ' } else { ch }))); }
    out.push('>');
    out
}

fn wrap(text: &str, max_chars: usize) -> Vec<String> {
    let mut lines = Vec::new();
    let mut line = String::new();
    for word in text.split_whitespace() {
        if !line.is_empty() && line.chars().count() + word.chars().count() + 1 > max_chars {
            lines.push(std::mem::take(&mut line));
        }
        if !line.is_empty() { line.push(' '); }
        line.push_str(word);
    }
    if !line.is_empty() { lines.push(line); }
    lines
}

fn clean(text: &str) -> String { text.chars().map(|c| if c.is_control() { ' ' } else { c }).collect::<String>().split_whitespace().collect::<Vec<_>>().join(" ") }

fn content(card: &Card, level: &str, analogy_index: usize) -> Result<String, String> {
    let explanation = match level { "kid" => &card.levels.kid, "teen" => &card.levels.teen, "adult" => &card.levels.adult, _ => return Err("Unknown explanation level".into()) };
    let analogy = card.analogies.get(analogy_index).or_else(|| card.analogies.first());
    let blocks: Vec<(String, String, usize, usize)> = vec![
        ("IN ONE BREATH".into(), card.one_breath.clone(), 15, 20),
        (format!("{} EXPLANATION", level.to_uppercase()), explanation.clone(), 11, 15),
        (format!("ANALOGY · {}", analogy.map(|a| a.title.as_str()).unwrap_or("A useful comparison")), analogy.map(|a| format!("{} {}", a.story, a.everyday_object)).unwrap_or_default(), 10, 14),
        ("KEY TAKEAWAY".into(), card.key_takeaway.clone(), 11, 15),
        ("WHY IT MATTERS".into(), card.why_it_matters.clone(), 10, 14),
    ];
    let mut out = String::new();
    let title_size = if card.title.chars().count() > 38 { 23 } else { 29 };
    out.push_str(&format!("0.08 0.16 0.25 rg BT /F2 {} Tf 48 665 Td {} Tj ET\n", title_size, hex_text(&clean(&card.title))));
    let badge_width = (card.domain.chars().count() * 6 + 18).max(58);
    out.push_str(&format!("0.88 0.94 0.94 rg 48 624 {} 18 re f\n", badge_width));
    out.push_str(&format!("0.09 0.39 0.47 rg BT /F2 9 Tf 56 630 Td {} Tj ET\n", hex_text(&clean(&card.domain.to_uppercase()))));
    let mut y: i32 = 603;
    for (label, text, size, leading) in blocks {
        out.push_str(&format!("0.09 0.39 0.47 rg BT /F2 8 Tf 48 {} Td {} Tj ET\n", y, hex_text(&clean(&label))));
        y -= 15;
        let max_chars = if size >= 14 { 69 } else { 100 };
        let available_lines = (((y - 78 - 20).max(0)) as usize / leading).max(1);
        for line in wrap(&clean(&text), max_chars).into_iter().take(available_lines) {
            out.push_str(&format!("0.18 0.22 0.27 rg BT /F1 {} Tf 48 {} Td {} Tj ET\n", size, y, hex_text(&line)));
            y -= leading as i32;
        }
        y -= 12;
    }
    out.push_str("0.78 0.83 0.85 RG 0.7 w 48 57 m 564 57 l S\n");
    out.push_str(&format!("0.38 0.43 0.47 rg BT /F1 8 Tf 48 40 Td {} Tj ET\n", hex_text("Concept Translator · Works offline · Built-in library explanation")));
    Ok(out)
}

pub fn generate(card: &Card, level: &str, analogy_index: usize) -> Result<Vec<u8>, String> {
    let stream = content(card, level, analogy_index)?;
    let objects = vec![
        "<< /Type /Catalog /Pages 2 0 R >>".to_string(),
        "<< /Type /Pages /Kids [3 0 R] /Count 1 >>".to_string(),
        "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>".to_string(),
        "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>".to_string(),
        "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>".to_string(),
        format!("<< /Length {} >>\nstream\n{}endstream", stream.as_bytes().len(), stream),
    ];
    let mut pdf = b"%PDF-1.4\n%\xE2\xE3\xCF\xD3\n".to_vec();
    let mut offsets = vec![0usize];
    for (idx, object) in objects.iter().enumerate() {
        offsets.push(pdf.len());
        pdf.extend_from_slice(format!("{} 0 obj\n{}\nendobj\n", idx + 1, object).as_bytes());
    }
    let xref = pdf.len();
    pdf.extend_from_slice(format!("xref\n0 {}\n0000000000 65535 f \n", objects.len() + 1).as_bytes());
    for offset in offsets.iter().skip(1) { pdf.extend_from_slice(format!("{:010} 00000 n \n", offset).as_bytes()); }
    pdf.extend_from_slice(format!("trailer\n<< /Size {} /Root 1 0 R >>\nstartxref\n{}\n%%EOF\n", objects.len() + 1, xref).as_bytes());
    Ok(pdf)
}

fn exports_dir() -> Result<PathBuf, String> {
    let home = std::env::var_os("USERPROFILE").or_else(|| std::env::var_os("HOME")).map(PathBuf::from).ok_or("Could not find the user documents folder")?;
    let documents = home.join("Documents");
    let base = if documents.is_dir() { documents } else { home };
    let dir = base.join("Concept Translator Exports");
    fs::create_dir_all(&dir).map_err(|e| format!("Could not create export folder: {e}"))?;
    Ok(dir)
}

fn safe_filename(name: &str) -> String {
    let stem = name.strip_suffix(".pdf").unwrap_or(name);
    let cleaned: String = stem.chars().filter(|c| c.is_ascii_alphanumeric() || *c == '-' || *c == '_').take(80).collect();
    format!("{}.pdf", if cleaned.is_empty() { "concept-card" } else { &cleaned })
}

#[tauri::command]
pub fn export_card_pdf(card: Card, level: String, analogy_index: Option<usize>) -> Result<Vec<u8>, String> {
    generate(&card, &level, analogy_index.unwrap_or(0))
}

#[tauri::command]
pub fn save_card_pdf(card: Card, level: String, analogy_index: Option<usize>, filename: String) -> Result<String, String> {
    let bytes = generate(&card, &level, analogy_index.unwrap_or(0))?;
    let path = exports_dir()?.join(safe_filename(&filename));
    fs::write(&path, bytes).map_err(|e| format!("Could not save PDF: {e}"))?;
    Ok(path.to_string_lossy().into_owned())
}
