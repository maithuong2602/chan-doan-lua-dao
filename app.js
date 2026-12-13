/* ==========================================================================
   Công Cụ Chẩn Đoán Tin Nhắn Lừa Đảo — Logic ứng dụng thuần JS (100% Offline, localStorage)
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'lchs_phygital_state_v1';
  const DATA = window.APP_DATA;

  if (!DATA) {
    console.error('Không tìm thấy window.APP_DATA. Vui lòng kiểm tra file data.js.');
    return;
  }

  /* ---------- Utilities ---------- */
  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('show');
    }, 2600);
  }

  function copyText(text, successMsg) {
    const done = function () {
      showToast(successMsg || 'Đã sao chép vào bộ nhớ tạm!');
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        fallbackCopy(text, done);
      });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, callback) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    ta.style.top = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      if (callback) callback();
    } catch (err) {
      showToast('Trình duyệt chặn copy tự động — vui lòng bôi đen để sao chép.');
    }
    document.body.removeChild(ta);
  }

  function downloadFile(filename, content, mimeType) {
    const bom = '\uFEFF';
    const blob = new Blob([bom + content], { type: mimeType || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function labelBadgeClass(label) {
    if (label === 'An_toan') return 'badge-safe';
    if (label === 'Lua_dao_Tai_chinh') return 'badge-danger';
    if (label === 'Lua_dao_Game_Link') return 'badge-purple';
    return 'badge-neutral';
  }

  function labelShortVi(label) {
    if (label === 'An_toan') return 'An_toan';
    if (label === 'Lua_dao_Tai_chinh') return 'Lua_dao_Tai_chinh';
    if (label === 'Lua_dao_Game_Link') return 'Lua_dao_Game_Link';
    return label || '—';
  }

  function playChime() {
    if (!state.d2.soundOn) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      [587.33, 880].forEach(function (freq, idx) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.14, ctx.currentTime + idx * 0.2);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.2 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.2);
        osc.stop(ctx.currentTime + idx * 0.2 + 0.36);
      });
    } catch (e) {
      // Bỏ qua nếu thiết bị tắt âm thanh Web Audio
    }
  }

  /* ---------- Persistent State ---------- */
  function createDefaultState() {
    const defaultActs = {};
    DATA.scratchBlueprint.stemActivitiesDefault.forEach(function (act) {
      defaultActs[act.id] = act.sample;
    });
    // Mặc định mở Tuần 1, thu gọn Tuần 2–11 để tránh rối mắt khi mới mở
    const defaultCollapsed = {};
    DATA.roadmap.forEach(function (wk) {
      if (wk.week > 1) defaultCollapsed['w' + wk.week] = true;
    });
    return {
      activeTab: 'tab-1',
      theme: 'light',
      roleFilter: 'both',
      weekChecks: {},
      collapsedWeeks: defaultCollapsed,
      turbowarpChecks: {},
      testSetResults: {},
      stemForm: {
        meta: {
          hs1: '',
          hs2: '',
          mentor: '',
          surveyCount: '',
          preScore: '',
          postScore: ''
        },
        materials: DATA.scratchBlueprint.stemMaterialsDefault || '',
        activities: defaultActs
      },
      d2: {
        activeExam: 'de1',
        timerRemaining: 9000,
        soundOn: true,
        scores: { de1: {}, de2: {}, de3: {} },
        notes: { de1: '', de2: '', de3: '' }
      }
    };
  }

  function loadState() {
    const def = createDefaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return {
        activeTab: parsed.activeTab || def.activeTab,
        theme: parsed.theme || def.theme,
        roleFilter: parsed.roleFilter || def.roleFilter,
        weekChecks: parsed.weekChecks || {},
        collapsedWeeks: parsed.collapsedWeeks != null ? parsed.collapsedWeeks : def.collapsedWeeks,
        turbowarpChecks: parsed.turbowarpChecks || {},
        testSetResults: parsed.testSetResults || {},
        stemForm: {
          meta: Object.assign({}, def.stemForm.meta, (parsed.stemForm && parsed.stemForm.meta) || {}),
          materials: parsed.stemForm && parsed.stemForm.materials != null ? parsed.stemForm.materials : def.stemForm.materials,
          activities: Object.assign({}, def.stemForm.activities, (parsed.stemForm && parsed.stemForm.activities) || {})
        },
        d2: {
          activeExam: (parsed.d2 && parsed.d2.activeExam) || 'de1',
          timerRemaining: typeof (parsed.d2 && parsed.d2.timerRemaining) === 'number' ? parsed.d2.timerRemaining : 9000,
          soundOn: parsed.d2 && typeof parsed.d2.soundOn === 'boolean' ? parsed.d2.soundOn : true,
          scores: Object.assign({ de1: {}, de2: {}, de3: {} }, (parsed.d2 && parsed.d2.scores) || {}),
          notes: Object.assign({ de1: '', de2: '', de3: '' }, (parsed.d2 && parsed.d2.notes) || {})
        }
      };
    } catch (e) {
      return def;
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Không thể ghi vào localStorage:', e);
    }
    updateGlobalProgress();
  }

  function updateGlobalProgress() {
    let total = 0;
    let done = 0;
    DATA.roadmap.forEach(function (wk) {
      wk.checklist.forEach(function (_, idx) {
        total++;
        if (state.weekChecks['w' + wk.week + '_' + idx]) done++;
      });
    });
    DATA.scratchBlueprint.turbowarpSteps.forEach(function (_, idx) {
      total++;
      if (state.turbowarpChecks['tw_' + idx]) done++;
    });
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    const el = document.getElementById('globalProgressText');
    if (el) el.textContent = pct + '% (' + done + '/' + total + ')';
  }

  /* ---------- Theme & Navigation ---------- */
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const btn = document.getElementById('btnThemeToggle');
    if (btn) {
      btn.textContent = state.theme === 'dark' ? 'Chế độ Sáng' : 'Chế độ Tối';
    }
  }

  function switchTab(tabId) {
    const valid = ['tab-1', 'tab-2', 'tab-3', 'tab-4', 'tab-5'];
    if (valid.indexOf(tabId) === -1) tabId = 'tab-1';
    state.activeTab = tabId;
    document.querySelectorAll('.tab-btn').forEach(function (b) {
      const isAct = b.getAttribute('data-tab') === tabId;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    document.querySelectorAll('.tab-panel').forEach(function (p) {
      p.classList.toggle('active', p.id === tabId);
    });
    saveState();
  }

  /* ---------- TAB 1: KẾT QUẢ MONG ĐỢI, VAI TRÒ 2 HS & THƯ VIỆN ---------- */
  function renderTab1() {
    const conceptEl = document.getElementById('archConcept');
    if (conceptEl) conceptEl.textContent = DATA.architecture.concept;

    // 4 Kết quả mong đợi của sản phẩm (kèm hình minh họa trực quan)
    const outEl = document.getElementById('expectedOutcomesGrid');
    if (outEl && DATA.expectedOutcomes) {
      outEl.innerHTML = DATA.expectedOutcomes.map(function (o) {
        return (
          '<div class="outcome-card">' +
          '<div class="outcome-spec-head">' +
          '<span class="outcome-code" style="margin:0;">' + escapeHtml(o.code) + '</span>' +
          '<span class="outcome-spec-tag">' + escapeHtml(o.specTag || 'Sản phẩm') + '</span>' +
          '</div>' +
          '<div class="outcome-body">' +
          '<h3 style="font-size:0.94rem;margin:0;">' + escapeHtml(o.title) + '</h3>' +
          '<div class="outcome-metric">' + escapeHtml(o.metric) + '</div>' +
          '<p class="outcome-detail">' + escapeHtml(o.detail) + '</p>' +
          '<div class="outcome-foot">' +
          '<span class="badge badge-neutral">' + escapeHtml(o.deadline) + '</span>' +
          '<strong>' + escapeHtml(o.owner) + '</strong>' +
          '</div>' +
          '</div>' +
          '</div>'
        );
      }).join('');
    }

    // 2 Thẻ vai trò trực quan kèm ảnh nhân vật HS 1 & HS 2 + 4 thẻ biểu tượng ngắn
    const rolesEl = document.getElementById('studentRolesGrid');
    if (rolesEl && DATA.studentRoles) {
      rolesEl.innerHTML = DATA.studentRoles.map(function (r) {
        const isHs2 = r.id === 'hs2';
        const badgeCls = isHs2 ? 'badge-safe' : 'badge-primary';
        const pillsHtml = (r.pills || []).map(function (p) {
          return '<div class="role-pill-item"><span class="role-pill-icon">' + p.icon + '</span><span>' + escapeHtml(p.text) + '</span></div>';
        }).join('');
        const delivHtml = r.deliverables.map(function (d) {
          return '<span class="badge ' + badgeCls + '">' + escapeHtml(d) + '</span>';
        }).join('');
        return (
          '<div class="role-card' + (isHs2 ? ' role-hs2' : '') + '">' +
          '<div class="role-top">' +
          '<div class="role-monogram">' + (isHs2 ? 'HS 2' : 'HS 1') + '</div>' +
          '<div style="flex:1;min-width:0;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;flex-wrap:wrap;">' +
          '<span class="badge ' + badgeCls + '">' + escapeHtml(r.code) + ' • ' + escapeHtml(r.badge) + '</span>' +
          '<button type="button" class="btn btn-sm" data-filter-from-role="' + escapeHtml(r.id) + '">Lịch ' + (isHs2 ? 'HS 2' : 'HS 1') + ' →</button>' +
          '</div>' +
          '<h3 style="font-size:1rem;margin:0.4rem 0 0;">' + escapeHtml(r.title) + '</h3>' +
          '</div>' +
          '</div>' +
          '<div class="role-pills">' + pillsHtml + '</div>' +
          '<div class="role-deliverables">' +
          '<span style="font-size:0.76rem;font-weight:700;color:var(--text-muted);">Đầu ra:</span>' +
          delivHtml +
          '</div>' +
          '</div>'
        );
      }).join('');
    }

    const modesEl = document.getElementById('archModesGrid');
    if (modesEl) {
      modesEl.innerHTML = DATA.architecture.modes.map(function (m, idx) {
        const badgeCls = idx === 0 ? 'badge-safe' : 'badge-primary';
        const pts = m.points.map(function (pt) {
          return '<li>' + escapeHtml(pt) + '</li>';
        }).join('');
        return (
          '<div class="mode-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.35rem;">' +
          '<h3 style="font-size:0.96rem;margin:0;">' + escapeHtml(m.name) + '</h3>' +
          '<span class="badge ' + badgeCls + '">' + escapeHtml(m.badge) + '</span>' +
          '</div>' +
          '<ul>' + pts + '</ul>' +
          '</div>'
        );
      }).join('');
    }

    const chipsEl = document.getElementById('orientationChips');
    if (chipsEl) {
      chipsEl.innerHTML = DATA.projectInfo.orientations.map(function (o) {
        return '<span class="badge badge-neutral">' + escapeHtml(o) + '</span>';
      }).join('');
    }

    // 5 Vũ khí Nâng trình Giải Nhất (V1.0 PA A → V2.0 PA A+B)
    const proEl = document.getElementById('proUpgradesGrid');
    if (proEl && DATA.proUpgrades) {
      proEl.innerHTML = DATA.proUpgrades.map(function (u) {
        const isV2 = u.ver.indexOf('V2.0') !== -1;
        return (
          '<div class="pro-pill' + (isV2 ? ' pro-v2' : '') + '">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<span style="font-size:1.2rem;">' + u.icon + '</span>' +
          '<span class="pro-ver">' + escapeHtml(u.ver) + '</span>' +
          '</div>' +
          '<strong style="font-size:0.83rem;">' + escapeHtml(u.title) + '</strong>' +
          '<span class="pro-desc">' + escapeHtml(u.desc) + '</span>' +
          '</div>'
        );
      }).join('');
    }

    // 5 Tiêu chí chấm điểm STEM chính thức theo KH 132/KH-THCSLHP
    const r132El = document.getElementById('stemRubric132Grid');
    if (r132El && DATA.stemRubric132) {
      const topColors = ['#2563eb', '#7c3aed', '#059669', '#d97706', '#0284c7'];
      r132El.innerHTML = DATA.stemRubric132.map(function (it, idx) {
        return (
          '<div class="rubric132-pill" style="border-top-color:' + topColors[idx % topColors.length] + ';">' +
          '<div class="rubric132-pct" style="color:' + topColors[idx % topColors.length] + ';">' + escapeHtml(it.code) + '</div>' +
          '<div class="rubric132-name">' + escapeHtml(it.name) + '</div>' +
          '<div class="rubric132-how">' + escapeHtml(it.how) + '</div>' +
          '</div>'
        );
      }).join('');
    }

    // Lộ trình Mở rộng & Hướng phát triển 3 Cấp độ
    const expEl = document.getElementById('expansionRoadmapGrid');
    if (expEl && DATA.expansionRoadmap) {
      expEl.innerHTML = DATA.expansionRoadmap.map(function (lv) {
        const pts = lv.points.map(function (p) { return '<li>' + escapeHtml(p) + '</li>'; }).join('');
        return (
          '<div class="expand-card" style="border-top-color:' + escapeHtml(lv.color) + ';">' +
          '<div style="display:flex;align-items:center;gap:0.45rem;">' +
          '<span style="font-size:1.35rem;">' + lv.icon + '</span>' +
          '<span style="font-size:0.73rem;font-weight:800;color:' + escapeHtml(lv.color) + ';">' + escapeHtml(lv.level) + '</span>' +
          '</div>' +
          '<h3 style="font-size:0.95rem;margin:0;">' + escapeHtml(lv.title) + '</h3>' +
          '<ul>' + pts + '</ul>' +
          '<div class="expand-foot">⏱ ' + escapeHtml(lv.readyWhen) + '</div>' +
          '</div>'
        );
      }).join('');
    }

    const msStrip = document.getElementById('milestonesStrip');
    if (msStrip) {
      const extraRow = {
        displayDate: '08–12/01',
        label: 'Chấm Vòng loại',
        detail: 'BGK sơ khảo 02 thuyết minh & test sản phẩm Offline.',
        hot: false
      };
      const rows = [
        Object.assign({ hot: false }, DATA.milestones[0]),
        Object.assign({ hot: true }, DATA.milestones[1]),
        extraRow,
        Object.assign({ hot: false }, DATA.milestones[2]),
        Object.assign({ hot: true }, DATA.milestones[3]),
        Object.assign({ hot: true }, DATA.milestones[4]),
        Object.assign({ hot: true }, DATA.milestones[5])
      ];
      msStrip.innerHTML = rows.map(function (r) {
        return (
          '<div class="ms-pill' + (r.hot ? ' ms-hot' : '') + '">' +
          '<div class="ms-date">' + escapeHtml(r.displayDate) + '</div>' +
          '<div class="ms-title">' + escapeHtml(r.label) + '</div>' +
          '<div class="ms-desc">' + escapeHtml(r.detail) + '</div>' +
          '</div>'
        );
      }).join('');
    }

    const libGrid = document.getElementById('libraryGrid');
    if (libGrid) {
      libGrid.innerHTML = DATA.library.map(function (item) {
        let linksHtml = '';
        if (item.localPath) {
          linksHtml += '<a class="link-pill" href="' + escapeHtml(item.localPath) + '" target="_blank" rel="noopener">Tóm tắt (.md)</a>';
        }
        if (item.localPdf) {
          linksHtml += '<a class="link-pill" href="' + escapeHtml(item.localPdf) + '" target="_blank" rel="noopener">PDF gốc</a>';
        }
        item.links.forEach(function (lk) {
          linksHtml += '<a class="link-pill" href="' + escapeHtml(lk.url) + '" target="_blank" rel="noopener">' + escapeHtml(lk.label) + ' ↗</a>';
        });
        return (
          '<article class="lib-card">' +
          '<div>' +
          '<span class="badge badge-primary" style="margin-bottom:0.35rem;">' + escapeHtml(item.category) + '</span>' +
          '<h3 style="font-size:0.95rem;">' + escapeHtml(item.title) + '</h3>' +
          '<div class="lib-author">' + escapeHtml(item.author) + '</div>' +
          '<p class="lib-summary">' + escapeHtml(item.summary) + '</p>' +
          '</div>' +
          '<div class="lib-links">' + linksHtml + '</div>' +
          '</article>'
        );
      }).join('');
    }
  }

  /* ---------- TAB 2: LỘ TRÌNH 11 TUẦN & ĐẾM NGƯỢC ---------- */
  let currentWeekFilter = 'all';

  function renderCountdowns() {
    const grid = document.getElementById('countdownGrid');
    if (!grid) return;
    const featured = DATA.milestones.filter(function (m) { return m.featured; });
    const now = Date.now();

    grid.innerHTML = featured.map(function (m) {
      const target = new Date(m.dateISO).getTime();
      const diff = target - now;
      let clockStr = 'Đã qua mốc';
      let urgent = false;
      if (diff > 0) {
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const min = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        clockStr = d + 'n ' + String(h).padStart(2, '0') + ':' + String(min).padStart(2, '0') + ':' + String(s).padStart(2, '0');
        if (d <= 7) urgent = true;
      }
      return (
        '<div class="countdown-card' + (urgent ? ' urgent' : '') + '">' +
        '<div class="countdown-label">' + escapeHtml(m.label) + '</div>' +
        '<div class="countdown-date">' + escapeHtml(m.displayDate) + '</div>' +
        '<div class="countdown-clock">' + escapeHtml(clockStr) + '</div>' +
        '</div>'
      );
    }).join('');
  }

  function weekModeBadge(mode, label) {
    if (mode === 'light') return '<span class="badge badge-warn">' + escapeHtml(label) + '</span>';
    if (mode === 'deadline') return '<span class="badge badge-danger">' + escapeHtml(label) + '</span>';
    if (mode === 'd2') return '<span class="badge badge-purple">' + escapeHtml(label) + '</span>';
    if (mode === 'holiday') return '<span class="badge badge-safe">' + escapeHtml(label) + '</span>';
    return '<span class="badge badge-primary">' + escapeHtml(label) + '</span>';
  }

  function applyRoleFilterUI() {
    const container = document.getElementById('roadmapContainer');
    const bar = document.getElementById('roleFilterBar');
    if (container) {
      container.classList.remove('role-view-hs1', 'role-view-hs2');
      if (state.roleFilter === 'hs1') container.classList.add('role-view-hs1');
      if (state.roleFilter === 'hs2') container.classList.add('role-view-hs2');
    }
    if (bar) {
      bar.querySelectorAll('[data-rfilter]').forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-rfilter') === state.roleFilter);
      });
    }
  }

  function renderRoadmap() {
    const container = document.getElementById('roadmapContainer');
    if (!container) return;

    const filtered = DATA.roadmap.filter(function (wk) {
      if (currentWeekFilter === 'phase1') return wk.week <= 4;
      if (currentWeekFilter === 'phase2') return wk.week === 5;
      if (currentWeekFilter === 'phase3') return wk.week >= 6;
      return true;
    });

    container.innerHTML = filtered.map(function (wk) {
      let doneCount = 0;
      wk.checklist.forEach(function (_, idx) {
        if (state.weekChecks['w' + wk.week + '_' + idx]) doneCount++;
      });
      const isCollapsed = !!state.collapsedWeeks['w' + wk.week];

      const agendaHtml = wk.mentorSession.agenda.map(function (a) {
        return '<li>' + escapeHtml(a) + '</li>';
      }).join('');

      const dailyRows = wk.dailySchedule.map(function (d) {
        return (
          '<tr>' +
          '<td data-label="Ngày"><strong>' + escapeHtml(d.day) + '</strong></td>' +
          '<td class="col-hs1" data-label="HS 1 (AI • EN • Thẻ bài)">' + escapeHtml(d.hs1) + '</td>' +
          '<td class="col-hs2" data-label="HS 2 (Code Scratch • Test)">' + escapeHtml(d.hs2) + '</td>' +
          '</tr>'
        );
      }).join('');

      const checksHtml = wk.checklist.map(function (c, idx) {
        const key = 'w' + wk.week + '_' + idx;
        const checked = !!state.weekChecks[key];
        return (
          '<label class="check-item' + (checked ? ' done' : '') + '">' +
          '<input type="checkbox" data-wcheck="' + key + '"' + (checked ? ' checked' : '') + ' />' +
          '<span>' + escapeHtml(c) + '</span>' +
          '</label>'
        );
      }).join('');

      const outputHtml = wk.output
        ? '<div class="week-output-bar"><span>Kết quả mong đợi tuần ' + wk.week + ':</span> ' + escapeHtml(wk.output) + '</div>'
        : '';

      return (
        '<article class="week-card' + (isCollapsed ? ' collapsed' : '') + '" data-week-id="' + wk.week + '">' +
        '<div class="week-head" data-toggle-week="' + wk.week + '">' +
        '<div class="week-head-left">' +
        '<span class="badge badge-neutral">Tuần ' + wk.week + ' • ' + escapeHtml(wk.dateRange) + '</span>' +
        weekModeBadge(wk.mode, wk.modeLabel) +
        '<strong style="font-size:0.96rem;">' + escapeHtml(wk.title) + '</strong>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:0.5rem;">' +
        '<span class="badge ' + (doneCount === wk.checklist.length ? 'badge-safe' : 'badge-neutral') + '">' +
        doneCount + '/' + wk.checklist.length + ' xong</span>' +
        '<span style="font-size:0.82rem;color:var(--text-muted);">' + (isCollapsed ? 'Mở ▾' : 'Thu ▴') + '</span>' +
        '</div>' +
        '</div>' +
        '<div class="week-body">' +
        outputHtml +
        '<div class="mentor-box">' +
        '<h4>1 Buổi gặp GVHD: ' + escapeHtml(wk.mentorSession.time) + '</h4>' +
        '<ul>' + agendaHtml + '</ul>' +
        '</div>' +
        '<div class="table-wrap">' +
        '<table class="data-table mobile-stack">' +
        '<thead><tr><th>Ngày</th><th class="col-hs1"><span class="role-tag-hs1">HS 1</span> AI • EN • Thẻ bài</th><th class="col-hs2"><span class="role-tag-hs2">HS 2</span> Code Scratch • PWA • Test</th></tr></thead>' +
        '<tbody>' + dailyRows + '</tbody>' +
        '</table>' +
        '</div>' +
        '<div class="check-list">' + checksHtml + '</div>' +
        '</div>' +
        '</article>'
      );
    }).join('');
    applyRoleFilterUI();
  }

  /* ---------- TAB 3: LAB ML4K, 90 CÂU & TEST SET 30 CÂU ---------- */
  let currentLabelFilter = 'ALL';
  let currentDatasetQuery = '';

  function getFilteredDataset() {
    const q = currentDatasetQuery.trim().toLowerCase();
    return DATA.dataset90.filter(function (row) {
      if (currentLabelFilter !== 'ALL' && row.label !== currentLabelFilter) return false;
      if (!q) return true;
      return (
        row.id.toLowerCase().indexOf(q) !== -1 ||
        row.vi.toLowerCase().indexOf(q) !== -1 ||
        row.en.toLowerCase().indexOf(q) !== -1 ||
        row.label.toLowerCase().indexOf(q) !== -1
      );
    });
  }

  function renderDataset90() {
    const tbody = document.getElementById('datasetTableBody');
    const badge = document.getElementById('datasetCountBadge');
    if (!tbody) return;
    const rows = getFilteredDataset();
    if (badge) badge.textContent = 'Hiển thị: ' + rows.length + ' / ' + DATA.dataset90.length + ' câu';

    if (rows.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:1.25rem;">Không tìm thấy câu nào phù hợp từ khóa.</td></tr>';
      return;
    }

    tbody.innerHTML = rows.map(function (r) {
      return (
        '<tr>' +
        '<td data-label="Mã"><strong>' + escapeHtml(r.id) + '</strong></td>' +
        '<td data-label="Nhãn ML4K"><span class="badge ' + labelBadgeClass(r.label) + '">' + escapeHtml(r.label) + '</span></td>' +
        '<td data-label="Tiếng Việt (VN)">' + escapeHtml(r.vi) + '</td>' +
        '<td data-label="Tiếng Anh (EN)">' + escapeHtml(r.en) + '</td>' +
        '<td data-label="Sao chép nhanh">' +
        '<div class="action-btns">' +
        '<button type="button" class="btn btn-sm" data-copy-id="' + escapeHtml(r.id) + '" data-copy-lang="vi">Copy VN</button>' +
        '<button type="button" class="btn btn-sm" data-copy-id="' + escapeHtml(r.id) + '" data-copy-lang="en">Copy EN</button>' +
        '<button type="button" class="btn btn-sm" data-copy-id="' + escapeHtml(r.id) + '" data-copy-lang="bi">Song ngữ</button>' +
        '</div>' +
        '</td>' +
        '</tr>'
      );
    }).join('');
  }

  function evaluateTestRow(trueLabel, entry) {
    if (!entry || !entry.pred) {
      return { status: 'pending', isRightLabel: false, text: 'Chưa test', badge: 'badge-neutral' };
    }
    const isRightLabel = entry.pred === trueLabel;
    const rawConf = entry.conf;
    if (rawConf === '' || rawConf == null || isNaN(Number(rawConf))) {
      return {
        status: 'incomplete',
        isRightLabel: isRightLabel,
        text: 'Thiếu % Conf',
        badge: 'badge-neutral'
      };
    }
    const conf = Number(rawConf);
    if (conf < 60) {
      return {
        status: 'low_conf',
        isRightLabel: isRightLabel,
        text: isRightLabel ? 'Cảnh báo <60% (Đúng nhãn)' : 'Cảnh báo <60% (Sai nhãn)',
        badge: 'badge-warn'
      };
    }
    if (isRightLabel) {
      return { status: 'pass', isRightLabel: true, text: 'ĐẠT (≥60%)', badge: 'badge-safe' };
    }
    return { status: 'fail', isRightLabel: false, text: 'SAI NHÃN', badge: 'badge-danger' };
  }

  function updateTestSetStats() {
    let tested = 0;
    let strictPass = 0;
    let rawRight = 0;
    let lowConf = 0;
    const perLabel = {
      An_toan: { total: 0, tested: 0, strict: 0 },
      Lua_dao_Tai_chinh: { total: 0, tested: 0, strict: 0 },
      Lua_dao_Game_Link: { total: 0, tested: 0, strict: 0 }
    };

    DATA.testSet30.forEach(function (item) {
      perLabel[item.trueLabel].total++;
      const entry = state.testSetResults[item.id];
      const ev = evaluateTestRow(item.trueLabel, entry);
      if (ev.status === 'pass' || ev.status === 'fail' || ev.status === 'low_conf') {
        tested++;
        perLabel[item.trueLabel].tested++;
        if (ev.isRightLabel) rawRight++;
        if (ev.status === 'pass') {
          strictPass++;
          perLabel[item.trueLabel].strict++;
        }
        if (ev.status === 'low_conf') lowConf++;
      }
      const badgeEl = document.getElementById('testStatus_' + item.id);
      if (badgeEl) {
        badgeEl.className = 'badge ' + ev.badge;
        badgeEl.textContent = ev.text;
      }
    });

    const strictPct = tested > 0 ? ((strictPass / tested) * 100).toFixed(1) + '%' : '0.0%';
    const rawPct = tested > 0 ? ((rawRight / tested) * 100).toFixed(1) + '%' : '0.0%';

    const elTested = document.getElementById('kpiTested');
    const elStrict = document.getElementById('kpiStrictAcc');
    const elRaw = document.getElementById('kpiRawAcc');
    const elLow = document.getElementById('kpiLowConf');
    if (elTested) elTested.textContent = tested + ' / ' + DATA.testSet30.length;
    if (elStrict) elStrict.textContent = strictPct;
    if (elRaw) elRaw.textContent = rawPct;
    if (elLow) elLow.textContent = String(lowConf);

    const bd = document.getElementById('testLabelBreakdown');
    if (bd) {
      bd.innerHTML = ['An_toan', 'Lua_dao_Tai_chinh', 'Lua_dao_Game_Link'].map(function (lbl) {
        const s = perLabel[lbl];
        const p = s.tested > 0 ? Math.round((s.strict / s.tested) * 100) + '%' : '—';
        return '<span class="badge ' + labelBadgeClass(lbl) + '">' + lbl + ': ' + s.strict + '/' + s.tested + ' đạt (' + p + ')</span>';
      }).join('');
    }

    // Tự động tính Ma trận nhầm lẫn 3x3 (ở ngưỡng 60%) & Đối chứng 3 ngưỡng 50% - 60% - 70%
    const labels = ['An_toan', 'Lua_dao_Tai_chinh', 'Lua_dao_Game_Link'];
    const shortLbl = { An_toan: 'An_toan', Lua_dao_Tai_chinh: 'Tai_chinh', Lua_dao_Game_Link: 'Game_Link' };
    const cm = {};
    labels.forEach(function (t) {
      cm[t] = { An_toan: 0, Lua_dao_Tai_chinh: 0, Lua_dao_Game_Link: 0, low: 0 };
    });

    const thresholds = [50, 60, 70];
    const thrStats = thresholds.map(function (th) {
      return { th: th, pass: 0, falsePass: 0, low: 0 };
    });

    DATA.testSet30.forEach(function (item) {
      const e = state.testSetResults[item.id];
      if (!e || !e.pred || e.conf === '' || e.conf == null || isNaN(Number(e.conf))) return;
      const conf = Number(e.conf);
      if (conf < 60) cm[item.trueLabel].low++;
      else cm[item.trueLabel][e.pred]++;

      thrStats.forEach(function (st) {
        if (conf < st.th) st.low++;
        else if (e.pred === item.trueLabel) st.pass++;
        else st.falsePass++;
      });
    });

    const cmBody = document.getElementById('confusionMatrixBody');
    if (cmBody) {
      let maxErr = 0;
      let maxErrPair = '';
      cmBody.innerHTML = labels.map(function (t) {
        const row = cm[t];
        const cells = labels.map(function (p) {
          const v = row[p];
          if (t !== p && v > maxErr) {
            maxErr = v;
            maxErrPair = shortLbl[t] + ' → ' + shortLbl[p];
          }
          const cls = t === p ? (v > 0 ? 'cm-diag' : '') : (v > 0 ? 'cm-err' : '');
          return '<td class="' + cls + '">' + v + '</td>';
        }).join('');
        const lowCls = row.low > 0 ? 'cm-warn' : '';
        return '<tr><th>' + shortLbl[t] + '</th>' + cells + '<td class="' + lowCls + '">' + row.low + '</td></tr>';
      }).join('');

      const hintEl = document.getElementById('cmDiagnosticHint');
      if (hintEl) {
        if (tested === 0) {
          hintEl.textContent = 'Nhập kết quả Test Set bên dưới để tự động sinh Ma trận 3×3 & chẩn đoán lỗi AI.';
        } else if (maxErr > 0) {
          hintEl.innerHTML = '<strong>Chẩn đoán nhanh:</strong> AI nhầm nhiều nhất ở cặp <strong>' + escapeHtml(maxErrPair) + '</strong> (' + maxErr + ' câu) → cần bổ sung câu huấn luyện phân biệt cặp này ở bản V2.0.';
        } else {
          hintEl.innerHTML = '<strong style="color:var(--safe);">Tuyệt vời!</strong> Chưa có câu nào bị phán sai nhãn ở ngưỡng ≥ 60%.';
        }
      }
    }

    const tcBody = document.getElementById('thresholdCompareBody');
    if (tcBody) {
      tcBody.innerHTML = thrStats.map(function (st) {
        const pctPass = tested > 0 ? Math.round((st.pass / tested) * 100) + '%' : '—';
        const pctFalse = tested > 0 ? Math.round((st.falsePass / tested) * 100) + '%' : '—';
        const pctLow = tested > 0 ? Math.round((st.low / tested) * 100) + '%' : '—';
        const cls = st.th === 60 ? 'thr-highlight' : '';
        return (
          '<tr class="' + cls + '">' +
          '<td>' + st.th + '%' + (st.th === 60 ? ' ★' : '') + '</td>' +
          '<td class="' + (st.pass > 0 ? 'cm-diag' : '') + '">' + st.pass + ' (' + pctPass + ')</td>' +
          '<td class="' + (st.falsePass > 0 ? 'cm-err' : '') + '">' + st.falsePass + ' (' + pctFalse + ')</td>' +
          '<td class="' + (st.low > 0 ? 'cm-warn' : '') + '">' + st.low + ' (' + pctLow + ')</td>' +
          '</tr>'
        );
      }).join('');
    }
  }

  function renderTestSet30() {
    const tbody = document.getElementById('testSetTableBody');
    if (!tbody) return;
    tbody.innerHTML = DATA.testSet30.map(function (item) {
      const entry = state.testSetResults[item.id] || { pred: '', conf: '' };
      const ev = evaluateTestRow(item.trueLabel, entry);
      return (
        '<tr>' +
        '<td data-label="Mã"><strong>' + escapeHtml(item.id) + '</strong>' +
        '<div class="action-btns" style="margin-top:0.35rem;">' +
        '<button type="button" class="btn btn-sm" data-copy-test="' + escapeHtml(item.id) + '" data-test-lang="vi">Copy VN</button>' +
        '<button type="button" class="btn btn-sm" data-copy-test="' + escapeHtml(item.id) + '" data-test-lang="en">Copy EN</button>' +
        '</div></td>' +
        '<td data-label="Câu kiểm thử (VN / EN)"><div><strong>VN:</strong> ' + escapeHtml(item.vi) + '</div>' +
        '<div style="color:var(--text-muted);font-size:0.84rem;margin-top:0.2rem;"><strong>EN:</strong> ' + escapeHtml(item.en) + '</div></td>' +
        '<td data-label="Nhãn thật"><span class="badge ' + labelBadgeClass(item.trueLabel) + '">' + escapeHtml(item.trueLabel) + '</span></td>' +
        '<td data-label="AI dự đoán">' +
        '<select data-test-pred="' + escapeHtml(item.id) + '">' +
        '<option value="">-- Chưa chọn --</option>' +
        '<option value="An_toan"' + (entry.pred === 'An_toan' ? ' selected' : '') + '>An_toan</option>' +
        '<option value="Lua_dao_Tai_chinh"' + (entry.pred === 'Lua_dao_Tai_chinh' ? ' selected' : '') + '>Lua_dao_Tai_chinh</option>' +
        '<option value="Lua_dao_Game_Link"' + (entry.pred === 'Lua_dao_Game_Link' ? ' selected' : '') + '>Lua_dao_Game_Link</option>' +
        '</select>' +
        '</td>' +
        '<td data-label="Confidence (%)">' +
        '<input type="number" min="0" max="100" step="1" placeholder="0–100" data-test-conf="' + escapeHtml(item.id) + '" value="' + escapeHtml(entry.conf) + '" />' +
        '</td>' +
        '<td data-label="Đánh giá"><span id="testStatus_' + escapeHtml(item.id) + '" class="badge ' + ev.badge + '">' + escapeHtml(ev.text) + '</span></td>' +
        '</tr>'
      );
    }).join('');
    updateTestSetStats();
  }

  /* ---------- TAB 4: SCRATCH BLUEPRINT, OFFLINE & 5 HĐ STEM ---------- */
  let activeScreenId = 'mo_Menu';

  function getScreenWireframeSvg(screenId) {
    if (screenId === 'mo_Menu') {
      return '<svg class="wireframe-svg" viewBox="0 0 220 132" xmlns="http://www.w3.org/2000/svg">' +
        '<rect width="220" height="132" fill="#eff6ff"/>' +
        '<rect x="30" y="10" width="160" height="24" rx="8" fill="#1d4ed8"/><text x="110" y="26" text-anchor="middle" font-size="8.6" font-weight="700" fill="#fff">🛡️ CHẨN ĐOÁN TIN NHẮN LỪA ĐẢO</text>' +
        '<rect x="20" y="45" width="180" height="23" rx="6" fill="#2563eb"/><text x="110" y="60" text-anchor="middle" font-size="8.8" font-weight="700" fill="#fff">🩺 Quét Tin Nhắn Thật (AI + TTS)</text>' +
        '<rect x="20" y="74" width="180" height="23" rx="6" fill="#059669"/><text x="110" y="89" text-anchor="middle" font-size="8.8" font-weight="700" fill="#fff">💻 Kiểm Tra Offline (20 Hồ Sơ C01–C20)</text>' +
        '<rect x="52" y="103" width="116" height="19" rx="5" fill="#e2e8f0"/><text x="110" y="116" text-anchor="middle" font-size="8.2" font-weight="700" fill="#334155">📖 Cẩm nang 2 Phải–4 Không</text>' +
        '</svg>';
    }
    if (screenId === 'mo_HuongDan') {
      return '<svg class="wireframe-svg" viewBox="0 0 220 132" xmlns="http://www.w3.org/2000/svg">' +
        '<rect width="220" height="132" fill="#f8fafc"/>' +
        '<rect x="14" y="10" width="192" height="84" rx="8" fill="#fff" stroke="#cbd5e1"/>' +
        '<text x="110" y="27" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1d4ed8">CẨM NANG XỬ LÝ KHẨN CẤP</text>' +
        '<rect x="24" y="36" width="172" height="12" rx="3" fill="#eff6ff"/><text x="30" y="45" font-size="7.8" fill="#1e40af">1. Dán tin Zalo/SMS lạ (hoặc mã C01–C20)</text>' +
        '<rect x="24" y="54" width="172" height="12" rx="3" fill="#fef2f2"/><text x="30" y="63" font-size="7.8" fill="#b91c1c">2. Xem Dấu hiệu đỏ &amp; nghe đọc cảnh báo</text>' +
        '<rect x="24" y="72" width="172" height="12" rx="3" fill="#ecfdf5"/><text x="30" y="81" font-size="7.8" fill="#047857">3. Dưới 60% → Dừng &amp; gọi người thân!</text>' +
        '<rect x="24" y="102" width="76" height="20" rx="5" fill="#e2e8f0"/><text x="62" y="115" text-anchor="middle" font-size="8.2" font-weight="700" fill="#334155">← Trạm chính</text>' +
        '<rect x="118" y="102" width="78" height="20" rx="5" fill="#2563eb"/><text x="157" y="115" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fff">Quét ngay →</text>' +
        '</svg>';
    }
    if (screenId === 'mo_AI_Game') {
      return '<svg class="wireframe-svg" viewBox="0 0 220 132" xmlns="http://www.w3.org/2000/svg">' +
        '<rect width="220" height="132" fill="#f0f9ff"/>' +
        '<rect x="12" y="8" width="196" height="38" rx="7" fill="#fff" stroke="#93c5fd"/>' +
        '<text x="18" y="22" font-size="8" font-weight="700" fill="#0f172a">💬 Tin nhắn cần kiểm tra (Zalo / C07):</text>' +
        '<text x="18" y="36" font-size="7.6" fill="#475569">"Con cấp cứu, chuyển ngay 15 triệu..."</text>' +
        '<rect x="12" y="51" width="196" height="14" rx="7" fill="#e2e8f0"/><rect x="12" y="51" width="176" height="14" rx="7" fill="#dc2626"/>' +
        '<text x="110" y="61" text-anchor="middle" font-size="7.8" font-weight="700" fill="#fff">⚠️ NGUY HIỂM: Tài chính (91%)</text>' +
        '<rect x="12" y="71" width="196" height="24" rx="5" fill="#fef2f2" stroke="#fecaca"/>' +
        '<text x="18" y="86" font-size="7.6" font-weight="700" fill="#b91c1c">🚩 Dấu hiệu đỏ: [cấp cứu] + [chuyển ngay]</text>' +
        '<rect x="12" y="101" width="96" height="22" rx="5" fill="#2563eb"/><text x="60" y="115" text-anchor="middle" font-size="7.8" font-weight="700" fill="#fff">🔊 Đọc cảnh báo VN/EN</text>' +
        '<rect x="114" y="101" width="94" height="22" rx="5" fill="#059669"/><text x="161" y="115" text-anchor="middle" font-size="7.8" font-weight="700" fill="#fff">📷 Quét thẻ (V2.0)</text>' +
        '</svg>';
    }
    return '<svg class="wireframe-svg" viewBox="0 0 220 132" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="220" height="132" fill="#ecfdf5"/>' +
      '<circle cx="110" cy="36" r="20" fill="#059669"/><text x="110" y="42" text-anchor="middle" font-size="18">🛡️</text>' +
      '<text x="110" y="72" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">PHIẾU ĐÁNH GIÁ AN TOÀN SỐ</text>' +
      '<text x="110" y="88" text-anchor="middle" font-size="8.4" font-weight="700" fill="#047857">Đã quét 10 tin • Nhận diện chuẩn 90%</text>' +
      '<rect x="26" y="101" width="80" height="21" rx="5" fill="#2563eb"/><text x="66" y="114" text-anchor="middle" font-size="8" font-weight="700" fill="#fff">🔎 Quét tin mới</text>' +
      '<rect x="114" y="101" width="80" height="21" rx="5" fill="#e2e8f0"/><text x="154" y="114" text-anchor="middle" font-size="8" font-weight="700" fill="#334155">🏠 Trạm chính</text>' +
      '</svg>';
  }

  function renderScreenFlow() {
    const grid = document.getElementById('screenFlowGrid');
    const detail = document.getElementById('screenFlowDetail');
    if (!grid || !detail) return;

    grid.innerHTML = DATA.scratchBlueprint.screens.map(function (sc, idx) {
      const act = sc.id === activeScreenId;
      return (
        '<button type="button" class="flow-node' + (act ? ' active' : '') + '" data-screen-id="' + escapeHtml(sc.id) + '">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<span class="step-num" style="margin:0;">Màn ' + (idx + 1) + '</span>' +
        '<code>' + escapeHtml(sc.broadcast) + '</code>' +
        '</div>' +
        getScreenWireframeSvg(sc.id) +
        '<div style="font-weight:700;font-size:0.88rem;">' + escapeHtml(sc.title) + '</div>' +
        '</button>'
      );
    }).join('');

    const cur = DATA.scratchBlueprint.screens.find(function (s) { return s.id === activeScreenId; }) || DATA.scratchBlueprint.screens[0];
    detail.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.5rem;">' +
      '<h3 style="margin:0;font-size:1rem;">' + escapeHtml(cur.title) + '</h3>' +
      '<span class="badge badge-primary">Broadcast: ' + escapeHtml(cur.broadcast) + '</span>' +
      '</div>' +
      '<p style="margin-bottom:0.6rem;"><strong>Vai trò:</strong> ' + escapeHtml(cur.role) + '</p>' +
      '<div class="grid-2">' +
      '<div><strong>Nhân vật HIỆN (Show):</strong><ul style="margin:0.3rem 0 0;padding-left:1.1rem;">' +
      cur.spritesShow.map(function (x) { return '<li>' + escapeHtml(x) + '</li>'; }).join('') +
      '</ul></div>' +
      '<div><strong>Nhân vật ẨN (Hide &amp; stop scripts):</strong><ul style="margin:0.3rem 0 0;padding-left:1.1rem;">' +
      cur.spritesHide.map(function (x) { return '<li>' + escapeHtml(x) + '</li>'; }).join('') +
      '</ul></div>' +
      '</div>' +
      '<pre class="code-block" style="margin-top:0.75rem;">' + escapeHtml(cur.codeRule) + '</pre>';
  }

  function renderTab4() {
    renderScreenFlow();

    const nrBody = document.getElementById('namingRulesBody');
    if (nrBody) {
      nrBody.innerHTML = DATA.scratchBlueprint.namingRules.map(function (r) {
        return (
          '<tr>' +
          '<td data-label="Tiền tố"><code>' + escapeHtml(r.prefix) + '</code></td>' +
          '<td data-label="Loại đối tượng"><strong>' + escapeHtml(r.type) + '</strong></td>' +
          '<td data-label="Ví dụ chuẩn"><code>' + escapeHtml(r.examples) + '</code></td>' +
          '<td data-label="Nguyên tắc bắt buộc">' + escapeHtml(r.note) + '</td>' +
          '</tr>'
        );
      }).join('');
    }

    // Render Kho 4 Prompt mẫu Copy 1 chạm cho học sinh (Tab 4)
    const prGrid = document.getElementById('aiPromptsGrid');
    if (prGrid && DATA.aiPrompts) {
      prGrid.innerHTML = DATA.aiPrompts.map(function (p) {
        return (
          '<div class="prompt-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;flex-wrap:wrap;">' +
          '<span class="badge badge-primary">' + escapeHtml(p.badge) + '</span>' +
          '<button type="button" class="btn btn-primary btn-sm" data-copy-prompt="' + escapeHtml(p.id) + '">📋 Copy Prompt</button>' +
          '</div>' +
          '<h3 style="font-size:0.94rem;margin:0.1rem 0 0;">' + escapeHtml(p.title) + '</h3>' +
          '<div style="font-size:0.8rem;color:var(--text-muted);">' + escapeHtml(p.hint) + '</div>' +
          '<pre class="prompt-preview">' + escapeHtml(p.prompt) + '</pre>' +
          '</div>'
        );
      }).join('');
    }

    const twBox = document.getElementById('turbowarpChecklist');
    if (twBox) {
      twBox.innerHTML = DATA.scratchBlueprint.turbowarpSteps.map(function (st, idx) {
        const key = 'tw_' + idx;
        const checked = !!state.turbowarpChecks[key];
        return (
          '<label class="check-item' + (checked ? ' done' : '') + '">' +
          '<input type="checkbox" data-twcheck="' + key + '"' + (checked ? ' checked' : '') + ' />' +
          '<span><strong>Bước ' + (idx + 1) + ':</strong> ' + escapeHtml(st) + '</span>' +
          '</label>'
        );
      }).join('');
    }

    const stBox = document.getElementById('quickTestStickerBox');
    if (stBox) {
      const sk = DATA.scratchBlueprint.quickTestSticker;
      stBox.innerHTML =
        '<h4>' + escapeHtml(sk.title) + '</h4>' +
        '<div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:0.45rem;">' + escapeHtml(sk.subtitle) + '</div>' +
        '<ol>' + sk.steps.map(function (s) { return '<li>' + escapeHtml(s) + '</li>'; }).join('') + '</ol>';
    }

    // Bind meta fields
    const metaMap = {
      metaHs1: 'hs1',
      metaHs2: 'hs2',
      metaMentor: 'mentor',
      metaSurveyCount: 'surveyCount',
      metaPreScore: 'preScore',
      metaPostScore: 'postScore'
    };
    Object.keys(metaMap).forEach(function (domId) {
      const el = document.getElementById(domId);
      if (el) el.value = state.stemForm.meta[metaMap[domId]] || '';
    });

    const matEl = document.getElementById('stemMaterials');
    if (matEl) {
      matEl.value = state.stemForm.materials != null ? state.stemForm.materials : (DATA.scratchBlueprint.stemMaterialsDefault || '');
    }

    // Render 5 STEM activities form
    const actContainer = document.getElementById('stemActivitiesForm');
    if (actContainer) {
      actContainer.innerHTML = DATA.scratchBlueprint.stemActivitiesDefault.map(function (act) {
        const val = state.stemForm.activities[act.id] != null ? state.stemForm.activities[act.id] : '';
        return (
          '<div class="activity-box">' +
          '<label for="stem_' + escapeHtml(act.id) + '" style="display:block;font-weight:700;margin-bottom:0.25rem;">' + escapeHtml(act.title) + '</label>' +
          '<div class="activity-guide no-print">Gợi ý: ' + escapeHtml(act.guide) + '</div>' +
          '<textarea id="stem_' + escapeHtml(act.id) + '" data-stem-act="' + escapeHtml(act.id) + '" rows="5">' + escapeHtml(val) + '</textarea>' +
          '</div>'
        );
      }).join('');
    }

    // Pre/Post-test 10 questions reference (full A/B/C/D options)
    const ppEl = document.getElementById('prePostList');
    if (ppEl) {
      ppEl.innerHTML = DATA.scratchBlueprint.prePostQuestions.map(function (item) {
        const optsHtml = (item.options || []).map(function (op) {
          return '<div style="margin-left:0.9rem;color:var(--text-muted);">' + escapeHtml(op) + '</div>';
        }).join('');
        return (
          '<div style="padding:0.65rem 0;border-bottom:1px solid var(--border);font-size:0.89rem;">' +
          '<div style="margin-bottom:0.25rem;"><strong>' + escapeHtml(item.q) + '</strong></div>' +
          optsHtml +
          '<div style="color:var(--safe);margin-top:0.3rem;font-weight:600;">Đáp án chuẩn: ' + escapeHtml(item.correctKey || '') + '</div>' +
          '</div>'
        );
      }).join('');
    }
  }

  function buildStemReportTxt() {
    const m = state.stemForm.meta;
    const lines = [
      'BẢN THUYẾT MINH SẢN PHẨM DỰ THI STEM NĂM HỌC 2026 – 2027 (THEO KẾ HOẠCH 132/KH-THCSLHP)',
      'Tên sản phẩm: CÔNG CỤ CHẨN ĐOÁN TIN NHẮN LỪA ĐẢO (100% Scratch 3.0 + Machine Learning for Kids)',
      'Lĩnh vực dự thi: Lĩnh vực 3 — Ứng dụng AI & Năng lực số (kết hợp vật liệu tái chế)',
      'Đơn vị: Trường THCS Lê Hồng Phong, phường Hải Châu, TP. Đà Nẵng',
      'Hình thức nộp: 02 bản đen trắng đóng tập bấm góc (không cần in màu/bìa cứng) + ảnh quá trình tự làm',
      '========================================================================',
      'Học sinh 1 (Dữ liệu AI, Tiếng Anh, Thuyết minh): ' + (m.hs1 || '............................'),
      'Học sinh 2 (Lập trình Scratch, Giao diện, Kiểm thử): ' + (m.hs2 || '............................'),
      'Giáo viên hướng dẫn: ' + (m.mentor || '............................'),
      'Khảo sát Pre/Post-test: ' + (m.surveyCount || '... HS') + ' | Pre: ' + (m.preScore || '.../10') + ' -> Post: ' + (m.postScore || '.../10'),
      '========================================================================',
      '',
      'DANH MỤC NGUYÊN VẬT LIỆU & CHI PHÍ THỰC HIỆN (BẮT BUỘC THEO KH 132)',
      '------------------------------------------------------------------------',
      state.stemForm.materials || '(Chưa nhập bảng nguyên vật liệu & chi phí)',
      ''
    ];
    DATA.scratchBlueprint.stemActivitiesDefault.forEach(function (act) {
      lines.push(act.title.toUpperCase());
      lines.push('------------------------------------------------------------------------');
      lines.push(state.stemForm.activities[act.id] || '(Chưa nhập nội dung)');
      lines.push('');
    });
    return lines.join('\r\n');
  }

  /* ---------- TAB 5: ĐẤU TRƯỜNG BẢNG D2 (150p + 3 ĐỀ + 100 ĐIỂM KH 6073) ---------- */
  let d2Interval = null;
  let lastNotifiedStage = null;

  function getStageForSec(sec) {
    if (sec > 7200) return DATA.d2Arena.stages[0]; // 150p -> 120p (Chặng 1: 30p đầu)
    if (sec > 1800) return DATA.d2Arena.stages[1]; // 120p -> 30p (Chặng 2: 90p giữa)
    return DATA.d2Arena.stages[2];                 // 30p -> 0p (Chặng 3: 30p cuối)
  }

  function formatHMS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const hh = Math.floor(s / 3600);
    const mm = Math.floor((s % 3600) / 60);
    const ss = s % 60;
    return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0');
  }

  function updateD2TimerUI(checkStageAlert) {
    const rem = state.d2.timerRemaining;
    const disp = document.getElementById('d2TimerDisplay');
    const badge = document.getElementById('d2StageBadge');
    const tip = document.getElementById('d2StageTip');
    const s1 = document.getElementById('seg1');
    const s2 = document.getElementById('seg2');
    const s3 = document.getElementById('seg3');
    const snd = document.getElementById('btnTimerSound');

    const st = getStageForSec(rem);
    if (disp) {
      disp.textContent = formatHMS(rem);
      disp.className = 'timer-display' + (st.id === 's2' ? ' stage-2' : st.id === 's3' ? ' stage-3' : '');
    }
    if (badge) {
      badge.textContent = rem === 0 ? 'HẾT GIỜ 150 PHÚT — DỪNG CODE & NỘP BÀI!' : st.name;
      badge.className = 'badge ' + (st.id === 's1' ? 'badge-primary' : st.id === 's2' ? 'badge-warn' : 'badge-danger');
    }
    if (tip) {
      tip.innerHTML = '<strong>Mục tiêu chặng hiện tại:</strong> ' + escapeHtml(st.tips);
    }
    if (s1 && s2 && s3) {
      s1.className = 'stage-seg' + (st.id === 's1' ? ' active s1' : '');
      s2.className = 'stage-seg' + (st.id === 's2' ? ' active s2' : '');
      s3.className = 'stage-seg' + (st.id === 's3' ? ' active s3' : '');
    }
    if (snd) {
      snd.textContent = 'Âm báo: ' + (state.d2.soundOn ? 'BẬT' : 'TẮT');
    }

    if (checkStageAlert && lastNotifiedStage && lastNotifiedStage !== st.id) {
      playChime();
      showToast('Chuyển sang ' + st.name + '!');
    }
    lastNotifiedStage = st.id;
  }

  function startD2Timer() {
    if (d2Interval) return;
    if (state.d2.timerRemaining <= 0) state.d2.timerRemaining = 9000;
    lastNotifiedStage = getStageForSec(state.d2.timerRemaining).id;
    const btnStart = document.getElementById('btnTimerStart');
    if (btnStart) btnStart.textContent = 'Đang chạy...';
    d2Interval = setInterval(function () {
      state.d2.timerRemaining = Math.max(0, state.d2.timerRemaining - 1);
      updateD2TimerUI(true);
      if (state.d2.timerRemaining % 5 === 0 || state.d2.timerRemaining === 0) {
        saveState();
      }
      if (state.d2.timerRemaining === 0) {
        pauseD2Timer();
        playChime();
        showToast('Hết 150 phút thi Bảng D2! Kiểm tra lưu file nộp bài.');
      }
    }, 1000);
  }

  function pauseD2Timer() {
    if (d2Interval) {
      clearInterval(d2Interval);
      d2Interval = null;
    }
    const btnStart = document.getElementById('btnTimerStart');
    if (btnStart) btnStart.textContent = state.d2.timerRemaining < 9000 && state.d2.timerRemaining > 0 ? 'Tiếp tục' : 'Bắt đầu 150 phút';
    saveState();
  }

  function renderD2Exams() {
    const bar = document.getElementById('examSelectorBar');
    const box = document.getElementById('examDetailBox');
    const lbl = document.getElementById('activeExamRubricLabel');
    if (!bar || !box) return;

    bar.innerHTML = DATA.d2Arena.exams.map(function (ex, i) {
      const act = ex.id === state.d2.activeExam;
      return '<button type="button" class="filter-btn' + (act ? ' active' : '') + '" data-exam-id="' + escapeHtml(ex.id) + '">Đề ' + (i + 1) + ': ' + escapeHtml(ex.title.split(':')[1] || ex.title) + '</button>';
    }).join('');

    const cur = DATA.d2Arena.exams.find(function (e) { return e.id === state.d2.activeExam; }) || DATA.d2Arena.exams[0];
    if (lbl) lbl.textContent = cur.title;

    box.innerHTML =
      '<div style="border:1px solid var(--border);border-radius:var(--radius-sm);padding:1rem;background:var(--surface-alt);">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.5rem;">' +
      '<h3 style="margin:0;font-size:1.03rem;">' + escapeHtml(cur.title) + '</h3>' +
      '<span class="badge badge-purple">' + escapeHtml(cur.time) + '</span>' +
      '</div>' +
      '<p><strong>Bối cảnh đề bài:</strong> ' + escapeHtml(cur.context) + '</p>' +
      '<div class="grid-2">' +
      '<div><strong>Yêu cầu bắt buộc (ăn trọn 35đ Tính đúng):</strong><ul style="margin:0.35rem 0 0;padding-left:1.15rem;font-size:0.9rem;">' +
      cur.requirements.map(function (r) { return '<li style="margin-bottom:0.3rem;">' + escapeHtml(r) + '</li>'; }).join('') +
      '</ul></div>' +
      '<div><strong>Gợi ý mở rộng sáng tạo (ăn trọn 25đ Sáng tạo):</strong><ul style="margin:0.35rem 0 0;padding-left:1.15rem;font-size:0.9rem;">' +
      cur.creativeIdeas.map(function (r) { return '<li style="margin-bottom:0.3rem;">' + escapeHtml(r) + '</li>'; }).join('') +
      '</ul></div>' +
      '</div>' +
      '<div style="margin-top:0.75rem;padding:0.65rem 0.85rem;background:var(--surface);border:1px solid var(--border);border-radius:6px;font-size:0.86rem;">' +
      '<strong>Gợi ý dữ liệu nạp sẵn Offline (Lists):</strong> ' + escapeHtml(cur.offlineDataHint) +
      '</div>' +
      '</div>';
  }

  function updateRubricTotals() {
    const exId = state.d2.activeExam;
    const scMap = state.d2.scores[exId] || {};
    const groupTotals = {};
    let grand = 0;

    DATA.d2Arena.rubric6073.forEach(function (g) {
      let sum = 0;
      g.items.forEach(function (it) {
        const v = Number(scMap[it.id] || 0);
        if (!isNaN(v)) sum += Math.max(0, Math.min(it.max, v));
      });
      groupTotals[g.groupId] = sum;
      grand += sum;
      const gEl = document.getElementById('groupSum_' + g.groupId);
      if (gEl) gEl.textContent = sum + ' / ' + g.maxScore + ' điểm';
    });

    const elTotal = document.getElementById('rubricTotalScore');
    const elRank = document.getElementById('rubricRankBadge');
    const el12 = document.getElementById('rubricSub12');
    const el34 = document.getElementById('rubricSub34');
    if (elTotal) elTotal.textContent = grand + ' / 100';
    if (el12) el12.textContent = (groupTotals.c1 || 0) + '/35 • ' + (groupTotals.c2 || 0) + '/25';
    if (el34) el34.textContent = (groupTotals.c3 || 0) + '/25 • ' + (groupTotals.c4 || 0) + '/15';

    let rank = 'Chưa chấm';
    if (grand >= 90) rank = 'Xuất sắc (Sẵn sàng thi!)';
    else if (grand >= 75) rank = 'Khá tốt';
    else if (grand >= 60) rank = 'Đạt yêu cầu';
    else if (grand > 0) rank = 'Cần luyện thêm';
    if (elRank) elRank.textContent = rank;

    // Cập nhật thanh biểu đồ 4 tiêu chí KH 6073 (tổng 100%)
    ['c1', 'c2', 'c3', 'c4'].forEach(function (cid) {
      const seg = document.getElementById('sv' + cid.toUpperCase());
      if (seg) seg.style.width = (groupTotals[cid] || 0) + '%';
    });
  }

  function renderRubric() {
    const cont = document.getElementById('rubricContainer');
    const notesEl = document.getElementById('rubricNotes');
    if (!cont) return;
    const exId = state.d2.activeExam;
    const scMap = state.d2.scores[exId] || {};

    cont.innerHTML = DATA.d2Arena.rubric6073.map(function (g) {
      const rows = g.items.map(function (it) {
        const val = scMap[it.id] != null ? scMap[it.id] : 0;
        return (
          '<div class="rubric-row">' +
          '<div style="font-size:0.9rem;">' + escapeHtml(it.label) + ' <span style="color:var(--text-muted);font-size:0.82rem;">(Tối đa ' + it.max + 'đ)</span></div>' +
          '<div class="rubric-score-ctrl">' +
          '<button type="button" class="btn btn-sm" data-quick-score="' + it.id + '" data-val="0">0</button>' +
          '<button type="button" class="btn btn-sm" data-quick-score="' + it.id + '" data-val="' + Math.round(it.max / 2) + '">' + Math.round(it.max / 2) + '</button>' +
          '<button type="button" class="btn btn-sm" data-quick-score="' + it.id + '" data-val="' + it.max + '">' + it.max + '</button>' +
          '<input type="number" min="0" max="' + it.max + '" step="1" data-rubric-input="' + it.id + '" data-max="' + it.max + '" value="' + escapeHtml(val) + '" />' +
          '</div>' +
          '</div>'
        );
      }).join('');

      return (
        '<div class="rubric-group">' +
        '<div class="rubric-group-head">' +
        '<div><strong>' + escapeHtml(g.name) + '</strong><div style="font-size:0.8rem;color:var(--text-muted);">' + escapeHtml(g.sourceNote) + '</div></div>' +
        '<span class="badge badge-primary" id="groupSum_' + g.groupId + '">0 / ' + g.maxScore + ' điểm</span>' +
        '</div>' +
        rows +
        '</div>'
      );
    }).join('');

    if (notesEl) notesEl.value = state.d2.notes[exId] || '';
    updateRubricTotals();
  }

  /* ---------- Event Delegation & Bindings ---------- */
  function bindEvents() {
    // Tab switches
    document.querySelectorAll('.tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchTab(btn.getAttribute('data-tab'));
      });
    });

    // Theme toggle
    const btnTheme = document.getElementById('btnThemeToggle');
    if (btnTheme) {
      btnTheme.addEventListener('click', function () {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        applyTheme();
        saveState();
      });
    }

    // Export / Import Backup State JSON
    const btnExport = document.getElementById('btnExportState');
    if (btnExport) {
      btnExport.addEventListener('click', function () {
        const dt = new Date().toISOString().slice(0, 10);
        downloadFile('ChanDoanLuaDao_TienDo_' + dt + '.json', JSON.stringify(state, null, 2), 'application/json;charset=utf-8');
        showToast('Đã xuất file sao lưu tiến độ (.json)!');
      });
    }

    const inputImport = document.getElementById('inputImportState');
    if (inputImport) {
      inputImport.addEventListener('change', function (e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (ev) {
          try {
            const parsed = JSON.parse(String(ev.target.result || '').replace(/^\uFEFF/, ''));
            localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
            state = loadState();
            applyTheme();
            renderAll();
            switchTab(state.activeTab);
            showToast('Đã khôi phục toàn bộ tiến độ thành công!');
          } catch (err) {
            showToast('File sao lưu không hợp lệ!');
          }
        };
        reader.readAsText(file, 'utf-8');
        e.target.value = '';
      });
    }

    // Tab 1: 5-Step STEM Process clickable jump buttons
    document.querySelectorAll('[data-jump-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const targetTab = btn.getAttribute('data-jump-tab');
        const scrollId = btn.getAttribute('data-jump-scroll');
        if (targetTab) switchTab(targetTab);
        if (scrollId) {
          setTimeout(function () {
            const el = document.getElementById(scrollId);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 40);
        }
      });
    });

    // Tab 1 shortcut buttons -> Jump to Tab 2 or Tab 4 DIY guide
    const btnJumpDiy = document.getElementById('btnJumpToDiy');
    if (btnJumpDiy) {
      btnJumpDiy.addEventListener('click', function () {
        switchTab('tab-4');
        const target = document.getElementById('diy-cards-guide-card');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    const btnJumpRm = document.getElementById('btnJumpToRoadmap');
    if (btnJumpRm) {
      btnJumpRm.addEventListener('click', function () {
        state.roleFilter = 'both';
        applyRoleFilterUI();
        switchTab('tab-2');
      });
    }
    const rolesGrid = document.getElementById('studentRolesGrid');
    if (rolesGrid) {
      rolesGrid.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-filter-from-role]');
        if (!btn) return;
        state.roleFilter = btn.getAttribute('data-filter-from-role');
        applyRoleFilterUI();
        switchTab('tab-2');
        showToast('Đang lọc lịch riêng cho ' + (state.roleFilter === 'hs1' ? 'Học sinh 1' : 'Học sinh 2') + '!');
      });
    }

    // Tab 2: 3-Phase visual journey click -> sync with weekFilterBar
    const pjBar = document.getElementById('phaseJourneyBar');
    if (pjBar) {
      pjBar.addEventListener('click', function (e) {
        const node = e.target.closest('[data-wfilter-jump]');
        if (!node) return;
        const targetFilter = node.getAttribute('data-wfilter-jump');
        currentWeekFilter = currentWeekFilter === targetFilter ? 'all' : targetFilter;
        pjBar.querySelectorAll('.phase-node').forEach(function (n) {
          n.classList.toggle('active', n.getAttribute('data-wfilter-jump') === currentWeekFilter);
        });
        const wBar = document.getElementById('weekFilterBar');
        if (wBar) {
          wBar.querySelectorAll('.filter-btn').forEach(function (b) {
            b.classList.toggle('active', b.getAttribute('data-wfilter') === currentWeekFilter);
          });
        }
        renderRoadmap();
      });
    }

    // Tab 2: Role filter & Roadmap filters, expand/collapse, checkboxes
    const rfBar = document.getElementById('roleFilterBar');
    if (rfBar) {
      rfBar.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-rfilter]');
        if (!btn) return;
        state.roleFilter = btn.getAttribute('data-rfilter');
        saveState();
        applyRoleFilterUI();
      });
    }

    const wfBar = document.getElementById('weekFilterBar');
    if (wfBar) {
      wfBar.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-wfilter]');
        if (!btn) return;
        currentWeekFilter = btn.getAttribute('data-wfilter');
        wfBar.querySelectorAll('.filter-btn').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        renderRoadmap();
      });
    }

    const btnExp = document.getElementById('btnExpandAllWeeks');
    if (btnExp) {
      btnExp.addEventListener('click', function () {
        state.collapsedWeeks = {};
        saveState();
        renderRoadmap();
      });
    }

    const btnCol = document.getElementById('btnCollapseAllWeeks');
    if (btnCol) {
      btnCol.addEventListener('click', function () {
        DATA.roadmap.forEach(function (wk) { state.collapsedWeeks['w' + wk.week] = true; });
        saveState();
        renderRoadmap();
      });
    }

    const rmCont = document.getElementById('roadmapContainer');
    if (rmCont) {
      rmCont.addEventListener('click', function (e) {
        const head = e.target.closest('[data-toggle-week]');
        if (head) {
          const wId = head.getAttribute('data-toggle-week');
          state.collapsedWeeks['w' + wId] = !state.collapsedWeeks['w' + wId];
          saveState();
          renderRoadmap();
        }
      });
      rmCont.addEventListener('change', function (e) {
        const cb = e.target.closest('[data-wcheck]');
        if (!cb) return;
        const key = cb.getAttribute('data-wcheck');
        state.weekChecks[key] = cb.checked;
        saveState();
        renderRoadmap();
      });
    }

    // Tab 3: Dataset filter, search, copy, export
    const lfBar = document.getElementById('labelFilterBar');
    if (lfBar) {
      lfBar.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-lfilter]');
        if (!btn) return;
        currentLabelFilter = btn.getAttribute('data-lfilter');
        lfBar.querySelectorAll('.filter-btn').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        renderDataset90();
      });
    }

    const dsSearch = document.getElementById('datasetSearch');
    if (dsSearch) {
      dsSearch.addEventListener('input', function () {
        currentDatasetQuery = dsSearch.value;
        renderDataset90();
      });
    }

    const dsBody = document.getElementById('datasetTableBody');
    if (dsBody) {
      dsBody.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-copy-id]');
        if (!btn) return;
        const id = btn.getAttribute('data-copy-id');
        const lang = btn.getAttribute('data-copy-lang');
        const item = DATA.dataset90.find(function (x) { return x.id === id; });
        if (!item) return;
        const txt = lang === 'vi' ? item.vi : lang === 'en' ? item.en : item.vi + ' | ' + item.en;
        copyText(txt, 'Đã copy câu ' + id + ' (' + lang.toUpperCase() + ')!');
      });
    }

    function copyCurrentGroup(lang) {
      const rows = getFilteredDataset();
      if (!rows.length) { showToast('Không có câu nào trong bộ lọc hiện tại.'); return; }
      const text = rows.map(function (r) {
        return lang === 'vi' ? r.vi : lang === 'en' ? r.en : r.vi + ' | ' + r.en;
      }).join('\n');
      copyText(text, 'Đã copy ' + rows.length + ' câu (' + lang.toUpperCase() + ')!');
    }

    const bCGVi = document.getElementById('btnCopyGroupVI');
    const bCGEn = document.getElementById('btnCopyGroupEN');
    const bCGBi = document.getElementById('btnCopyGroupBI');
    const bExDs = document.getElementById('btnExportDatasetTxt');
    if (bCGVi) bCGVi.addEventListener('click', function () { copyCurrentGroup('vi'); });
    if (bCGEn) bCGEn.addEventListener('click', function () { copyCurrentGroup('en'); });
    if (bCGBi) bCGBi.addEventListener('click', function () { copyCurrentGroup('bi'); });
    if (bExDs) {
      bExDs.addEventListener('click', function () {
        const rows = getFilteredDataset();
        const out = rows.map(function (r) {
          return r.id + '\t' + r.label + '\t' + r.vi + '\t' + r.en;
        }).join('\r\n');
        downloadFile('BoDuLieu_ML4K_' + currentLabelFilter + '.txt', 'ID\tLabel\tVietnamese\tEnglish\r\n' + out);
        showToast('Đã tải file dữ liệu ' + rows.length + ' câu!');
      });
    }

    // Tab 3: Test Set 30 interactions
    const tsBody = document.getElementById('testSetTableBody');
    if (tsBody) {
      tsBody.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-copy-test]');
        if (!btn) return;
        const id = btn.getAttribute('data-copy-test');
        const lang = btn.getAttribute('data-test-lang') || 'vi';
        const item = DATA.testSet30.find(function (x) { return x.id === id; });
        if (item) {
          const text = lang === 'en' ? item.en : item.vi;
          copyText(text, 'Đã copy câu Test ' + id + ' (' + lang.toUpperCase() + ')!');
        }
      });

      tsBody.addEventListener('change', function (e) {
        const sel = e.target.closest('[data-test-pred]');
        if (sel) {
          const id = sel.getAttribute('data-test-pred');
          if (!state.testSetResults[id]) state.testSetResults[id] = { pred: '', conf: '' };
          state.testSetResults[id].pred = sel.value;
          saveState();
          updateTestSetStats();
        }
      });

      tsBody.addEventListener('input', function (e) {
        const inp = e.target.closest('[data-test-conf]');
        if (inp) {
          const id = inp.getAttribute('data-test-conf');
          if (!state.testSetResults[id]) state.testSetResults[id] = { pred: '', conf: '' };
          let val = inp.value;
          if (val !== '') {
            const num = Math.max(0, Math.min(100, Number(val)));
            val = isNaN(num) ? '' : num;
          }
          state.testSetResults[id].conf = val;
          saveState();
          updateTestSetStats();
        }
      });
    }

    const btnResetTs = document.getElementById('btnResetTestSet');
    if (btnResetTs) {
      btnResetTs.addEventListener('click', function () {
        state.testSetResults = {};
        saveState();
        renderTestSet30();
        showToast('Đã xóa sạch kết quả nhập bảng Test Set 30 câu.');
      });
    }

    const btnExpTs = document.getElementById('btnExportTestReport');
    if (btnExpTs) {
      btnExpTs.addEventListener('click', function () {
        const lines = [
          'BÁO CÁO KIỂM THỬ MÔ HÌNH AI ML4K — TEST SET ĐỘC LẬP 30 CÂU',
          'Dự án: Công Cụ Chẩn Đoán Tin Nhắn Lừa Đảo — THCS Lê Hồng Phong, P. Hải Châu, Đà Nẵng',
          'Số câu đã test: ' + (document.getElementById('kpiTested').textContent),
          'Độ chính xác chuẩn (Đúng nhãn & confidence >= 60%): ' + (document.getElementById('kpiStrictAcc').textContent),
          'Đúng nhãn thô: ' + (document.getElementById('kpiRawAcc').textContent),
          'Số câu cảnh báo <60%: ' + (document.getElementById('kpiLowConf').textContent),
          '--- ĐỐI CHỨNG 3 NGƯỠNG (50% / 60% / 70%) ---',
          Array.prototype.map.call(document.querySelectorAll('#thresholdCompareBody tr'), function (tr) {
            return Array.prototype.map.call(tr.children, function (td) { return td.textContent.trim(); }).join(' | ');
          }).join('\r\n'),
          '------------------------------------------------------------------------'
        ];
        DATA.testSet30.forEach(function (it) {
          const e = state.testSetResults[it.id] || {};
          const ev = evaluateTestRow(it.trueLabel, e);
          lines.push(it.id + ' | Thật: ' + it.trueLabel + ' | AI đoán: ' + (e.pred || 'Chưa test') + ' | Conf: ' + (e.conf !== '' && e.conf != null ? e.conf + '%' : '-') + ' | ' + ev.text);
        });
        downloadFile('BaoCao_TestSet_30Cau_ML4K.txt', lines.join('\r\n'));
        showToast('Đã xuất báo cáo Test Set (.txt)!');
      });
    }

    // Tab 4: Blueprint screens, Prompts Copy, TurboWarp checklist, Sticker, STEM 5 activities form
    const sfGrid = document.getElementById('screenFlowGrid');
    if (sfGrid) {
      sfGrid.addEventListener('click', function (e) {
        const node = e.target.closest('[data-screen-id]');
        if (!node) return;
        activeScreenId = node.getAttribute('data-screen-id');
        renderScreenFlow();
      });
    }

    const prGridEv = document.getElementById('aiPromptsGrid');
    if (prGridEv) {
      prGridEv.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-copy-prompt]');
        if (!btn) return;
        const pid = btn.getAttribute('data-copy-prompt');
        const item = (DATA.aiPrompts || []).find(function (x) { return x.id === pid; });
        if (item) {
          copyText(item.prompt, 'Đã copy Prompt ' + pid.replace('p', '') + '! Dán vào Gemini / ChatGPT để xuất file in ngay.');
        }
      });
    }

    const twBox = document.getElementById('turbowarpChecklist');
    if (twBox) {
      twBox.addEventListener('change', function (e) {
        const cb = e.target.closest('[data-twcheck]');
        if (!cb) return;
        state.turbowarpChecks[cb.getAttribute('data-twcheck')] = cb.checked;
        saveState();
        renderTab4();
      });
    }

    const btnCopySt = document.getElementById('btnCopySticker');
    if (btnCopySt) {
      btnCopySt.addEventListener('click', function () {
        const sk = DATA.scratchBlueprint.quickTestSticker;
        const txt = sk.title + '\n' + sk.subtitle + '\n' + sk.steps.map(function (s, i) { return (i + 1) + '. ' + s; }).join('\n');
        copyText(txt, 'Đã copy nội dung Tem Test nhanh 30 giây!');
      });
    }

    const btnPrintSt = document.getElementById('btnPrintSticker');
    if (btnPrintSt) {
      btnPrintSt.addEventListener('click', function () {
        document.body.classList.add('print-sticker-only');
        window.print();
        setTimeout(function () {
          document.body.classList.remove('print-sticker-only');
        }, 500);
      });
    }

    window.addEventListener('afterprint', function () {
      document.body.classList.remove('print-sticker-only');
    });

    // STEM form autosave
    const metaIds = {
      metaHs1: 'hs1',
      metaHs2: 'hs2',
      metaMentor: 'mentor',
      metaSurveyCount: 'surveyCount',
      metaPreScore: 'preScore',
      metaPostScore: 'postScore'
    };
    Object.keys(metaIds).forEach(function (domId) {
      const el = document.getElementById(domId);
      if (!el) return;
      el.addEventListener('input', function () {
        state.stemForm.meta[metaIds[domId]] = el.value;
        saveState();
        const badge = document.getElementById('stemSaveBadge');
        if (badge) badge.textContent = 'Đã tự động lưu lúc ' + new Date().toLocaleTimeString('vi-VN');
      });
    });

    const matInp = document.getElementById('stemMaterials');
    if (matInp) {
      matInp.addEventListener('input', function () {
        state.stemForm.materials = matInp.value;
        saveState();
        const badge = document.getElementById('stemSaveBadge');
        if (badge) badge.textContent = 'Đã tự động lưu lúc ' + new Date().toLocaleTimeString('vi-VN');
      });
    }

    const actForm = document.getElementById('stemActivitiesForm');
    if (actForm) {
      actForm.addEventListener('input', function (e) {
        const ta = e.target.closest('[data-stem-act]');
        if (!ta) return;
        state.stemForm.activities[ta.getAttribute('data-stem-act')] = ta.value;
        saveState();
        const badge = document.getElementById('stemSaveBadge');
        if (badge) badge.textContent = 'Đã tự động lưu lúc ' + new Date().toLocaleTimeString('vi-VN');
      });
    }

    const btnFillSample = document.getElementById('btnFillStemSample');
    if (btnFillSample) {
      btnFillSample.addEventListener('click', function () {
        state.stemForm.materials = DATA.scratchBlueprint.stemMaterialsDefault || '';
        DATA.scratchBlueprint.stemActivitiesDefault.forEach(function (act) {
          state.stemForm.activities[act.id] = act.sample;
        });
        saveState();
        renderTab4();
        showToast('Đã nạp khung gợi ý chuẩn 5 hoạt động & Bảng chi phí KH 132!');
      });
    }

    const btnExpStem = document.getElementById('btnExportStemTxt');
    if (btnExpStem) {
      btnExpStem.addEventListener('click', function () {
        downloadFile('Phieu_5_HoatDong_STEM_ChanDoanLuaDao.txt', buildStemReportTxt());
        showToast('Đã xuất Phiếu 5 hoạt động STEM (.txt)!');
      });
    }

    const btnPrintStem = document.getElementById('btnPrintStemPdf');
    if (btnPrintStem) {
      btnPrintStem.addEventListener('click', function () {
        document.body.classList.remove('print-sticker-only');
        window.print();
      });
    }

    const btnExpPP = document.getElementById('btnExportPrePostTxt');
    if (btnExpPP) {
      btnExpPP.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        const lines = [
          'PHIẾU KHẢO SÁT PRE-TEST / POST-TEST (10 CÂU — 5 PHÚT)',
          'Dự án STEM: Công Cụ Chẩn Đoán Tin Nhắn Lừa Đảo — THCS Lê Hồng Phong, P. Hải Châu, Đà Nẵng',
          'Họ tên/Mã HS: ...................... | Lớp: ....... | Đợt: [ ] Trước khi chơi (Pre)  [ ] Sau khi chơi (Post)',
          'Hướng dẫn: Khoanh tròn 01 phương án đúng nhất (A, B, C hoặc D) cho mỗi câu.',
          '========================================================================',
          'PHẦN 1: ĐỀ PHÁT HỌC SINH (Cắt/in phần này phát cho lớp)',
          '========================================================================',
          ''
        ];
        DATA.scratchBlueprint.prePostQuestions.forEach(function (item) {
          lines.push(item.q);
          (item.options || []).forEach(function (op) {
            lines.push('   ' + op);
          });
          lines.push('');
        });
        lines.push('========================================================================');
        lines.push('PHẦN 2: BẢNG ĐÁP ÁN CHẤM NHANH (Dành cho GVHD & Nhóm dự án)');
        lines.push('========================================================================');
        const keyRow = DATA.scratchBlueprint.prePostQuestions.map(function (it) {
          return it.id + '-' + (it.correctKey || '');
        }).join('  |  ');
        lines.push(keyRow);
        lines.push('');
        DATA.scratchBlueprint.prePostQuestions.forEach(function (it) {
          lines.push('Câu ' + it.id + ': ' + it.ans);
        });
        downloadFile('Phieu_KhaoSat_PrePostTest_10Cau.txt', lines.join('\r\n'));
        showToast('Đã xuất Phiếu khảo sát Pre/Post-test đủ 4 phương án A–D (.txt)!');
      });
    }

    // Tab 5: D2 Timer & Exams & Rubric
    const btnStart = document.getElementById('btnTimerStart');
    const btnPause = document.getElementById('btnTimerPause');
    const btnReset = document.getElementById('btnTimerReset');
    const btnSound = document.getElementById('btnTimerSound');

    if (btnStart) btnStart.addEventListener('click', startD2Timer);
    if (btnPause) btnPause.addEventListener('click', pauseD2Timer);
    if (btnReset) {
      btnReset.addEventListener('click', function () {
        pauseD2Timer();
        state.d2.timerRemaining = 9000;
        lastNotifiedStage = 's1';
        updateD2TimerUI(false);
        saveState();
        showToast('Đã đặt lại đồng hồ về đúng 150 phút (02:30:00).');
      });
    }
    if (btnSound) {
      btnSound.addEventListener('click', function () {
        state.d2.soundOn = !state.d2.soundOn;
        updateD2TimerUI(false);
        saveState();
        if (state.d2.soundOn) playChime();
      });
    }

    document.querySelectorAll('[data-jump-sec]').forEach(function (b) {
      b.addEventListener('click', function () {
        const sec = Number(b.getAttribute('data-jump-sec'));
        state.d2.timerRemaining = sec;
        updateD2TimerUI(true);
        saveState();
      });
    });

    const exBar = document.getElementById('examSelectorBar');
    if (exBar) {
      exBar.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-exam-id]');
        if (!btn) return;
        state.d2.activeExam = btn.getAttribute('data-exam-id');
        saveState();
        renderD2Exams();
        renderRubric();
      });
    }

    const rCont = document.getElementById('rubricContainer');
    if (rCont) {
      rCont.addEventListener('input', function (e) {
        const inp = e.target.closest('[data-rubric-input]');
        if (!inp) return;
        const id = inp.getAttribute('data-rubric-input');
        const max = Number(inp.getAttribute('data-max'));
        let val = Number(inp.value);
        if (isNaN(val) || val < 0) val = 0;
        if (val > max) val = max;
        if (!state.d2.scores[state.d2.activeExam]) state.d2.scores[state.d2.activeExam] = {};
        state.d2.scores[state.d2.activeExam][id] = val;
        saveState();
        updateRubricTotals();
      });

      rCont.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-quick-score]');
        if (!btn) return;
        const id = btn.getAttribute('data-quick-score');
        const val = Number(btn.getAttribute('data-val'));
        if (!state.d2.scores[state.d2.activeExam]) state.d2.scores[state.d2.activeExam] = {};
        state.d2.scores[state.d2.activeExam][id] = val;
        const inp = rCont.querySelector('[data-rubric-input="' + id + '"]');
        if (inp) inp.value = val;
        saveState();
        updateRubricTotals();
      });
    }

    const rNotes = document.getElementById('rubricNotes');
    if (rNotes) {
      rNotes.addEventListener('input', function () {
        state.d2.notes[state.d2.activeExam] = rNotes.value;
        saveState();
      });
    }

    const btnResetRub = document.getElementById('btnResetRubric');
    if (btnResetRub) {
      btnResetRub.addEventListener('click', function () {
        state.d2.scores[state.d2.activeExam] = {};
        state.d2.notes[state.d2.activeExam] = '';
        saveState();
        renderRubric();
        showToast('Đã đặt lại điểm chấm cho đề hiện tại.');
      });
    }

    const btnExpRub = document.getElementById('btnExportRubricTxt');
    if (btnExpRub) {
      btnExpRub.addEventListener('click', function () {
        const exId = state.d2.activeExam;
        const ex = DATA.d2Arena.exams.find(function (x) { return x.id === exId; });
        const scMap = state.d2.scores[exId] || {};
        const lines = [
          'PHIẾU TỰ CHẤM BẢNG D2 — THANG 100 ĐIỂM THEO KẾ HOẠCH 6073/KH-UBND',
          'Đề luyện tập: ' + (ex ? ex.title : exId),
          'Tổng điểm: ' + (document.getElementById('rubricTotalScore').textContent) + ' (' + (document.getElementById('rubricRankBadge').textContent) + ')',
          '========================================================================'
        ];
        DATA.d2Arena.rubric6073.forEach(function (g) {
          lines.push('\n' + g.name + ' (Tối đa ' + g.maxScore + 'đ)');
          g.items.forEach(function (it) {
            lines.push('  - ' + it.label + ': ' + (scMap[it.id] || 0) + '/' + it.max + 'đ');
          });
        });
        lines.push('\nNHẬT KÝ RÚT KINH NGHIỆM:');
        lines.push(state.d2.notes[exId] || '(Chưa ghi chú)');
        downloadFile('PhieuTuCham_BangD2_' + exId + '.txt', lines.join('\r\n'));
        showToast('Đã xuất phiếu tự chấm Bảng D2 (.txt)!');
      });
    }
  }

  function renderAll() {
    renderTab1();
    renderCountdowns();
    renderRoadmap();
    renderDataset90();
    renderTestSet30();
    renderTab4();
    updateD2TimerUI(false);
    renderD2Exams();
    renderRubric();
    updateGlobalProgress();
  }

  /* ---------- Init ---------- */
  applyTheme();
  renderAll();
  switchTab(state.activeTab);
  bindEvents();
  setInterval(renderCountdowns, 1000);
})();
