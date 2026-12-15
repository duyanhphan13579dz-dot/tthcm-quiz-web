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
    'trực', 'tiếp', 'vai', 'trò', 'yếu', 'tố', 'đóng', 'làm', 'gồm', 'bao', 'phương',
    'ngày', 'tháng', 'năm', 'thời', 'gian', 'giai', 'đoạn', 'thứ', 'lần', 'đầu', 'tiên',
}

CORE_SUBJECTS = [
    'chủ nghĩa mác lênin', 'mác lênin', 'dân chủ', 'văn hóa', 'văn hoá', 'đạo đức',
    'đoàn kết quốc tế', 'đại đoàn kết', 'mặt trận', 'nhà nước', 'đảng cộng sản',
    'cách mạng giải phóng dân tộc', 'chủ nghĩa xã hội', 'con người', 'tự phê bình',
    'cần kiệm liêm chính', 'tập thể lãnh đạo', 'tập trung dân chủ', 'di chúc',
    'đường cách mệnh', 'bản án chế độ thực dân pháp', 'tuyên ngôn độc lập',
]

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
    (r'\bch ia\b', 'chia'), (r'\bQu ần\b', 'Quần'), (r'\bx uất\b', 'xuất'),
    (r'\bcộn g\b', 'cộng'), (r'\bMin h\b', 'Minh'), (r'\bđó là\b', 'đó là'),
]

def fix_pdf_spacing(s):
    s = re.sub(r'\s+', ' ', s).strip()
    for pat, rep in KERNING_FIXES:
        s = re.sub(pat, rep, s)
    s = re.sub(r'\s+([,\.\;\:\?\!\)”"\'])', r'\1', s)
    s = re.sub(r'([\(“])\s+', r'\1', s)
    s = re.sub(r'([”"])\s*\d{1,2}\.', r'\1.', s)
    return s

def normalize(s):
    s = s.lower()
    s = s.replace('hoá', 'hóa').replace('hoà', 'hòa').replace('toà', 'tòa')
    s = re.sub(r'[^\w\s]', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()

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
        # Filter footnotes aggressively
        if re.match(r'^\d{1,2}\s+(Hồ Chí Minh|Đảng Cộng sản|V\.I\.|C\. Mác|F\. Ăngghen|Xem:|Đại tướng|Ban Chấp hành|Văn kiện|Sđd|Tlđd)', ls):
            continue
        if any(k in ls for k in ['Nxb ', 'Nxb.', 'Nhà xuất bản', '(Chủ biên)', 'Toàn tập, t.', 'Sđd, tr.']):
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
            # Reject any passage that still looks like a footnote/bibliography
            if '(Chủ biên)' in chunk or 'Nxb' in chunk or 'Toàn tập' in chunk:
                continue
            toks = tokenize(chunk)
            if len(toks) < 5:
                continue
            cnorm = normalize(chunk)
            passages.append({
                'page': page_num,
                'chapter': cur_chapter,
                'text': chunk,
                'norm': cnorm,
                'tf': Counter(toks),
                'utoks': set(w for w in cnorm.split() if len(w) >= 2 and w not in STOPWORDS),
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

def match_question_strict(q, passages, idf, avgdl):
    q_text = q['q']
    ans_idx = q['ans']
    ans_text = q['opts'][ans_idx]
    q_norm = normalize(q_text)
    ans_norm = normalize(ans_text)

    is_composite = False
    if re.match(r'^(ca a b c|ca ba|tat ca|ca 3|ca ba phuong an)\b', ans_norm):
        is_composite = True
        extra_ans_texts = [q['opts'][i] for i in range(len(q['opts'])) if i != ans_idx]
        ans_norm_exact = ''
    elif re.match(r'^(ca a va b|ca hai|ca 2)\b', ans_norm):
        is_composite = True
        extra_ans_texts = [q['opts'][0], q['opts'][1]]
        ans_norm_exact = ''
    else:
        extra_ans_texts = [ans_text]
        ans_norm_exact = ans_norm

    q_toks = tokenize(q_text)
    q_utoks = set(w for w in q_norm.split() if len(w) >= 2 and w not in STOPWORDS)
    a_toks = []
    a_utoks = set()
    for t in extra_ans_texts:
        a_toks.extend(tokenize(t))
        a_utoks.update(w for w in normalize(t).split() if len(w) >= 2 and w not in STOPWORDS)

    query_weights = Counter()
    for t in q_toks:
        query_weights[t] += 1.0
    for t in a_toks:
        query_weights[t] += 1.6 if not is_composite else 0.9

    quotes = extract_quotes(q_text)
    for t in extra_ans_texts:
        quotes.extend(extract_quotes(t))

    ans_years = set(re.findall(r'\b(1[89]\d\d|20[012]\d)\b', ans_text))
    all_years = set(re.findall(r'\b(1[89]\d\d|20[012]\d)\b', q_text + ' ' + ' '.join(extra_ans_texts)))

    # Identify core subjects explicitly mentioned in question
    q_subjects = [subj for subj in CORE_SUBJECTS if normalize(subj) in q_norm]

    ch_hint = None
    sec = (q.get('section') or '').upper()
    m_ch = re.search(r'CHƯƠNG\s+([IVX1-6]+)', sec)
    if m_ch:
        roman_map = {'1': 'I', '2': 'II', '3': 'III', '4': 'IV', '5': 'V', '6': 'VI'}
        ch_hint = roman_map.get(m_ch.group(1), m_ch.group(1))

    best_score = -1.0
    best_p = None
    best_has_quote = False
    k1, b = 1.5, 0.75

    for p in passages:
        # Strict gate: if the answer itself specifies a year (e.g. "Ngày 10/5/1965", "1923-1924", "Đại hội XI (2011)"),
        # require the passage to contain at least one of those years (unless composite)!
        if not is_composite and ans_years and not (ans_years & p['years']):
            continue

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

        has_quote = False
        for qt in quotes:
            if len(qt) >= 18 and qt in p['norm']:
                score += 55.0
                has_quote = True
            elif len(qt) >= 18 and qt[:24] in p['norm']:
                score += 28.0
                has_quote = True

        if len(ans_norm_exact) >= 10 and ans_norm_exact in p['norm']:
            score += 24.0

        if all_years and (all_years & p['years']):
            score += 8.0 * len(all_years & p['years'])

        # Core subject alignment bonus/penalty
        if q_subjects:
            subj_hits = sum(1 for s in q_subjects if normalize(s) in p['norm'])
            if subj_hits > 0:
                score += 12.0 * subj_hits
            elif not has_quote:
                score *= 0.45

        if ch_hint and f'CHƯƠNG {ch_hint}' in p['chapter'].upper():
            score += 3.0

        if score > best_score:
            best_score = score
            best_p = p
            best_has_quote = has_quote

    if not best_p:
        return None, 0.0

    # FINAL ANTI-HALLUCINATION VERIFICATION GATE:
    # Reject weak or off-topic matches rather than showing misleading text!
    q_overlap = len(q_utoks & best_p['utoks'])
    a_overlap = len(a_utoks & best_p['utoks'])
    qa_union = q_utoks | a_utoks
    qa_cov = len(qa_union & best_p['utoks']) / max(1, len(qa_union))

    # Must have either an exact quote match OR solid score + both Q & A token support
    if not best_has_quote:
        if best_score < 26.0:
            return None, round(best_score, 2)
        if qa_cov < 0.25:
            return None, round(best_score, 2)
        if not is_composite and len(a_utoks) >= 2 and a_overlap == 0:
            return None, round(best_score, 2)
        if len(q_utoks) >= 2 and q_overlap == 0:
            return None, round(best_score, 2)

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

    print('2. Indexing Giáo trình Tư tưởng HCM.pdf (strict clean mode)...')
    passages, idf, avgdl = parse_textbook(TEXTBOOK_PDF)
    print(f'   Indexed {len(passages)} clean textbook passages.')

    print(f'3. Strict textbook matching for {len(questions)} questions...')
    matched = 0
    unmatched_ids = []
    for q in questions:
        p, sc = match_question_strict(q, passages, idf, avgdl)
        if p:
            q['exp'] = p['text']
            q['ref'] = f'Giáo trình TTHCM (2019) – {p["chapter"]}, trang {p["page"]}'
            matched += 1
        else:
            q['exp'] = ''
            q['ref'] = ''
            unmatched_ids.append(q['id'])

    print(f'   Strictly verified textbook explanations: {matched}/{len(questions)} (honestly left blank when not in 2019 textbook: {len(unmatched_ids)})')

    # Spot-check previously problematic questions!
    for qid in [35, 153, 324, 397, 446, 449, 453, 563, 564, 595]:
        q = questions[qid - 1]
        print(f'   [Câu {qid}] REF={q["ref"] or "(Không có trích dẫn trực tiếp)"} | EXP={q["exp"][:120]}')

    os.makedirs(os.path.dirname(OUT_JS), exist_ok=True)
    with open(OUT_JS, 'w', encoding='utf-8') as f:
        f.write('// Auto-generated from TRẮC NGHIỆM TỔNG HỢP TTHCM - ĐÁP ÁN.docx + Giáo trình Tư tưởng HCM.pdf (strict verified)\n')
        f.write('window.TTHCM_QUESTIONS = ')
        json.dump(questions, f, ensure_ascii=False, separators=(',', ':'))
        f.write(';\n')

    print(f'4. Saved {OUT_JS} ({os.path.getsize(OUT_JS)} bytes)')

if __name__ == '__main__':
    extract()
