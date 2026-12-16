from concurrent.futures import ThreadPoolExecutor
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time

sys.stdout.reconfigure(encoding='utf-8')

VOICE = 'vi-VN-HoaiMyNeural'
NINE_ISSUES_JS = r'C:\Users\DELL\.gemini\antigravity\scratch\tthcm-quiz-web\data\nine_issues.js'
WEB_AUDIO_DIR = r'C:\Users\DELL\.gemini\antigravity\scratch\tthcm-quiz-web\audio'
LOCAL_AUDIO_DIR = r'C:\Users\DELL\Downloads\01_TaiLieu_VanBan\01_DaiHoc_MonHoc\TTHCM\Audio_9_Van_De_TTHCM'

FRIENDLY_NAMES = {
    1: '01_Y_nghia_hoc_tap_mon_TTHCM.mp3',
    2: '02_Doc_lap_dan_toc_quyen_thieng_lieng.mp3',
    3: '03_Cach_mang_giai_phong_dan_toc.mp3',
    4: '04_Nha_nuoc_cua_dan_va_vi_dan.mp3',
    5: '05_Phong_chong_tieu_cuc_trong_Nha_nuoc.mp3',
    6: '06_Dai_doan_ket_toan_dan_toc.mp3',
    7: '07_Nguyen_tac_doan_ket_quoc_te.mp3',
    8: '08_Vai_tro_va_chuan_muc_dao_duc.mp3',
    9: '09_Noi_dung_va_phuong_phap_xay_dung_con_nguoi.mp3',
}

def build_spoken_chunks(it, max_chars=550):
    paras = [f"Vấn đề {it['issue']}. {it['title']}."]
    if it.get('prompt'):
        paras.append(f"Dạng câu hỏi thường gặp. {it['prompt']}")
    if it.get('intro'):
        paras.append(f"Phần mở bài. {it['intro']}")
    paras.append("Phần thân bài.")
    for arg in it.get('arguments', []):
        paras.append(arg['heading'])
        for p in arg.get('paragraphs', []):
            paras.append(p)
    if it.get('practice'):
        paras.append("Phần liên hệ thực tiễn và bản thân sinh viên.")
        for p in it['practice']:
            paras.append(p)
    if it.get('conclusion'):
        paras.append(f"Phần kết luận. {it['conclusion']}")
    if it.get('keywords'):
        paras.append(f"Từ khóa cần nhớ. {it['keywords']}")

    # Split any long paragraph at sentence boundaries so NO chunk exceeds max_chars
    sents = []
    for p in paras:
        if len(p) <= max_chars:
            sents.append(p)
        else:
            for s in re.split(r'(?<=[\.\!\?])\s+', p):
                if s.strip():
                    sents.append(s.strip())

    chunks = []
    buf = ''
    for p in sents:
        if len(buf) + len(p) + 1 <= max_chars:
            buf = (buf + '\n' + p).strip()
        else:
            if buf:
                chunks.append(buf)
            buf = p
    if buf:
        chunks.append(buf)
    return chunks

def synth_chunk_cli(text, tmp_dir, idx):
    txt_path = os.path.join(tmp_dir, f'c_{idx}.txt')
    mp3_path = os.path.join(tmp_dir, f'c_{idx}.mp3')
    with open(txt_path, 'w', encoding='utf-8') as f:
        f.write(text)
    for attempt in range(5):
        try:
            res = subprocess.run(
                [sys.executable, '-m', 'edge_tts', '--voice', VOICE, '--file', txt_path, '--write-media', mp3_path],
                capture_output=True, text=True, timeout=90
            )
            if res.returncode == 0 and os.path.isfile(mp3_path) and os.path.getsize(mp3_path) > 0:
                with open(mp3_path, 'rb') as f:
                    return f.read()
        except subprocess.TimeoutExpired:
            pass
        time.sleep(2.0 * (attempt + 1))
    raise RuntimeError(f'edge_tts CLI failed on chunk {idx}')

def main():
    with open(NINE_ISSUES_JS, 'r', encoding='utf-8') as f:
        raw = f.read()
    issues = json.loads(raw[raw.index('['):raw.rindex(']') + 1])

    os.makedirs(WEB_AUDIO_DIR, exist_ok=True)
    os.makedirs(LOCAL_AUDIO_DIR, exist_ok=True)

    with tempfile.TemporaryDirectory() as tmp_dir:
        for it in issues:
            num = it['issue']
            out_web = os.path.join(WEB_AUDIO_DIR, f'VD{num:02d}.mp3')
            out_local = os.path.join(LOCAL_AUDIO_DIR, FRIENDLY_NAMES[num])
            if os.path.isfile(out_web) and os.path.getsize(out_web) > 50000:
                shutil.copy2(out_web, out_local)
                print(f"[SKIP] VĐ {num} already exists ({os.path.getsize(out_web)//1024} KB)", flush=True)
                continue
            chunks = build_spoken_chunks(it)
            with ThreadPoolExecutor(max_workers=4) as pool:
                chunk_bytes = list(pool.map(
                    lambda pair: synth_chunk_cli(pair[1], tmp_dir, f'{num}_{pair[0]}'),
                    enumerate(chunks, 1)
                ))
            full_audio = b''.join(chunk_bytes)
            with open(out_web, 'wb') as f:
                f.write(full_audio)
            shutil.copy2(out_web, out_local)
            print(f"[OK] VĐ {num}: {len(chunks)} chunks -> VD{num:02d}.mp3 ({len(full_audio)//1024} KB)", flush=True)

    print("ALL 9 MP3 FILES GENERATED!", flush=True)

if __name__ == '__main__':
    main()
