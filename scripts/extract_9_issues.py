import json
import os
import re
import sys
import docx

sys.stdout.reconfigure(encoding='utf-8')

SRC_DOCX = r'C:\Users\DELL\Downloads\01_TaiLieu_VanBan\01_DaiHoc_MonHoc\TTHCM\TTHCM 9 Vấn đề.docx'
OUT_JS = r'C:\Users\DELL\.gemini\antigravity\scratch\tthcm-quiz-web\data\nine_issues.js'

ISSUE_NUM_MAP = {
    'MỘT': (1, 'Chương I'),
    'HAI': (2, 'Chương III'),
    'BA': (3, 'Chương III'),
    'BỐN': (4, 'Chương IV'),
    'NĂM': (5, 'Chương IV'),
    'SÁU': (6, 'Chương V'),
    'BẢY': (7, 'Chương V'),
    'TÁM': (8, 'Chương VI'),
    'CHÍN': (9, 'Chương VI'),
}

def strip_prefix(text, prefixes):
    for p in prefixes:
        m = re.match(p, text, re.I)
        if m:
            return text[m.end():].strip()
    return text.strip()

def extract():
    doc = docx.Document(SRC_DOCX)
    paras = [p.text.strip() for p in doc.paragraphs if p.text.strip()]

    issues = []
    cur = None
    section = None  # 'prompt' | 'intro' | 'body' | 'practice' | 'conclusion' | 'keywords'
    cur_arg = None

    for p in paras:
        # Stop at closing narrator remarks
        if p.startswith('Như vậy là chúng ta đã hoàn thành') or p.startswith('Như vậy là tôi và bạn đã hoàn thành') or p.startswith('Chào bạn.') or p.startswith('Trong phần này,') or p.startswith('Bạn hãy') or p.startswith('Chúc bạn') or p.startswith('PHẦN HAI.'):
            continue

        # Detect VẤN ĐỀ header
        m_issue = re.match(r'^VẤN ĐỀ\s+(MỘT|HAI|BA|BỐN|NĂM|SÁU|BẢY|TÁM|CHÍN)\s*:\s*(.*)$', p)
        if m_issue:
            num, ch = ISSUE_NUM_MAP[m_issue.group(1)]
            cur = {
                'issue': num,
                'chapter': ch,
                'title': m_issue.group(2).strip(),
                'prompt': '',
                'intro': '',
                'arguments': [],
                'practice': [],
                'conclusion': '',
                'keywords': '',
            }
            issues.append(cur)
            section = None
            cur_arg = None
            continue

        if cur is None:
            continue

        # Skip short narrator transitions like "Chúng ta bắt đầu ngay..."
        if re.match(r'^(Chúng ta (bước sang|bắt đầu ngay)|Bây giờ chúng ta (sang|chuyển sang|bước sang))\b', p):
            continue

        # Detect sections inside an issue
        if re.match(r'^Đầu tiên là (dạng )?câu hỏi thường gặp\.?\s*', p):
            section = 'prompt'
            cur['prompt'] = strip_prefix(p, [r'^Đầu tiên là (?:dạng )?câu hỏi thường gặp\.\s*(?:Đề thi có thể hỏi\.\s*)?'])
            continue
        if re.match(r'^Tiếp theo là phần mở bài\.', p):
            section = 'intro'
            cur['intro'] = strip_prefix(p, [r'^Tiếp theo là phần mở bài\.\s*(?:Bạn cần viết ngắn gọn, đi thẳng vào vị trí của môn học\.\s*)?'])
            continue
        if re.match(r'^(Bây giờ là phần thân bài|Phần thân bài gồm)', p):
            section = 'body'
            cur_arg = None
            continue
        if re.match(r'^Chuyển sang phần liên hệ thực tiễn', p):
            section = 'practice'
            txt = strip_prefix(p, [r'^Chuyển sang phần liên hệ thực tiễn(?: và (?:bản thân )?sinh viên)?\.\s*'])
            if txt:
                cur['practice'].append(txt)
            continue
        if re.match(r'^Phần kết luận\.', p):
            section = 'conclusion'
            cur['conclusion'] = strip_prefix(p, [r'^Phần kết luận\.\s*'])
            continue
        if re.match(r'^Chốt lại từ khóa cần nhớ', p):
            section = 'keywords'
            cur['keywords'] = strip_prefix(p, [r'^Chốt lại từ khóa cần nhớ của Vấn đề [^\.]+\.\s*(?:Bạn nhẩm lại theo tôi[^\.]+?\.\s*)?'])
            continue

        # Append content according to active section
        if section == 'body':
            # Detect a new Luận điểm / Nội dung / Điều kiện / Chuẩn mực / Phương pháp heading
            is_arg_head = bool(re.match(
                r'^(Luận điểm (thứ |một|hai|ba|bốn|tư)|Nội dung (thứ |một|hai)|Điều kiện (một|hai|ba|bốn)|Chuẩn mực (một|hai|ba|bốn)|Phương pháp (một|hai|ba|bốn))\b',
                p
            ))
            if is_arg_head:
                # Split first sentence as heading if followed by body text
                m_split = re.match(r'^([^\.]+?\.[^\.]{0,120}?)\.\s+(.*)$', p)
                if m_split and len(m_split.group(1)) <= 140:
                    cur_arg = {'heading': m_split.group(1).strip(), 'paragraphs': [m_split.group(2).strip()]}
                else:
                    cur_arg = {'heading': p, 'paragraphs': []}
                cur['arguments'].append(cur_arg)
            else:
                if cur_arg is None:
                    cur_arg = {'heading': 'Nội dung trọng tâm', 'paragraphs': [p]}
                    cur['arguments'].append(cur_arg)
                else:
                    cur_arg['paragraphs'].append(p)
        elif section == 'practice':
            cur['practice'].append(p)
        elif section == 'intro':
            cur['intro'] = (cur['intro'] + ' ' + p).strip()
        elif section == 'conclusion':
            cur['conclusion'] = (cur['conclusion'] + ' ' + p).strip()

    assert len(issues) == 9, f'Expected 9 issues, got {len(issues)}'
    for it in issues:
        print(f"  VĐ {it['issue']} ({it['chapter']}): {len(it['arguments'])} luận điểm/mục, {len(it['practice'])} đoạn liên hệ")

    os.makedirs(os.path.dirname(OUT_JS), exist_ok=True)
    with open(OUT_JS, 'w', encoding='utf-8') as f:
        f.write('// Auto-extracted verbatim from "TTHCM 9 Vấn đề.docx"\n')
        f.write('window.TTHCM_NINE_ISSUES = ')
        json.dump(issues, f, ensure_ascii=False, separators=(',', ':'))
        f.write(';\n')

    print(f'Saved: {OUT_JS} ({os.path.getsize(OUT_JS)} bytes)')

if __name__ == '__main__':
    extract()
