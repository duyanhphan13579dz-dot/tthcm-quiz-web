(() => {
  const QUESTIONS = window.TTHCM_QUESTIONS || [];
  const ESSAYS = window.TTHCM_ESSAYS || [];
  const LETTERS = ['A', 'B', 'C', 'D'];
  const STORAGE_KEY = 'tthcm_quiz_state_v1';

  // Persistent state: { answers, starred, learnedEssays, theme }
  const loadState = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          answers: parsed.answers || {},
          starred: parsed.starred || {},
          learnedEssays: parsed.learnedEssays || {},
          theme: parsed.theme || 'light',
        };
      }
    } catch (_) {}
    return { answers: {}, starred: {}, learnedEssays: {}, theme: 'light' };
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
      if (filter.startsWith('part-')) return q.part === Number(filter.split('-')[1]);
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
    $('pSection').textContent = q.section ? `${q.partName} • ${q.section}` : q.partName;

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
  $('btnToggleMap').addEventListener('click', () => {
    $('practiceLayout').classList.toggle('map-hidden');
  });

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
  // TAB 2: MOCK EXAM
  // =========================================================================
  let examQs = [];
  let examChoices = {};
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

  const startExam = (count, minutes) => {
    stopTimer();
    examQs = shuffleArr(QUESTIONS).slice(0, Math.min(count, QUESTIONS.length));
    examChoices = {};
    examSecLeft = minutes * 60;

    $('examSetup').classList.add('hidden');
    $('examResult').classList.add('hidden');
    $('examActive').classList.remove('hidden');
    $('examTimer').textContent = fmtTime(examSecLeft);
    updateExamProgress();

    const listEl = $('examList');
    listEl.innerHTML = '';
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

    examTimerId = setInterval(() => {
      examSecLeft--;
      $('examTimer').textContent = fmtTime(Math.max(0, examSecLeft));
      if (examSecLeft <= 0) submitExam(true);
    }, 1000);
  };

  const updateExamProgress = () => {
    const done = Object.keys(examChoices).length;
    $('examProgress').textContent = `Đã chọn: ${done} / ${examQs.length}`;
  };

  const renderExamReview = (onlyWrong) => {
    $('btnReviewAll').classList.toggle('active-filter', !onlyWrong);
    $('btnReviewWrong').classList.toggle('active-filter', onlyWrong);
    const listEl = $('examReviewList');
    listEl.innerHTML = '';
    examQs.forEach((q, idx) => {
      const chosen = examChoices[idx];
      const isRight = chosen === q.ans;
      if (onlyWrong && isRight) return;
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
    if (!listEl.children.length) {
      listEl.innerHTML = '<div class="card empty-state"><p>🎉 Tuyệt vời! Không có câu nào sai.</p></div>';
    }
  };

  const submitExam = (auto = false) => {
    if (!auto) {
      const unanswered = examQs.length - Object.keys(examChoices).length;
      const msg = unanswered > 0
        ? `Còn ${unanswered} câu chưa chọn. Bạn vẫn muốn nộp bài?`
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
    saveState();
    renderStats();

    const score = ((correct / examQs.length) * 10).toFixed(2);
    $('resScore').textContent = score;
    $('resTitle').textContent = Number(score) >= 5 ? 'Đạt yêu cầu! 🎉' : 'Cần ôn thêm! 📚';
    $('resSummary').textContent = `Bạn trả lời đúng ${correct} / ${examQs.length} câu (${Math.round((correct / examQs.length) * 100)}%).`;

    $('examActive').classList.add('hidden');
    $('examResult').classList.remove('hidden');
    renderExamReview(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => startExam(Number(btn.dataset.count), Number(btn.dataset.min)));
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
  $('btnReviewAll').addEventListener('click', () => renderExamReview(false));
  $('btnReviewWrong').addEventListener('click', () => renderExamReview(true));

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
      if (partVal !== 'all' && q.part !== Number(partVal)) return false;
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

  $('studySearch').addEventListener('input', () => { studyPage = 1; renderStudy(); });
  $('studyPart').addEventListener('change', () => { studyPage = 1; renderStudy(); });
  $('chkShowAns').addEventListener('change', () => renderStudy());

  // =========================================================================
  // TAB 4: ESSAY (9 VẤN ĐỀ)
  // =========================================================================
  let essaysAllExpanded = false;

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
        e.question, e.issueTitle, e.intro, e.practice, e.conclusion,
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

    const frag = document.createDocumentFragment();
    filtered.forEach((e) => {
      const isLearned = !!state.learnedEssays[e.id];
      const card = document.createElement('div');
      card.className = `card essay-card${isLearned ? ' learned' : ''}`;

      const pointsHtml = e.points.map((pt) => `
        <div class="essay-point">
          <div class="essay-point-title">${esc(pt.title)}</div>
          <p>${esc(pt.detail)}</p>
          ${pt.evidence ? `<div class="essay-evidence"><strong>Dẫn chứng / Trích dẫn:</strong> ${esc(pt.evidence)}</div>` : ''}
        </div>
      `).join('');

      const kwHtml = (e.keywords || []).map((kw) => `<span class="kw-chip">${esc(kw)}</span>`).join('');

      card.innerHTML = `
        <div class="essay-head">
          <div class="essay-badges">
            <span class="pill">Vấn đề ${e.issue} &bull; ${esc(e.chapter)}</span>
            <span class="${e.type === 'core' ? 'badge-core' : 'badge-branch'}">${e.type === 'core' ? 'Câu trọng tâm' : 'Câu tách nhánh'}</span>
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
          <div class="essay-sec">
            <h4>1. Mở bài gợi ý</h4>
            <p>${esc(e.intro)}</p>
          </div>
          <div class="essay-sec">
            <h4>2. Thân bài (Luận điểm &amp; Dẫn chứng – 2 điểm)</h4>
            ${pointsHtml}
          </div>
          <div class="essay-sec">
            <h4>3. Liên hệ thực tiễn &amp; Bản thân sinh viên (2 điểm)</h4>
            <p>${esc(e.practice)}</p>
          </div>
          <div class="essay-sec">
            <h4>4. Kết luận</h4>
            <p>${esc(e.conclusion)}</p>
          </div>
          <div class="essay-sec">
            <h4>🔑 Từ khóa chốt ý cần thuộc lòng</h4>
            <div class="kw-list">${kwHtml}</div>
          </div>
        </div>
      `;

      const bodyEl = card.querySelector('.essay-body');
      const toggleBtn = card.querySelector('.btn-toggle-outline');
      toggleBtn.addEventListener('click', () => {
        const isHidden = bodyEl.classList.toggle('hidden');
        toggleBtn.textContent = isHidden ? 'Xem dàn ý chi tiết' : 'Ẩn dàn ý';
      });

      const draftEl = card.querySelector('.essay-draft');
      card.querySelector('.btn-toggle-draft').addEventListener('click', () => {
        draftEl.classList.toggle('hidden');
        if (!draftEl.classList.contains('hidden')) draftEl.focus();
      });

      const learnBtn = card.querySelector('.btn-learned');
      learnBtn.addEventListener('click', () => {
        if (state.learnedEssays[e.id]) delete state.learnedEssays[e.id];
        else state.learnedEssays[e.id] = true;
        saveState();
        renderEssays();
      });

      frag.appendChild(card);
    });
    listEl.appendChild(frag);
  };

  $('essayIssueFilter').addEventListener('change', renderEssays);
  $('essayTypeFilter').addEventListener('change', renderEssays);
  $('essaySearch').addEventListener('input', renderEssays);
  $('btnToggleAllEssays').addEventListener('click', () => {
    essaysAllExpanded = !essaysAllExpanded;
    $('btnToggleAllEssays').textContent = essaysAllExpanded ? 'Thu gọn tất cả' : 'Mở tất cả dàn ý';
    renderEssays();
  });

  // Init
  renderStats();
  rebuildPracticeList(false);
  updateEssayProgress();
})();
