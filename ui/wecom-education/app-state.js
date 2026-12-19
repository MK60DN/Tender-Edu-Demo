/* Tender Education · 企业微信第三方应用 DEMO · 状态、路由与通用渲染 */
(function () {
  'use strict';
  var D = window.TenderDemo;
  var v = D.v;
  var esc = v.esc;

  var STORAGE_KEY = 'tender_wecom_demo_v1';
  var STORAGE_VERSION = 1;
  var toastTimer = null;

  function defaultUI() {
    return {
      staffPage: 'tasks',
      taskFilter: 'all',
      deepTab: 'timeline',
      schoolPage: 'overview',
      parentPage: 'report',
      activeBatch: 'b_math',
      activeSubmission: 'sub_lin_18',
      selectedStudent: 's_lin',
      selectedKp: 'kp_mono',
      parentStudent: 's_lin',
      overlay: null,
      overlayContext: {},
      ticket: '',
      drilldownGrant: null
    };
  }

  function loadData() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.version === STORAGE_VERSION && parsed.data && parsed.data.meta) return parsed.data;
      }
    } catch (error) { /* ignore */ }
    return D.createSeedData();
  }

  var state = {
    surface: 'hub',
    role: 'homeroom',
    ui: defaultUI(),
    data: loadData()
  };

  function saveData() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: STORAGE_VERSION, data: state.data }));
    } catch (error) { /* demo continues in memory */ }
  }

  function applyUrl() {
    var params = new URLSearchParams(window.location.search);
    var surface = params.get('surface');
    if (['hub', 'staff', 'deep', 'school', 'parent'].indexOf(surface) >= 0) state.surface = surface;
    var role = params.get('role');
    if (role && D.ROLES[role]) state.role = role;
    var page = params.get('page');
    if (state.surface === 'staff' && ['tasks', 'lesson', 'homework', 'parent'].indexOf(page) >= 0) state.ui.staffPage = page;
    if (state.surface === 'school' && ['overview', 'approvals', 'teachers', 'audit', 'resources'].indexOf(page) >= 0) state.ui.schoolPage = page;
    if (state.surface === 'parent' && ['report', 'forest', 'psych'].indexOf(page) >= 0) state.ui.parentPage = page;
    var tab = params.get('tab');
    if (state.surface === 'deep' && ['timeline', 'grading', 'forest', 'psych', 'agents'].indexOf(tab) >= 0) state.ui.deepTab = tab;
    if (state.surface === 'deep' && params.get('ticket')) state.ui.ticket = 'demo-ticket';
    var student = params.get('student');
    if (student && D.getStudent(state.data, student)) {
      state.ui.selectedStudent = student;
      if (state.surface === 'parent') state.ui.parentStudent = student;
    }
    var batch = params.get('batch');
    if (batch && (state.data.batches || []).some(function (b) { return b.id === batch; })) {
      state.ui.activeBatch = batch;
      var found = (state.data.batches || []).find(function (b) { return b.id === batch; });
      if (found && found.submissions && found.submissions.length) state.ui.activeSubmission = found.submissions[0].id;
    }
    var submission = params.get('submission');
    if (submission) state.ui.activeSubmission = submission;
  }

  function syncUrl() {
    var params = new URLSearchParams();
    if (state.surface !== 'hub') params.set('surface', state.surface);
    if (state.surface === 'staff') {
      if (state.ui.staffPage !== 'tasks') params.set('page', state.ui.staffPage);
      if (state.role !== 'homeroom') params.set('role', state.role);
    } else if (state.surface === 'deep') {
      if (state.ui.deepTab !== 'timeline') params.set('tab', state.ui.deepTab);
      if (state.ui.ticket) params.set('ticket', 'demo');
      if (state.ui.selectedStudent && state.ui.selectedStudent !== 's_lin') params.set('student', state.ui.selectedStudent);
      if (state.ui.activeBatch) params.set('batch', state.ui.activeBatch);
      if (state.ui.activeSubmission) params.set('submission', state.ui.activeSubmission);
    } else if (state.surface === 'school') {
      if (state.ui.schoolPage !== 'overview') params.set('page', state.ui.schoolPage);
    } else if (state.surface === 'parent') {
      if (state.ui.parentPage !== 'report') params.set('page', state.ui.parentPage);
      if (state.ui.parentStudent && state.ui.parentStudent !== 's_lin') params.set('student', state.ui.parentStudent);
    }
    var query = params.toString();
    try {
      window.history.replaceState(null, '', window.location.pathname + (query ? '?' + query : ''));
    } catch (error) { /* ignore */ }
  }

  function render(options) {
    var opts = options || {};
    var app = document.getElementById('app');
    if (!app) return;
    var oldWindowScroll = window.scrollY || 0;
    var oldPhone = document.querySelector('.wc-phone-scroll');
    var oldPhoneScroll = oldPhone ? oldPhone.scrollTop : 0;
    var body;
    if (state.surface === 'staff') body = D.views.staff(state);
    else if (state.surface === 'deep') body = D.views.deep(state);
    else if (state.surface === 'school') body = D.views.school(state);
    else if (state.surface === 'parent') body = D.views.parent(state);
    else body = D.views.hub(state) + (D.views.overlays ? D.views.overlays(state) : '');
    app.innerHTML = body;
    document.body.dataset.surface = state.surface;
    syncUrl();
    if (opts.keepScroll) {
      var newPhone = document.querySelector('.wc-phone-scroll');
      if (newPhone) newPhone.scrollTop = oldPhoneScroll;
      window.scrollTo(0, oldWindowScroll);
    } else {
      var freshPhone = document.querySelector('.wc-phone-scroll');
      if (freshPhone) freshPhone.scrollTop = 0;
      window.scrollTo(0, 0);
    }
  }

  function toast(message, tone) {
    var region = document.getElementById('toast-region');
    if (!region) return;
    region.innerHTML = '<div class="wc-toast wc-toast--' + (tone || 'ok') + '" role="status">' + esc(message) + '</div>';
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { region.innerHTML = ''; }, 3500);
  }

  function addAudit(action, target, note, actor) {
    state.data.audit = state.data.audit || [];
    state.data.audit.unshift({
      id: D.uid('au'), time: D.nowTime(), actor: actor || '教师（演示）',
      action: action, target: target || '', note: note || ''
    });
    state.data.audit = state.data.audit.slice(0, 120);
  }

  function currentStudent(id) {
    return D.getStudent(state.data, id);
  }

  function navigate(options) {
    var opts = options || {};
    var target = opts.surface || 'hub';
    if (target === 'deep') {
      state.ui.ticket = 'demo-ticket';
      state.ui.deepTab = opts.tab || 'timeline';
      if (opts.batch) state.ui.activeBatch = opts.batch;
      if (opts.submission) state.ui.activeSubmission = opts.submission;
      if (opts.student) state.ui.selectedStudent = opts.student;
    }
    if (target === 'parent') {
      state.ui.parentPage = 'report';
      if (opts.student && D.getStudent(state.data, opts.student)) state.ui.parentStudent = opts.student;
    }
    if (target === 'staff') {
      if (opts.page) state.ui.staffPage = opts.page;
      if (opts.role && D.ROLES[opts.role]) state.role = opts.role;
    }
    if (target === 'school' && opts.page) state.ui.schoolPage = opts.page;
    state.ui.overlay = null;
    state.ui.overlayContext = {};
    state.surface = target;
    render({ keepScroll: false });
  }

  function openDeep(options) {
    var opts = options || {};
    state.ui.ticket = 'demo-ticket';
    state.ui.deepTab = opts.tab || 'timeline';
    if (opts.batch) {
      state.ui.activeBatch = opts.batch;
      var batch = (state.data.batches || []).find(function (b) { return b.id === opts.batch; });
      if (batch && batch.submissions && batch.submissions.length) state.ui.activeSubmission = opts.submission || batch.submissions[0].id;
    }
    if (opts.submission) state.ui.activeSubmission = opts.submission;
    if (opts.student) state.ui.selectedStudent = opts.student;
    state.ui.overlay = null;
    state.ui.overlayContext = {};
    state.surface = 'deep';
    render({ keepScroll: false });
  }

  function openOverlay(type, context) {
    state.ui.overlay = { type: type };
    state.ui.overlayContext = context || {};
    render({ keepScroll: true });
  }

  function closeOverlay() {
    state.ui.overlay = null;
    state.ui.overlayContext = {};
    render({ keepScroll: true });
  }

  function ensureTask(fields) {
    var existing = (state.data.tasks || []).find(function (task) {
      return task.studentId === fields.studentId && task.role === fields.role && task.type === fields.type && task.kpId === fields.kpId;
    });
    if (existing) return { task: existing, created: false };
    var task = Object.assign({
      id: D.uid('t'), status: 'pending', priority: '中',
      bloom: fields.type !== 'parent' && fields.type !== 'counsel',
      source: '演示工作台', due: '今日 18:00', createdAt: D.nowTime(),
      proposal: '先确认最小必要支持，再由教师确认结果。'
    }, fields);
    state.data.tasks.unshift(task);
    return { task: task, created: true };
  }

  function resetDemo() {
    try { window.localStorage.removeItem(STORAGE_KEY); } catch (error) { /* ignore */ }
    state.data = D.createSeedData();
    state.ui = defaultUI();
    state.role = 'homeroom';
    state.surface = 'hub';
    render({ keepScroll: false });
    toast('演示数据已重置。', 'ok');
  }

  function exportAudit() {
    var payload = {
      demo: true,
      exportedAt: new Date().toISOString(),
      school: state.data.school.name,
      tenant: state.data.connector.tenantId,
      audit: state.data.audit
    };
    try {
      var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
      var link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'tender-school-audit-demo.json';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
      toast('已导出审计摘要（演示 JSON）。', 'ok');
    } catch (error) {
      toast('当前浏览器不支持导出，审计记录仍显示在页面中。', 'info');
    }
  }

  D.app = {
    state: state, defaultUI: defaultUI, saveData: saveData, applyUrl: applyUrl,
    render: render, toast: toast, addAudit: addAudit, currentStudent: currentStudent,
    navigate: navigate, openDeep: openDeep, openOverlay: openOverlay, closeOverlay: closeOverlay,
    ensureTask: ensureTask, resetDemo: resetDemo, exportAudit: exportAudit
  };
})();