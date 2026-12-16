(() => {
  const QUESTIONS = window.TTHCM_QUESTIONS || [];
  const ESSAYS = window.TTHCM_ESSAYS || [];
  const NINE_ISSUES = window.TTHCM_NINE_ISSUES || [];
  const ROADMAP = window.TTHCM_ROADMAP || { examDate: '2026-12-25', days: [] };
  const LETTERS = ['A', 'B', 'C', 'D'];
  const STORAGE_KEY = 'tthcm_quiz_state_v1';

  // Persistent state: { answers, starred, learnedEssays, roadmapChecks, theme }
  const loadState = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          answers: parsed.answers || {},
          starred: parsed.starred || {},
          learnedEssays: parsed.learnedEssays || {},
          roadmapChecks: parsed.roadmapChecks || {},
          examDate: parsed.examDate || ROADMAP.examDate || '2026-12-25',
          theme: parsed.theme || 'light',
        };
      }
    } catch (_) {}
    return { answers: {}, starred: {}, learnedEssays: {}, roadmapChecks: {}, examDate: ROADMAP.examDate || '2026-12-25', theme: 'light' };
  };

  const state = loadState();
  const saveState = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const renderExpHtml = (q) => {
    if (!q.exp) {
      const note = q.ref
        ? `ℹ️ Chưa có đoạn trích trực tiếp trong giáo trình/tự luận — ${esc(q.ref)}.`
        : 'ℹ️ Câu hỏi này không có đoạn trích trực tiếp trong tài liệu môn học.';
      return `<div class="explanation-box explanation-none">
        <span class="explanation-ref">${note}</span>
      </div>`;
    }
    const isTextbook = (q.ref || '').startsWith('Giáo trình');
    const title = isTextbook ? '📖 Giải thích (Giáo trình TTHCM)' : '📖 Giải thích (Tài liệu môn học)';
    return `<div class="explanation-box">
      <div class="explanation-head">
        <strong>${title}</strong>
        <span class="explanation-ref">${esc(q.ref || '')}</span>
      </div>
      <p class="explanation-text">${esc(q.exp)}</p>
    </div>`;
  };

  const buildAudioBar = (issueNum) => {
    const numStr = String(issueNum).padStart(2, '0');
    const wrap = document.createElement('div');
    wrap.className = 'audio-bar';
    const speeds = [1, 1.25, 1.5, 1.75];
    const pillsHtml = speeds.map((s) =>
      `<button type="button" class="speed-pill${s === 1 ? ' active' : ''}" data-rate="${s}">${s}x</button>`
    ).join('');
    wrap.innerHTML = `
      <div class="audio-top-row">
        <span class="audio-bar-label">🎧 Nghe Vấn đề ${issueNum}</span>
        <div class="speed-pills" role="group" aria-label="Tốc độ đọc">${pillsHtml}</div>
      </div>
      <audio controls preload="none" src="audio/VD${numStr}.mp3"></audio>
    `;
    const audioEl = wrap.querySelector('audio');
    let curRate = 1;
    wrap.querySelectorAll('.speed-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        curRate = Number(btn.dataset.rate);
        audioEl.playbackRate = curRate;
        wrap.querySelectorAll('.speed-pill').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });
    audioEl.addEventListener('play', () => {
      document.querySelectorAll('audio').forEach((other) => {
        if (other !== audioEl && !other.paused) other.pause();
      });
      audioEl.playbackRate = curRate;
    });
    return wrap;
  };

  // Theme
  const applyTheme = () => {
    document.documentElement.setAttribute('data-theme', state.theme);
    $('btnTheme').textContent = state.theme === 'dark' ? '☀️' : '🌙';
  };
  applyTheme();

  $('btnTheme').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    saveState();
  });

  // Global stats
  const byId = new Map(QUESTIONS.map((q) => [q.id, q]));
  const renderStats = () => {
    const entries = Object.entries(state.answers);
    const done = entries.length;
    let correct = 0;
    let wrong = 0;
    for (const [idStr, chosen] of entries) {
      const q = byId.get(Number(idStr));
      if (!q) continue;
      if (chosen === q.ans) correct++;
      else wrong++;
    }
    const acc = done ? Math.round((correct / done) * 100) : 0;
    const starCount = Object.keys(state.starred).length;
    $('statDone').textContent = `${done} / ${QUESTIONS.length}`;
    $('statAcc').textContent = `${acc}%`;
    $('statWrong').textContent = String(wrong);
    $('statStar').textContent = String(starCount);
  };

  $('btnReset').addEventListener('click', () => {
    if (!confirm('Xóa toàn bộ tiến độ làm bài và danh sách câu đánh dấu?')) return;
    state.answers = {};
    state.starred = {};
    saveState();
    renderStats();
    rebuildPracticeList(false);
  });

  // Tabs
  let activeTab = 'practice';
  document.querySelectorAll('.tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab;
      document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${activeTab}`));
      if (activeTab === 'study') renderStudy();
      if (activeTab === 'essay') renderEssays();
      if (activeTab === 'knowledge') renderKnowledge();
      if (activeTab === 'roadmap') renderRoadmap();
    });
  });

  // =========================================================================
  // TAB 1: PRACTICE
  // =========================================================================
  let practiceList = [];
  let practiceIdx = 0;

  const shuffleArr = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const rebuildPracticeList = (keepCurrentId = false) => {
    const prevId = keepCurrentId && practiceList[practiceIdx] ? practiceList[practiceIdx].id : null;
    const filter = $('practiceFilter').value;
    let list = QUESTIONS.filter((q) => {
      if (filter === 'all') return true;
      if (filter.startsWith('ch-')) return q.chapter === Number(filter.split('-')[1]);
      if (filter === 'wrong') return state.answers[q.id] !== undefined && state.answers[q.id] !== q.ans;
      if (filter === 'starred') return !!state.starred[q.id];
      if (filter === 'unanswered') return state.answers[q.id] === undefined;
      return true;
    });
    if ($('chkShuffle').checked) list = shuffleArr(list);
    practiceList = list;
    practiceIdx = prevId ? Math.max(0, practiceList.findIndex((q) => q.id === prevId)) : 0;
    renderPractice();
  };

  const renderPracticeMap = () => {
    const grid = $('qMapGrid');
    $('qMapCount').textContent = `${practiceList.length} câu`;
    const frag = document.createDocumentFragment();
    practiceList.forEach((q, idx) => {
      const b = document.createElement('button');
      b.className = 'qmap-btn';
      if (idx === practiceIdx) b.classList.add('current');
      const chosen = state.answers[q.id];
      if (chosen !== undefined) b.classList.add(chosen === q.ans ? 'ok' : 'err');
      b.textContent = q.id;
      b.addEventListener('click', () => {
        practiceIdx = idx;
        renderPractice();
        closeMobileMap();
      });
      frag.appendChild(b);
    });
    grid.innerHTML = '';
    grid.appendChild(frag);
  };

  const renderPractice = () => {
    if (!practiceList.length) {
      $('practiceEmpty').classList.remove('hidden');
      $('practiceLayout').classList.add('hidden');
      return;
    }
    $('practiceEmpty').classList.add('hidden');
    $('practiceLayout').classList.remove('hidden');

    const q = practiceList[practiceIdx];
    const chosen = state.answers[q.id];
    const isAnswered = chosen !== undefined;

    $('pCounter').textContent = `Câu ${q.id} (${practiceIdx + 1}/${practiceList.length})`;
    $('pSection').textContent = q.chapterName;
    const pct = practiceList.length ? Math.round(((practiceIdx + 1) / practiceList.length) * 100) : 0;
    const fillEl = $('practiceProgressFill');
    if (fillEl) fillEl.style.width = `${pct}%`;

    const starBtn = $('btnStar');
    const isStarred = !!state.starred[q.id];
    starBtn.textContent = isStarred ? '★' : '☆';
    starBtn.classList.toggle('starred', isStarred);

    $('pQuestion').textContent = q.q;

    const optsEl = $('pOptions');
    optsEl.innerHTML = '';
    q.opts.forEach((optText, oi) => {
      const btn = document.createElement('button');
      btn.className = 'opt-btn';
      if (isAnswered) {
        if (oi === q.ans) btn.classList.add('correct');
        else if (oi === chosen) btn.classList.add('wrong');
      }
      btn.innerHTML = `<span class="opt-letter">${LETTERS[oi]}</span><span>${esc(optText)}</span>`;
      btn.addEventListener('click', () => selectPracticeAnswer(oi));
      optsEl.appendChild(btn);
    });

    const fb = $('pFeedback');
    if (isAnswered) {
      fb.classList.remove('hidden', 'ok', 'err');
      if (chosen === q.ans) {
        fb.classList.add('ok');
        fb.innerHTML = `<div>✓ Chính xác! Đáp án đúng là ${LETTERS[q.ans]}.</div>${renderExpHtml(q)}`;
      } else {
        fb.classList.add('err');
        fb.innerHTML = `<div>✗ Chưa đúng. Bạn chọn ${LETTERS[chosen]}, đáp án đúng là ${LETTERS[q.ans]}.</div>${renderExpHtml(q)}`;
      }
    } else {
      fb.classList.add('hidden');
      fb.innerHTML = '';
    }

    $('btnPrev').disabled = practiceIdx === 0;
    $('btnNext').disabled = practiceIdx === practiceList.length - 1;
    renderPracticeMap();
  };

  const selectPracticeAnswer = (oi) => {
    const q = practiceList[practiceIdx];
    if (!q) return;
    state.answers[q.id] = oi;
    saveState();
    renderStats();
    renderPractice();
    if ($('chkAutoNext').checked && oi === q.ans && practiceIdx < practiceList.length - 1) {
      setTimeout(() => {
        practiceIdx++;
        renderPractice();
      }, 450);
    }
  };

  $('btnStar').addEventListener('click', () => {
    const q = practiceList[practiceIdx];
    if (!q) return;
    if (state.starred[q.id]) delete state.starred[q.id];
    else state.starred[q.id] = true;
    saveState();
    renderStats();
    renderPractice();
  });

  $('btnPrev').addEventListener('click', () => {
    if (practiceIdx > 0) { practiceIdx--; renderPractice(); }
  });
  $('btnNext').addEventListener('click', () => {
    if (practiceIdx < practiceList.length - 1) { practiceIdx++; renderPractice(); }
  });
  $('practiceFilter').addEventListener('change', () => rebuildPracticeList(false));
  $('chkShuffle').addEventListener('change', () => rebuildPracticeList(false));
  $('btnBackAll').addEventListener('click', () => {
    $('practiceFilter').value = 'all';
    rebuildPracticeList(false);
  });
  const openMobileMap = () => {
    $('qMapPanel').classList.add('sheet-open');
    $('qMapBackdrop').classList.remove('hidden');
  };
  const closeMobileMap = () => {
    $('qMapPanel').classList.remove('sheet-open');
    $('qMapBackdrop').classList.add('hidden');
  };

  $('btnToggleMap').addEventListener('click', () => {
    if (window.innerWidth < 900) {
      if ($('qMapPanel').classList.contains('sheet-open')) closeMobileMap();
      else openMobileMap();
    } else {
      $('practiceLayout').classList.toggle('map-hidden');
    }
  });
  $('btnCloseMap').addEventListener('click', closeMobileMap);
  $('qMapBackdrop').addEventListener('click', closeMobileMap);

  const resetMcqProgress = () => {
    const filter = $('practiceFilter').value;
    if (filter.startsWith('ch-')) {
      const ch = Number(filter.split('-')[1]);
      const count = QUESTIONS.filter((q) => q.chapter === ch && state.answers[q.id] !== undefined).length;
      if (!count) {
        alert(`Chương ${ch} chưa có câu nào đã làm.`);
        return;
      }
      if (!confirm(`Làm lại toàn bộ câu trắc nghiệm Chương ${ch} (${count} câu đã làm)?\n(Danh sách ⭐ và tiến độ Tự luận vẫn được giữ nguyên)`)) return;
      QUESTIONS.forEach((q) => {
        if (q.chapter === ch) delete state.answers[q.id];
      });
    } else {
      const count = Object.keys(state.answers).length;
      if (!count) {
        alert('Bạn chưa làm câu trắc nghiệm nào.');
        return;
      }
      if (!confirm(`Làm lại toàn bộ ${count} câu trắc nghiệm đã trả lời?\n(Danh sách ⭐ và tiến độ Tự luận vẫn được giữ nguyên)`)) return;
      state.answers = {};
    }
    saveState();
    renderStats();
    rebuildPracticeList(false);
  };

  $('btnResetMcq').addEventListener('click', resetMcqProgress);
  $('btnResetMcqEmpty').addEventListener('click', resetMcqProgress);

  // Keyboard shortcuts in practice mode
  document.addEventListener('keydown', (e) => {
    if (activeTab !== 'practice') return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') return;
    const k = e.key.toLowerCase();
    if (k === 'arrowright' || k === 'enter') {
      if (practiceIdx < practiceList.length - 1) { practiceIdx++; renderPractice(); }
    } else if (k === 'arrowleft') {
      if (practiceIdx > 0) { practiceIdx--; renderPractice(); }
    } else if (['1', '2', '3', '4'].includes(k)) {
      selectPracticeAnswer(Number(k) - 1);
    } else if (['a', 'b', 'c', 'd'].includes(k)) {
      selectPracticeAnswer(LETTERS.indexOf(k.toUpperCase()));
    }
  });

  // =========================================================================
  // TAB 2: MOCK EXAM (MCQ-only OR Full 75-min 10-pt exam: 20 MCQ + 2 Essays)
  // =========================================================================
  let examMode = 'mcq';
  let examQs = [];
  let examEssays = [];
  let examChoices = {};
  let examEssayDrafts = {};
  let examEssayScores = {};
  let examMcqPoints = 0;
  let examTimerId = null;
  let examSecLeft = 0;

  const fmtTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const stopTimer = () => {
    if (examTimerId) { clearInterval(examTimerId); examTimerId = null; }
  };

  const pickTwoDistinctEssays = (coreOnly = false) => {
    const CORE_ISSUES = new Set([2, 3, 6, 7, 8, 9]);
    const pool = shuffleArr(ESSAYS.filter((e) => e.type === 'core' && (!coreOnly || CORE_ISSUES.has(e.issue))));
    const picked = [];
    const usedIssues = new Set();
    for (const e of pool) {
      if (!usedIssues.has(e.issue)) {
        picked.push(e);
        usedIssues.add(e.issue);
      }
      if (picked.length === 2) break;
    }
    return picked;
  };

  const buildEssayOutlineHtml = (e) => {
    const pts = e.points.map((pt) => `
      <div class="essay-point">
        <div class="essay-point-title">${esc(pt.title)}</div>
        <p>${esc(pt.detail)}</p>
        ${pt.evidence ? `<div class="essay-evidence"><strong>Dẫn chứng:</strong> ${esc(pt.evidence)}</div>` : ''}
      </div>
    `).join('');
    const kws = (e.keywords || []).map((kw) => `<span class="kw-chip">${esc(kw)}</span>`).join('');
    return `
      <div class="essay-body">
        <div class="essay-sec"><h4>1. Mở bài gợi ý</h4><p>${esc(e.intro)}</p></div>
        <div class="essay-sec"><h4>2. Thân bài (Luận điểm &amp; Dẫn chứng)</h4>${pts}</div>
        <div class="essay-sec"><h4>3. Liên hệ thực tiễn &amp; Sinh viên</h4><p>${esc(e.practice)}</p></div>
        <div class="essay-sec"><h4>4. Kết luận</h4><p>${esc(e.conclusion)}</p></div>
        <div class="essay-sec"><h4>🔑 Từ khóa chốt ý</h4><div class="kw-list">${kws}</div></div>
      </div>
    `;
  };

  const startExam = (mode, count, minutes) => {
    stopTimer();
    const isFull = mode === 'full' || mode === 'full-core';
    examMode = isFull ? 'full' : 'mcq';
    if (mode === 'full-core') {
      // 80% Core Chapters (2,3,5,6 -> 16 Qs) + 20% Other Chapters (1,4 -> 4 Qs)
      const coreCount = Math.round(count * 0.8);
      const otherCount = count - coreCount;
      const corePick = shuffleArr(QUESTIONS.filter((q) => q.isCore)).slice(0, coreCount);
      const otherPick = shuffleArr(QUESTIONS.filter((q) => !q.isCore)).slice(0, otherCount);
      examQs = shuffleArr([...corePick, ...otherPick]);
      examEssays = pickTwoDistinctEssays(true);
    } else if (mode === 'mcq-core') {
      examQs = shuffleArr(QUESTIONS.filter((q) => q.isCore)).slice(0, Math.min(count, QUESTIONS.length));
      examEssays = [];
    } else {
      examQs = shuffleArr(QUESTIONS).slice(0, Math.min(count, QUESTIONS.length));
      examEssays = mode === 'full' ? pickTwoDistinctEssays(false) : [];
    }
    examChoices = {};
    examEssayDrafts = {};
    examEssayScores = {};
    examSecLeft = minutes * 60;

    $('examSetup').classList.add('hidden');
    $('examResult').classList.add('hidden');
    $('examActive').classList.remove('hidden');
    $('examTimer').textContent = fmtTime(examSecLeft);
    updateExamProgress();

    const listEl = $('examList');
    listEl.innerHTML = '';

    if (examMode === 'full') {
      const h1 = document.createElement('div');
      h1.className = 'exam-part-title';
      h1.textContent = 'PHẦN I: TRẮC NGHIỆM (6,0 điểm — 20 câu, 0,3 điểm/câu • Khuyến nghị 15–20 phút)';
      listEl.appendChild(h1);
    }

    examQs.forEach((q, idx) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <div class="q-meta">
          <span class="pill">Câu ${idx + 1} / ${examQs.length}</span>
          <span class="meta-section">Mã gốc: Câu ${q.id}</span>
        </div>
        <div class="q-text">${esc(q.q)}</div>
        <div class="options-list"></div>
      `;
      const optsBox = card.querySelector('.options-list');
      q.opts.forEach((ot, oi) => {
        const b = document.createElement('button');
        b.className = 'opt-btn';
        b.innerHTML = `<span class="opt-letter">${LETTERS[oi]}</span><span>${esc(ot)}</span>`;
        b.addEventListener('click', () => {
          examChoices[idx] = oi;
          optsBox.querySelectorAll('.opt-btn').forEach((x, xi) => x.classList.toggle('selected', xi === oi));
          updateExamProgress();
        });
        optsBox.appendChild(b);
      });
      listEl.appendChild(card);
    });

    if (examMode === 'full' && examEssays.length) {
      const h2 = document.createElement('div');
      h2.className = 'exam-part-title';
      h2.textContent = 'PHẦN II: TỰ LUẬN (4,0 điểm — 2 câu, 2,0 điểm/câu • Khuyến nghị 45–50 phút)';
      listEl.appendChild(h2);

      examEssays.forEach((e, idx) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <div class="q-meta">
            <span class="pill">Câu tự luận ${idx + 1} (2,0 điểm)</span>
            <span class="meta-section">Vấn đề ${e.issue} &bull; ${esc(e.chapter)}</span>
          </div>
          <div class="q-text">${esc(e.question)}</div>
          <textarea class="exam-essay-answer" placeholder="Viết dàn ý hoặc bài làm của bạn (Mở bài → Các luận điểm chính + dẫn chứng → Liên hệ thực tiễn & bản thân → Kết luận)..."></textarea>
        `;
        const ta = card.querySelector('.exam-essay-answer');
        ta.addEventListener('input', () => {
          examEssayDrafts[idx] = ta.value;
          updateExamProgress();
        });
        listEl.appendChild(card);
      });
    }

    examTimerId = setInterval(() => {
      examSecLeft--;
      $('examTimer').textContent = fmtTime(Math.max(0, examSecLeft));
      if (examSecLeft <= 0) submitExam(true);
    }, 1000);
  };

  const updateExamProgress = () => {
    const doneMcq = Object.keys(examChoices).length;
    if (examMode === 'full') {
      const doneEssay = examEssays.filter((_, i) => (examEssayDrafts[i] || '').trim().length > 0).length;
      $('examProgress').textContent = `Trắc nghiệm: ${doneMcq}/${examQs.length} • Tự luận: ${doneEssay}/${examEssays.length}`;
    } else {
      $('examProgress').textContent = `Đã chọn: ${doneMcq} / ${examQs.length}`;
    }
  };

  const updateTotalFullScore = (correctMcq) => {
    const essaySum = examEssays.reduce((acc, _, i) => acc + (Number(examEssayScores[i]) || 0), 0);
    const total = Math.min(10, examMcqPoints + essaySum);
    $('resScore').textContent = total.toFixed(2);
    $('resTitle').textContent = total >= 5 ? 'Đạt yêu cầu! 🎉' : 'Cần ôn thêm! 📚';
    $('resSummary').textContent = `Trắc nghiệm: ${correctMcq}/${examQs.length} câu (${examMcqPoints.toFixed(2)}/6,0đ) + Tự luận tự chấm: ${essaySum.toFixed(2)}/4,0đ.`;
  };

  const renderExamReview = (onlyWrong, correctMcq = 0) => {
    $('btnReviewAll').classList.toggle('active-filter', !onlyWrong);
    $('btnReviewWrong').classList.toggle('active-filter', onlyWrong);
    const listEl = $('examReviewList');
    listEl.innerHTML = '';

    if (examMode === 'full') {
      const h1 = document.createElement('div');
      h1.className = 'exam-part-title';
      h1.textContent = 'PHẦN I: CHỮA BÀI TRẮC NGHIỆM (6,0 điểm)';
      listEl.appendChild(h1);
    }

    let shownMcq = 0;
    examQs.forEach((q, idx) => {
      const chosen = examChoices[idx];
      const isRight = chosen === q.ans;
      if (onlyWrong && isRight) return;
      shownMcq++;
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <div class="q-meta">
          <span class="pill">Câu ${idx + 1} (Mã #${q.id})</span>
          <span class="meta-section">${isRight ? '✓ Đúng' : (chosen === undefined ? '— Bỏ trống' : '✗ Sai')}</span>
        </div>
        <div class="q-text">${esc(q.q)}</div>
        <div class="options-list"></div>
      `;
      const optsBox = card.querySelector('.options-list');
      q.opts.forEach((ot, oi) => {
        const b = document.createElement('button');
        b.className = 'opt-btn';
        b.disabled = true;
        if (oi === q.ans) b.classList.add('correct');
        else if (oi === chosen) b.classList.add('wrong');
        b.innerHTML = `<span class="opt-letter">${LETTERS[oi]}</span><span>${esc(ot)}</span>`;
        optsBox.appendChild(b);
      });
      if (q.exp) {
        card.insertAdjacentHTML('beforeend', renderExpHtml(q));
      }
      listEl.appendChild(card);
    });
    if (!shownMcq) {
      listEl.insertAdjacentHTML('beforeend', '<div class="card empty-state"><p>🎉 Tuyệt vời! Không có câu trắc nghiệm nào sai.</p></div>');
    }

    if (examMode === 'full' && examEssays.length) {
      const h2 = document.createElement('div');
      h2.className = 'exam-part-title';
      h2.textContent = 'PHẦN II: ĐỐI CHIẾU & TỰ CHẤM TỰ LUẬN (4,0 điểm)';
      listEl.appendChild(h2);

      examEssays.forEach((e, idx) => {
        const card = document.createElement('div');
        card.className = 'card';
        const userText = (examEssayDrafts[idx] || '').trim();
        const curVal = examEssayScores[idx] !== undefined ? examEssayScores[idx] : 0;
        card.innerHTML = `
          <div class="q-meta">
            <span class="pill">Câu tự luận ${idx + 1} (Tối đa 2,0 điểm)</span>
            <span class="meta-section">Vấn đề ${e.issue} &bull; ${esc(e.chapter)}</span>
          </div>
          <div class="q-text">${esc(e.question)}</div>
          <div class="user-essay-echo"><strong>Bài làm của bạn:</strong>\n${userText ? esc(userText) : '(Chưa nhập bài làm)'}</div>
          <div class="self-grade-row">
            <label><strong>Tự chấm điểm câu này (0 – 2,0đ):</strong></label>
            <input type="number" class="self-grade-input" min="0" max="2" step="0.25" value="${curVal}" />
            <span class="muted">Đối chiếu đủ ý trong dàn ý chuẩn bên dưới để cộng vào tổng điểm 10.</span>
          </div>
          ${buildEssayOutlineHtml(e)}
        `;
        const inp = card.querySelector('.self-grade-input');
        inp.addEventListener('input', () => {
          const v = Math.max(0, Math.min(2, parseFloat(inp.value) || 0));
          examEssayScores[idx] = v;
          updateTotalFullScore(correctMcq);
        });
        listEl.appendChild(card);
      });
    }
  };

  let lastExamCorrect = 0;

  const submitExam = (auto = false) => {
    if (!auto) {
      const unanswered = examQs.length - Object.keys(examChoices).length;
      const msg = unanswered > 0
        ? `Còn ${unanswered} câu trắc nghiệm chưa chọn. Bạn vẫn muốn nộp bài?`
        : 'Xác nhận nộp bài thi?';
      if (!confirm(msg)) return;
    }
    stopTimer();
    let correct = 0;
    examQs.forEach((q, idx) => {
      const chosen = examChoices[idx];
      if (chosen !== undefined) {
        state.answers[q.id] = chosen;
        if (chosen === q.ans) correct++;
      }
    });
    lastExamCorrect = correct;
    saveState();
    renderStats();

    if (examMode === 'full') {
      examMcqPoints = (correct / examQs.length) * 6.0;
      updateTotalFullScore(correct);
    } else {
      const score = ((correct / examQs.length) * 10).toFixed(2);
      $('resScore').textContent = score;
      $('resTitle').textContent = Number(score) >= 5 ? 'Đạt yêu cầu! 🎉' : 'Cần ôn thêm! 📚';
      $('resSummary').textContent = `Bạn trả lời đúng ${correct} / ${examQs.length} câu (${Math.round((correct / examQs.length) * 100)}%).`;
    }

    $('examActive').classList.add('hidden');
    $('examResult').classList.remove('hidden');
    renderExamReview(false, correct);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => startExam(btn.dataset.mode || 'mcq', Number(btn.dataset.count), Number(btn.dataset.min)));
  });
  $('btnSubmitExam').addEventListener('click', () => submitExam(false));
  $('btnQuitExam').addEventListener('click', () => {
    if (!confirm('Hủy bài thi hiện tại?')) return;
    stopTimer();
    $('examActive').classList.add('hidden');
    $('examSetup').classList.remove('hidden');
  });
  $('btnNewExam').addEventListener('click', () => {
    $('examResult').classList.add('hidden');
    $('examSetup').classList.remove('hidden');
  });
  $('btnReviewAll').addEventListener('click', () => renderExamReview(false, lastExamCorrect));
  $('btnReviewWrong').addEventListener('click', () => renderExamReview(true, lastExamCorrect));

  // =========================================================================
  // TAB 3: QUICK STUDY & SEARCH
  // =========================================================================
  let studyPage = 1;
  const PAGE_SIZE = 50;

  const renderPager = (el, totalPages) => {
    el.innerHTML = '';
    if (totalPages <= 1) return;
    const prev = document.createElement('button');
    prev.className = 'btn-outline';
    prev.textContent = '←';
    prev.disabled = studyPage <= 1;
    prev.addEventListener('click', () => { studyPage--; renderStudy(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    el.appendChild(prev);

    const info = document.createElement('span');
    info.className = 'muted';
    info.textContent = `Trang ${studyPage} / ${totalPages}`;
    el.appendChild(info);

    const next = document.createElement('button');
    next.className = 'btn-outline';
    next.textContent = '→';
    next.disabled = studyPage >= totalPages;
    next.addEventListener('click', () => { studyPage++; renderStudy(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    el.appendChild(next);
  };

  const renderStudy = () => {
    const qStr = $('studySearch').value.trim().toLowerCase();
    const partVal = $('studyPart').value;
    const showAns = $('chkShowAns').checked;

    const filtered = QUESTIONS.filter((q) => {
      if (partVal.startsWith('ch-') && q.chapter !== Number(partVal.split('-')[1])) return false;
      if (!qStr) return true;
      return q.q.toLowerCase().includes(qStr) || q.opts.some((o) => o.toLowerCase().includes(qStr));
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (studyPage > totalPages) studyPage = totalPages;
    const slice = filtered.slice((studyPage - 1) * PAGE_SIZE, studyPage * PAGE_SIZE);

    $('studyCount').textContent = `Hiển thị ${slice.length} / ${filtered.length} câu`;
    renderPager($('studyPagerTop'), totalPages);
    renderPager($('studyPagerBottom'), totalPages);

    const listEl = $('studyList');
    listEl.innerHTML = '';
    if (!slice.length) {
      listEl.innerHTML = '<div class="card empty-state"><p>Không tìm thấy câu hỏi phù hợp.</p></div>';
      return;
    }

    const frag = document.createDocumentFragment();
    slice.forEach((q) => {
      const div = document.createElement('div');
      div.className = 'study-item';
      const optsHtml = q.opts.map((ot, oi) => {
        const cls = showAns && oi === q.ans ? 'study-opt yellow-ans' : 'study-opt';
        return `<div class="${cls}"><strong>${LETTERS[oi]}.</strong> ${esc(ot)}</div>`;
      }).join('');
      const expHtml = showAns ? renderExpHtml(q) : '';
      div.innerHTML = `<div class="study-q">Câu ${q.id}. ${esc(q.q)}</div><div class="study-opts">${optsHtml}</div>${expHtml}`;
      frag.appendChild(div);
    });
    listEl.appendChild(frag);
  };

  $('rmExamDate').addEventListener('change', (ev) => {
    if (!ev.target.value) return;
    state.examDate = ev.target.value;
    saveState();
    renderRoadmap();
  });

  $('studySearch').addEventListener('input', () => { studyPage = 1; renderStudy(); });
  $('studyPart').addEventListener('change', () => { studyPage = 1; renderStudy(); });
  $('chkShowAns').addEventListener('change', () => renderStudy());

  // =========================================================================
  // TAB 4: ESSAY WORK TREE (Vấn đề -> Luận điểm -> Câu hỏi)
  // =========================================================================
  let essaysAllExpanded = false;
  const collapsedIssues = {};

  const updateEssayProgress = () => {
    const done = ESSAYS.filter((e) => state.learnedEssays[e.id]).length;
    $('essayProgress').textContent = `Đã thuộc: ${done} / ${ESSAYS.length}`;
  };

  const renderEssays = () => {
    updateEssayProgress();
    const issueVal = $('essayIssueFilter').value;
    const typeVal = $('essayTypeFilter').value;
    const qStr = $('essaySearch').value.trim().toLowerCase();

    const filtered = ESSAYS.filter((e) => {
      if (issueVal !== 'all' && e.issue !== Number(issueVal)) return false;
      if (typeVal === 'core' && e.type !== 'core') return false;
      if (typeVal === 'branch' && e.type !== 'branch') return false;
      if (typeVal === 'unlearned' && state.learnedEssays[e.id]) return false;
      if (!qStr) return true;
      const hay = [
        e.question, e.issueTitle, e.branchCode || '', e.branchTitle || '',
        e.intro, e.practice, e.conclusion,
        ...(e.keywords || []),
        ...(e.points || []).map((p) => `${p.title} ${p.detail} ${p.evidence}`),
      ].join(' ').toLowerCase();
      return hay.includes(qStr);
    });

    const listEl = $('essayList');
    listEl.innerHTML = '';
    if (!filtered.length) {
      listEl.innerHTML = '<div class="card empty-state"><p>Không tìm thấy câu hỏi tự luận phù hợp.</p></div>';
      return;
    }

    // Group by Vấn đề (Level 1)
    const groups = new Map();
    filtered.forEach((e) => {
      if (!groups.has(e.issue)) groups.set(e.issue, []);
      groups.get(e.issue).push(e);
    });

    const frag = document.createDocumentFragment();
    groups.forEach((items, issueNum) => {
      const first = items[0];
      const learnedInGroup = items.filter((x) => state.learnedEssays[x.id]).length;
      const isCollapsed = !!collapsedIssues[issueNum] && !qStr && issueVal === 'all';

      const issueBox = document.createElement('div');
      issueBox.className = 'wt-issue';

      const headBtn = document.createElement('button');
      headBtn.className = 'wt-issue-head';
      headBtn.innerHTML = `
        <div class="wt-issue-title">
          <span class="pill">${esc(first.chapter)}</span>
          <strong>${esc(first.issueTitle)}</strong>
        </div>
        <div class="wt-issue-meta">
          <span>Đã thuộc ${learnedInGroup}/${items.length}</span>
          <span>${isCollapsed ? '▸' : '▾'}</span>
        </div>
      `;

      const branchesEl = document.createElement('div');
      branchesEl.className = `wt-branches${isCollapsed ? ' hidden' : ''}`;
      branchesEl.appendChild(buildAudioBar(issueNum));

      headBtn.addEventListener('click', () => {
        collapsedIssues[issueNum] = !branchesEl.classList.contains('hidden');
        branchesEl.classList.toggle('hidden');
        headBtn.querySelector('.wt-issue-meta span:last-child').textContent =
          branchesEl.classList.contains('hidden') ? '▸' : '▾';
      });

      items.forEach((e) => {
        const isLearned = !!state.learnedEssays[e.id];
        const node = document.createElement('div');
        node.className = `wt-branch-node${isLearned ? ' learned' : ''}`;

        const pointsHtml = e.points.map((pt) => `
          <div class="essay-point">
            <div class="essay-point-title">${esc(pt.title)}</div>
            <p>${esc(pt.detail)}</p>
            ${pt.evidence ? `<div class="essay-evidence"><strong>Dẫn chứng / Trích dẫn:</strong> ${esc(pt.evidence)}</div>` : ''}
          </div>
        `).join('');
        const kwHtml = (e.keywords || []).map((kw) => `<span class="kw-chip">${esc(kw)}</span>`).join('');

        node.innerHTML = `
          <div class="wt-branch-label">
            <div class="essay-badges">
              <span class="${e.type === 'core' ? 'badge-core' : 'badge-branch'}">${esc(e.branchCode || (e.type === 'core' ? 'Tổng hợp' : 'Luận điểm'))}</span>
              <span class="wt-branch-title-text">${esc(e.branchTitle || '')}</span>
            </div>
            <button class="btn-learned${isLearned ? ' is-learned' : ''}">${isLearned ? '✓ Đã thuộc' : 'Đánh dấu đã thuộc'}</button>
          </div>
          <h3 class="essay-question">Câu ${e.id}. ${esc(e.question)}</h3>
          <div class="essay-actions">
            <button class="btn-primary btn-toggle-outline">${essaysAllExpanded ? 'Ẩn dàn ý' : 'Xem dàn ý chi tiết'}</button>
            <button class="btn-outline btn-toggle-draft">✏️ Tự nháp dàn ý</button>
          </div>
          <textarea class="essay-draft hidden" placeholder="Tự gõ nhanh các luận điểm chính, trích dẫn và ý liên hệ bản thân trước khi mở đáp án..."></textarea>
          <div class="essay-body${essaysAllExpanded ? '' : ' hidden'}">
            <div class="essay-sec"><h4>1. Mở bài gợi ý</h4><p>${esc(e.intro)}</p></div>
            <div class="essay-sec"><h4>2. Thân bài (Luận điểm &amp; Dẫn chứng)</h4>${pointsHtml}</div>
            <div class="essay-sec"><h4>3. Liên hệ thực tiễn &amp; Bản thân sinh viên</h4><p>${esc(e.practice)}</p></div>
            <div class="essay-sec"><h4>4. Kết luận</h4><p>${esc(e.conclusion)}</p></div>
            <div class="essay-sec"><h4>🔑 Từ khóa chốt ý</h4><div class="kw-list">${kwHtml}</div></div>
          </div>
        `;

        const bodyEl = node.querySelector('.essay-body');
        const toggleBtn = node.querySelector('.btn-toggle-outline');
        toggleBtn.addEventListener('click', () => {
          const isHidden = bodyEl.classList.toggle('hidden');
          toggleBtn.textContent = isHidden ? 'Xem dàn ý chi tiết' : 'Ẩn dàn ý';
        });

        const draftEl = node.querySelector('.essay-draft');
        node.querySelector('.btn-toggle-draft').addEventListener('click', () => {
          draftEl.classList.toggle('hidden');
          if (!draftEl.classList.contains('hidden')) draftEl.focus();
        });

        node.querySelector('.btn-learned').addEventListener('click', () => {
          if (state.learnedEssays[e.id]) delete state.learnedEssays[e.id];
          else state.learnedEssays[e.id] = true;
          saveState();
          renderEssays();
        });

        branchesEl.appendChild(node);
      });

      issueBox.appendChild(headBtn);
      issueBox.appendChild(branchesEl);
      frag.appendChild(issueBox);
    });

    listEl.appendChild(frag);
  };

  $('rmExamDate').addEventListener('change', (ev) => {
    if (!ev.target.value) return;
    state.examDate = ev.target.value;
    saveState();
    renderRoadmap();
  });

  $('essayIssueFilter').addEventListener('change', renderEssays);
  $('essayTypeFilter').addEventListener('change', renderEssays);
  $('essaySearch').addEventListener('input', renderEssays);
  $('btnToggleAllEssays').addEventListener('click', () => {
    essaysAllExpanded = !essaysAllExpanded;
    $('btnToggleAllEssays').textContent = essaysAllExpanded ? 'Thu gọn tất cả' : 'Mở tất cả dàn ý';
    renderEssays();
  });

  // =========================================================================
  // TAB 5: TỔNG ÔN KIẾN THỨC 9 VẤN ĐỀ
  // =========================================================================
  let selectedKnowledgeIssue = 'all';

  const renderKnowledgePills = () => {
    const box = $('knowledgePills');
    box.innerHTML = '';
    const mkPill = (val, label) => {
      const b = document.createElement('button');
      b.className = `kpill${selectedKnowledgeIssue === val ? ' active' : ''}`;
      b.textContent = label;
      b.addEventListener('click', () => {
        selectedKnowledgeIssue = val;
        renderKnowledge();
      });
      return b;
    };
    box.appendChild(mkPill('all', 'Tất cả (9)'));
    NINE_ISSUES.forEach((it) => box.appendChild(mkPill(String(it.issue), `VĐ ${it.issue}`)));
  };

  const renderKnowledge = () => {
    renderKnowledgePills();
    const qStr = $('knowledgeSearch').value.trim().toLowerCase();
    const filtered = NINE_ISSUES.filter((it) => {
      if (selectedKnowledgeIssue !== 'all' && String(it.issue) !== selectedKnowledgeIssue) return false;
      if (!qStr) return true;
      const hay = [
        it.title, it.chapter, it.prompt, it.intro, it.conclusion, it.keywords,
        ...(it.practice || []),
        ...(it.arguments || []).flatMap((a) => [a.heading, ...(a.paragraphs || [])]),
      ].join(' ').toLowerCase();
      return hay.includes(qStr);
    });

    const listEl = $('knowledgeList');
    listEl.innerHTML = '';
    if (!filtered.length) {
      listEl.innerHTML = '<div class="card empty-state"><p>Không tìm thấy nội dung phù hợp trong 9 vấn đề.</p></div>';
      return;
    }

    const frag = document.createDocumentFragment();
    filtered.forEach((it) => {
      const card = document.createElement('article');
      card.className = 'card k-card';

      const argsHtml = (it.arguments || []).map((a) => `
        <div class="k-arg">
          <div class="k-arg-head">${esc(a.heading)}</div>
          ${(a.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join('')}
        </div>
      `).join('');

      const practiceHtml = (it.practice || []).map((p) => `<p class="k-para">${esc(p)}</p>`).join('');

      card.innerHTML = `
        <div class="k-card-head">
          <div>
            <span class="pill">Vấn đề ${it.issue} &bull; ${esc(it.chapter)}</span>
            <h3 class="k-card-title">${esc(it.title)}</h3>
          </div>
          <button class="btn-outline btn-jump-essay">✍️ Luyện tự luận VĐ ${it.issue} &rarr;</button>
        </div>
        ${it.prompt ? `<div class="k-prompt"><strong>Dạng câu hỏi thường gặp:</strong> ${esc(it.prompt)}</div>` : ''}
        <div class="k-section">
          <h4 class="k-section-title">1. Mở bài chuẩn</h4>
          <p class="k-para">${esc(it.intro)}</p>
        </div>
        <div class="k-section">
          <h4 class="k-section-title">2. Thân bài — Luận điểm &amp; Nội dung chi tiết</h4>
          ${argsHtml}
        </div>
        <div class="k-section">
          <h4 class="k-section-title">3. Liên hệ thực tiễn &amp; Bản thân sinh viên (2 điểm)</h4>
          ${practiceHtml}
        </div>
        <div class="k-section">
          <h4 class="k-section-title">4. Kết luận chuẩn</h4>
          <p class="k-para">${esc(it.conclusion)}</p>
        </div>
        ${it.keywords ? `<div class="k-section"><div class="k-keywords">🔑 Từ khóa chốt ý: ${esc(it.keywords)}</div></div>` : ''}
      `;

      card.querySelector('.btn-jump-essay').addEventListener('click', () => {
        $('essayIssueFilter').value = String(it.issue);
        document.querySelector('.tab[data-tab="essay"]').click();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      const headEl = card.querySelector('.k-card-head');
      headEl.insertAdjacentElement('afterend', buildAudioBar(it.issue));

      frag.appendChild(card);
    });
    listEl.appendChild(frag);
  };

  $('rmExamDate').addEventListener('change', (ev) => {
    if (!ev.target.value) return;
    state.examDate = ev.target.value;
    saveState();
    renderRoadmap();
  });

  $('knowledgeSearch').addEventListener('input', renderKnowledge);

  // =========================================================================
  // TAB 6: INTERACTIVE ROADMAP (TO 25/12/2026)
  // =========================================================================
  const getTodayIso = () => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  const openTabWithAction = (action) => {
    if (!action || !action.tab) return;
    if (action.tab === 'practice' && action.filter) {
      $('practiceFilter').value = action.filter;
      rebuildPracticeList(false);
    } else if (action.tab === 'essay' && action.issue) {
      $('essayIssueFilter').value = String(action.issue);
    } else if (action.tab === 'knowledge' && action.issue) {
      selectedKnowledgeIssue = String(action.issue);
    }
    const tabBtn = document.querySelector(`.tab[data-tab="${action.tab}"]`);
    if (tabBtn) tabBtn.click();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addDaysIso = (isoStr, deltaDays) => {
    const [y, m, d] = isoStr.split('-').map(Number);
    const dt = new Date(y, m - 1, d + deltaDays);
    const yy = dt.getFullYear();
    const mm = String(dt.getMonth() + 1).padStart(2, '0');
    const dd = String(dt.getDate()).padStart(2, '0');
    return `${yy}-${mm}-${dd}`;
  };

  const fmtDdMm = (isoStr) => {
    const [, m, d] = isoStr.split('-');
    return `${d}/${m}`;
  };

  const fmtDdMmYyyy = (isoStr) => {
    const [y, m, d] = isoStr.split('-');
    return `${d}/${m}/${y}`;
  };

  const renderRoadmap = () => {
    const days = ROADMAP.days || [];
    const todayIso = getTodayIso();
    const examIso = state.examDate || ROADMAP.examDate || '2026-12-25';

    const dateInput = $('rmExamDate');
    if (dateInput && dateInput.value !== examIso) dateInput.value = examIso;

    // Countdown badge
    const examMs = new Date(`${examIso}T00:00:00`).getTime();
    const todayMs = new Date(`${todayIso}T00:00:00`).getTime();
    const diffDays = Math.ceil((examMs - todayMs) / (1000 * 60 * 60 * 24));
    const examLabel = fmtDdMmYyyy(examIso);
    let cdText = `🎯 Ngày thi: ${examLabel}`;
    if (diffDays > 0) cdText = `⏳ Còn ${diffDays} ngày nữa đến ngày thi ${examLabel}`;
    else if (diffDays === 0) cdText = `🔥 HÔM NAY LÀ NGÀY THI ${examLabel} — BÌNH TĨNH CHỐT A!`;
    else cdText = `✅ Đã qua ngày thi ${examLabel}`;
    $('rmCountdown').textContent = cdText;

    // Progress calculation
    const allTasks = days.flatMap((d) => d.tasks);
    const doneTasks = allTasks.filter((t) => state.roadmapChecks[t.id]).length;
    const pct = allTasks.length ? Math.round((doneTasks / allTasks.length) * 100) : 0;
    $('rmProgressPill').textContent = `${doneTasks} / ${allTasks.length} mục (${pct}%)`;
    $('rmProgressFill').style.width = `${pct}%`;

    const listEl = $('roadmapList');
    listEl.innerHTML = '';
    const frag = document.createDocumentFragment();
    const totalDays = days.length;

    days.forEach((day, idx) => {
      // Dynamically anchor every day backward from the chosen exam date
      const offsetFromExam = idx - (totalDays - 1);
      const dayIso = addDaysIso(examIso, offsetFromExam);
      const dayBadge = offsetFromExam === 0
        ? `NGÀY THI • ${fmtDdMm(dayIso)}`
        : `Ngày ${idx + 1} • ${fmtDdMm(dayIso)}`;
      const isToday = dayIso === todayIso;
      const doneInDay = day.tasks.filter((t) => state.roadmapChecks[t.id]).length;
      const isAllDone = doneInDay === day.tasks.length && day.tasks.length > 0;

      const box = document.createElement('div');
      box.className = `rm-day${isToday ? ' is-today' : ''}${isAllDone ? ' is-done' : ''}`;

      const head = document.createElement('button');
      head.className = 'rm-day-head';
      head.innerHTML = `
        <div class="rm-day-head-left">
          <div class="rm-day-badges">
            <span class="pill">${esc(dayBadge)}</span>
            ${isToday ? '<span class="rm-today-tag">Hôm nay</span>' : ''}
            ${isAllDone ? '<span class="badge-core" style="background:var(--ok-border)">✓ Xong</span>' : ''}
          </div>
          <span class="rm-day-title">${esc(day.title)}</span>
        </div>
        <span class="rm-day-count">${doneInDay}/${day.tasks.length}</span>
      `;

      const tasksEl = document.createElement('div');
      tasksEl.className = 'rm-tasks';

      head.addEventListener('click', () => {
        tasksEl.classList.toggle('hidden');
      });

      day.tasks.forEach((t) => {
        const checked = !!state.roadmapChecks[t.id];
        const row = document.createElement('div');
        row.className = `rm-task${checked ? ' checked' : ''}`;
        row.innerHTML = `
          <input type="checkbox" ${checked ? 'checked' : ''} aria-label="Đánh dấu hoàn thành" />
          <div class="rm-task-body">${esc(t.text)}</div>
          ${t.action ? `<button type="button" class="rm-action-btn">${esc(t.action.label)} &rarr;</button>` : ''}
        `;
        row.querySelector('input').addEventListener('change', (ev) => {
          if (ev.target.checked) state.roadmapChecks[t.id] = true;
          else delete state.roadmapChecks[t.id];
          saveState();
          renderRoadmap();
        });
        if (t.action) {
          row.querySelector('.rm-action-btn').addEventListener('click', () => openTabWithAction(t.action));
        }
        tasksEl.appendChild(row);
      });

      box.appendChild(head);
      box.appendChild(tasksEl);
      frag.appendChild(box);
    });

    listEl.appendChild(frag);
  };

  $('rmExamDate').addEventListener('change', (ev) => {
    if (!ev.target.value) return;
    state.examDate = ev.target.value;
    saveState();
    renderRoadmap();
  });

  // Init
  renderStats();
  rebuildPracticeList(false);
  updateEssayProgress();
})();
