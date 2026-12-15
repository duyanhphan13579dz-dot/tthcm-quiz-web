import json
import os
import re
import sys
import docx
from docx.enum.text import WD_COLOR_INDEX

sys.stdout.reconfigure(encoding='utf-8')

ANS_DOCX = r'C:\Users\DELL\Downloads\01_TaiLieu_VanBan\01_DaiHoc_MonHoc\TTHCM\TRẮC NGHIỆM TỔNG HỢP TTHCM - ĐÁP ÁN.docx'
OUT_JS = r'C:\Users\DELL\.gemini\antigravity\scratch\tthcm-quiz-web\data\questions.js'

def extract():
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

    os.makedirs(os.path.dirname(OUT_JS), exist_ok=True)
    with open(OUT_JS, 'w', encoding='utf-8') as f:
        f.write('// Auto-generated from TRẮC NGHIỆM TỔNG HỢP TTHCM - ĐÁP ÁN.docx\n')
        f.write('window.TTHCM_QUESTIONS = ')
        json.dump(questions, f, ensure_ascii=False, separators=(',', ':'))
        f.write(';\n')

    print(f'Extracted {len(questions)} questions -> {OUT_JS} ({os.path.getsize(OUT_JS)} bytes)')

if __name__ == '__main__':
    extract()
