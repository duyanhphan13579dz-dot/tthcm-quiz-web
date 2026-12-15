import json
import math
import os
import re
import sys
from collections import Counter
import docx
from docx.enum.text import WD_COLOR_INDEX
from pypdf import PdfReader

sys.stdout.reconfigure(encoding='utf-8')

ANS_DOCX = r'C:\Users\DELL\Downloads\01_TaiLieu_VanBan\01_DaiHoc_MonHoc\TTHCM\TRẮC NGHIỆM TỔNG HỢP TTHCM - ĐÁP ÁN.docx'
TEXTBOOK_PDF = r'C:\Users\DELL\Downloads\01_TaiLieu_VanBan\01_DaiHoc_MonHoc\TTHCM\Giáo trình Tư tưởng HCM.pdf'
OUT_JS = r'C:\Users\DELL\.gemini\antigravity\scratch\tthcm-quiz-web\data\questions.js'

STOPWORDS = {
    'là', 'và', 'của', 'các', 'những', 'trong', 'theo', 'về', 'với', 'cho', 'được', 'để',
    'có', 'không', 'một', 'như', 'từ', 'tại', 'trên', 'đến', 'vào', 'ra', 'đó', 'này',
    'sau', 'đây', 'nào', 'gì', 'ai', 'sao', 'bao', 'nhiêu', 'khi', 'mà', 'thì', 'hay',
    'hoặc', 'nhưng', 'vì', 'do', 'bởi', 'nên', 'cũng', 'đã', 'đang', 'sẽ', 'phải', 'cần',
    'rất', 'nhiều', 'nhất', 'hơn', 'bằng', 'qua', 'giữa', 'nhằm', 'cả', 'đều', 'đúng',
    'sai', 'tất', 'chọn', 'đáp', 'án', 'câu', 'hỏi', 'điền', 'chỗ', 'trống', 'người',
    'hồ', 'chí', 'minh', 'tư', 'tưởng', 'việt', 'nam', 'chủ', 'tịch', 'bác', 'tthcm',
    'quan', 'điểm', 'luận', 'khẳng', 'định', 'xác', 'nói', 'viết', 'nêu', 'chỉ', 'rõ',
    'thể', 'hiện', 'sự', 'việc', 'tính', 'mặt', 'vấn', 'đề', 'nội', 'dung', 'cơ', 'bản',
}

# Common pypdf kerning splits in Vietnamese words (safe targeted fixes)
KERNING_FIXES = [
    (r'\bt ư\b', 'tư'), (r'\bt ưởng\b', 'tưởng'), (r'\bn ước\b', 'nước'),
    (r'\bhó a\b', 'hóa'), (r'\bth ì\b', 'thì'), (r'\bđán g\b', 'đáng'),
    (r'\bthàn h\b', 'thành'), (r'\bnh ưng\b', 'nhưng'), (r'\bng ười\b', 'người'),
    (r'\bph ải\b', 'phải'), (r'\bnh ân\b', 'nhân'), (r'\bcủ a\b', 'của'),
    (r'\btr ong\b', 'trong'), (r'\bkh ông\b', 'không'), (r'\bđ ược\b', 'được'),
    (r'\bđ ảng\b', 'đảng'), (r'\bĐ ảng\b', 'Đảng'), (r'\bnh à\b', 'nhà'),
    (r'\bx ã\b', 'xã'), (r'\bh ội\b', 'hội'), (r'\bd ân\b', 'dân'),
    (r'\bch ủ\b', 'chủ'), (r'\bngh ĩa\b', 'nghĩa'), (r'\bqu ốc\b', 'quốc'),
    (r'\bđ ạo\b', 'đạo'), (r'\bđ ức\b', 'đức'), (r'\bc ách\b', 'cách'),
    (r'\bm ạng\b', 'mạng'), (r'\bgi áo\b', 'giáo'), (r'\bd ục\b', 'dục'),
    (r'\bth ực\b', 'thực'), (r'\bti ễn\b', 'tiễn'), (r'\bl ý\b', 'lý'),
    (r'\blu ận\b', 'luận'), (r'\bđo àn\b', 'đoàn'), (r'\bk ết\b', 'kết'),
]

def fix_pdf_spacing(s):
    s = re.sub(r'\s+', ' ', s).strip()
    for pat, rep in KERNING_FIXES:
        s = re.sub(pat, rep, s)
    s = re.sub(r'\s+([,\.\;\:\?\!\)”"\'])', r'\1', s)
    s = re.sub(r'([\(“])\s+', r'\1', s)
    # Remove inline footnote superscript digits stuck to quotes/periods like "” 4." or "”2."
    s = re.sub(r'([”"])\s*\d{1,2}\.', r'\1.', s)
    return s

def normalize(s):
    s = s.lower()
    s = re.sub(r'[^\w\s]', ' ', s)
    s = re.sub(r'\s+', ' ', s).strip()
    return s

def tokenize(s):
    toks = [w for w in normalize(s).split() if len(w) >= 2 and w not in STOPWORDS]
    bigrams = [f'{toks[i]}_{toks[i+1]}' for i in range(len(toks) - 1)]
    return toks + bigrams

def clean_pdf_page(t):
    lines = [l.rstrip() for l in t.splitlines()]
    if lines and re.match(r'^\s*\d{1,3}\s*$', lines[0]):
        lines = lines[1:]
    out = []
    in_review_or_refs = False
    for l in lines:
        ls = l.strip()
        if re.match(r'^(CÂU HỎI ÔN TẬP|TÀI LIỆU THAM KHẢO|Tài liệu tham khảo|Câu hỏi ôn tập)\b', ls):
            in_review_or_refs = True
            continue
        if in_review_or_refs:
            continue
        if re.match(r'^\d+\s+(Hồ Chí Minh|Đảng Cộng sản Việt Nam|V\.I\.|C\. Mác|F\. Ăngghen|Xem:)', ls):
            continue
        if 'Nxb ' in ls or 'Nxb.' in ls or 'Nhà xuất bản' in ls:
            continue
        out.append(l)
    return '\n'.join(out)

def parse_textbook(pdf_path):
    reader = PdfReader(pdf_path)
    cur_chapter = 'Chương I'
    passages = []

    for p_idx, page in enumerate(reader.pages):
        page_num = p_idx + 1
        if page_num <= 2:
            continue
        raw_full = page.extract_text() or ''
        if 'MỤC LỤC' in raw_full.upper() or raw_full.count('.....') > 4:
            continue

        m_ch = re.search(r'(?im)^\s*CHƯƠNG\s+([IVX1-6]+)\b', raw_full)
        if m_ch and page_num >= 4:
            cur_chapter = f'Chương {m_ch.group(1).upper()}'

        raw = clean_pdf_page(raw_full)
        if not raw.strip():
            continue

        flat = fix_pdf_spacing(raw)
        sents = re.split(r'(?<=[\.\!\?])\s+(?=[A-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠƯẠ-Ỹ“"\(])', flat)
        sents = [s.strip() for s in sents if len(s.strip()) >= 25]

        for i in range(len(sents)):
            chunk = sents[i]
            if len(chunk) < 220 and i + 1 < len(sents):
                if len(chunk) + len(sents[i + 1]) <= 460:
                    chunk = chunk + ' ' + sents[i + 1]
            if len(chunk) < 40:
                continue
            toks = tokenize(chunk)
            if len(toks) < 5:
                continue
            passages.append({
                'page': page_num,
                'chapter': cur_chapter,
                'text': chunk,
                'norm': normalize(chunk),
                'tf': Counter(toks),
                'len': len(toks),
                'years': set(re.findall(r'\b(1[89]\d\d|20[012]\d)\b', chunk)),
            })

    N = len(passages)
    df = Counter()
    for p in passages:
        for t in p['tf']:
            df[t] += 1
    idf = {t: math.log((N - c + 0.5) / (c + 0.5) + 1.0) for t, c in df.items()}
    avgdl = sum(p['len'] for p in passages) / max(1, N)
    return passages, idf, avgdl

def extract_quotes(s):
    quotes = re.findall(r'[“"]([^“"]{16,})[”"]', s)
    return [normalize(q) for q in quotes]

def match_question(q, passages, idf, avgdl):
    q_text = q['q']
    ans_idx = q['ans']
    ans_text = q['opts'][ans_idx]
    ans_norm = normalize(ans_text)

    # Handle composite answers ("Cả a, b, c đều đúng", "Tất cả...", "Cả A và B")
    extra_ans_texts = []
    if re.match(r'^(ca a b c|ca ba|tat ca|ca 3|ca ba phuong an)\b', ans_norm):
        extra_ans_texts = [q['opts'][i] for i in range(len(q['opts'])) if i != ans_idx]
        ans_norm_exact = ''
    elif re.match(r'^(ca a va b|ca hai)\b', ans_norm):
        extra_ans_texts = [q['opts'][0], q['opts'][1]]
        ans_norm_exact = ''
    else:
        extra_ans_texts = [ans_text]
        ans_norm_exact = ans_norm

    q_toks = tokenize(q_text)
    a_toks = []
    for t in extra_ans_texts:
        a_toks.extend(tokenize(t))

    query_weights = Counter()
    for t in q_toks:
        query_weights[t] += 1.0
    for t in a_toks:
        query_weights[t] += 1.6 if len(extra_ans_texts) == 1 else 0.9

    quotes = extract_quotes(q_text)
    for t in extra_ans_texts:
        quotes.extend(extract_quotes(t))
    years = set(re.findall(r'\b(1[89]\d\d|20[012]\d)\b', q_text + ' ' + ' '.join(extra_ans_texts)))

    ch_hint = None
    sec = (q.get('section') or '').upper()
    m_ch = re.search(r'CHƯƠNG\s+([IVX1-6]+)', sec)
    if m_ch:
        roman_map = {'1': 'I', '2': 'II', '3': 'III', '4': 'IV', '5': 'V', '6': 'VI'}
        ch_hint = roman_map.get(m_ch.group(1), m_ch.group(1))

    best_score = -1.0
    best_p = None
    k1, b = 1.5, 0.75

    for p in passages:
        score = 0.0
        ptf = p['tf']
        dl_norm = 1 - b + b * (p['len'] / avgdl)
        for t, w in query_weights.items():
            f = ptf.get(t, 0)
            if f:
                mult = 1.5 if '_' in t else 1.0
                score += w * mult * idf.get(t, 0.0) * (f * (k1 + 1)) / (f + k1 * dl_norm)
        if score <= 0:
            continue

        for qt in quotes:
            if len(qt) >= 18 and qt in p['norm']:
                score += 50.0
            elif len(qt) >= 18 and qt[:24] in p['norm']:
                score += 24.0

        if len(ans_norm_exact) >= 12 and ans_norm_exact in p['norm']:
            score += 22.0

        if years and (years & p['years']):
            score += 8.0 * len(years & p['years'])

        if ch_hint and f'CHƯƠNG {ch_hint}' in p['chapter'].upper():
            score += 3.0

        if score > best_score:
            best_score = score
            best_p = p

    return best_p, round(best_score, 2)

def extract():
    print('1. Reading questions & answers from DOCX...')
    doc = docx.Document(ANS_DOCX)
    paras = doc.paragraphs
    questions = []
    cur_part_id = 0
    cur_part_name = ''
    cur_section = ''
    i = 0

    while i < len(paras):
        t = paras[i].text.strip()
        if not t:
            i += 1
            continue
        if t.startswith('PHẦN '):
            cur_part_id += 1
            cur_part_name = re.sub(r'\s*\(\d+\s*câu\)\s*$', '', t).strip()
            cur_section = ''
            i += 1
            continue
        mq = re.match(r'^Câu\s+(\d+)\.\s*(.*)$', t)
        if mq:
            q_num = int(mq.group(1))
            q_text = mq.group(2).strip()
            opts = []
            ans_idx = -1
            for j in range(1, 5):
                op = paras[i + j]
                ot = re.sub(r'^[A-D]\.\s*', '', op.text.strip())
                opts.append(ot)
                if any(r.font.highlight_color == WD_COLOR_INDEX.YELLOW for r in op.runs):
                    ans_idx = j - 1
            assert ans_idx in (0, 1, 2, 3), f'Missing answer on Câu {q_num}'
            questions.append({
                'id': q_num,
                'part': cur_part_id,
                'partName': cur_part_name,
                'section': cur_section,
                'q': q_text,
                'opts': opts,
                'ans': ans_idx,
            })
            i += 5
        else:
            if not t.startswith('ĐÁP ÁN TRẮC NGHIỆM') and not t.startswith('(Bản đáp án'):
                cur_section = t
            i += 1

    print(f'2. Indexing Giáo trình Tư tưởng HCM.pdf...')
    passages, idf, avgdl = parse_textbook(TEXTBOOK_PDF)
    print(f'   Indexed {len(passages)} clean textbook passages.')

    print(f'3. Matching explanations for {len(questions)} questions...')
    matched = 0
    scores = []
    for q in questions:
        p, sc = match_question(q, passages, idf, avgdl)
        scores.append(sc)
        if p and sc >= 12.0:
            q['exp'] = p['text']
            q['ref'] = f'Giáo trình TTHCM (2019) – {p["chapter"]}, trang {p["page"]}'
            matched += 1
        else:
            q['exp'] = ''
            q['ref'] = ''

    scores.sort()
    print(f'   Matched: {matched}/{len(questions)} (min={scores[0]}, p10={scores[len(scores)//10]}, median={scores[len(scores)//2]}, max={scores[-1]})')

    # Print spot checks
    for qid in [1, 280, 397, 514, 596]:
        q = questions[qid - 1]
        print(f'   [Câu {qid}] {q["ref"]} | {q["exp"][:130]}')

    os.makedirs(os.path.dirname(OUT_JS), exist_ok=True)
    with open(OUT_JS, 'w', encoding='utf-8') as f:
        f.write('// Auto-generated from TRẮC NGHIỆM TỔNG HỢP TTHCM - ĐÁP ÁN.docx + Giáo trình Tư tưởng HCM.pdf\n')
        f.write('window.TTHCM_QUESTIONS = ')
        json.dump(questions, f, ensure_ascii=False, separators=(',', ':'))
        f.write(';\n')

    print(f'4. Saved {OUT_JS} ({os.path.getsize(OUT_JS)} bytes)')

if __name__ == '__main__':
    extract()
