/* Tender Education · 企业微信第三方应用 DEMO · 共用视图组件 */
(function () {
  'use strict';
  var D = window.TenderDemo = window.TenderDemo || {};
  D.views = D.views || {};

  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) { return ESC[ch]; });
  }

  function icon(name, size) {
    return D.icon ? D.icon(name, size) : '';
  }

  function badge(label, tone) {
    return '<span class="wc-badge wc-badge--' + esc(tone || 'muted') + '">' + esc(label) + '</span>';
  }

  function stagePill(stage) {
    var meta = D.stageMeta(stage);
    return badge(meta.label, meta.tone);
  }

  function taskStatusBadge(status) {
    var meta = D.TASK_STATUS[status] || D.TASK_STATUS.pending;
    return badge(meta.label, meta.tone);
  }

  function reportStatusBadge(status) {
    var meta = D.REPORT_STATUS[status] || D.REPORT_STATUS.draft;
    return badge(meta.label, meta.tone);
  }

  function kpName(kpId) {
    var kp = D.getKp(kpId);
    return kp ? kp.name : '未关联知识点';
  }

  function studentName(data, id) {
    var student = D.getStudent(data, id);
    return student ? student.name : '未关联学生';
  }

  function studentInitial(data, id) {
    var student = D.getStudent(data, id);
    return student ? student.initial : '学';
  }

  function roleMeta(roleId) {
    return D.getRole(roleId);
  }

  function avatar(initial, tone, sizeClass) {
    return '<span class="wc-avatar wc-avatar--' + esc(tone || 'olive') + ' ' + esc(sizeClass || '') + '" aria-hidden="true">' + esc(initial || 'T') + '</span>';
  }

  function personBadge(data, studentId, showKp) {
    var student = D.getStudent(data, studentId);
    if (!student) return '';
    return '<span class="wc-person">' + avatar(student.initial, student.tone, 'wc-avatar--sm') + '<span><b>' + esc(student.name) + '</b>' + (showKp ? '<small>' + esc(kpName(showKp)) + '</small>' : '') + '</span></span>';
  }

  function statCard(label, value, hint, tone) {
    return '<div class="wc-stat wc-stat--' + esc(tone || 'olive') + '"><span>' + esc(label) + '</span><strong>' + esc(value) + '</strong>' + (hint ? '<small>' + esc(hint) + '</small>' : '') + '</div>';
  }

  function progressBar(percent, tone) {
    var p = Math.max(0, Math.min(100, Number(percent) || 0));
    return '<div class="wc-progress" role="progressbar" aria-valuenow="' + p + '" aria-valuemin="0" aria-valuemax="100"><span class="wc-progress__fill wc-progress__fill--' + esc(tone || 'olive') + '" style="width:' + p + '%"></span></div>';
  }

  function sectionTitle(kicker, title, note) {
    return '<div class="wc-section-head"><div>' + (kicker ? '<span class="wc-eyebrow">' + esc(kicker) + '</span>' : '') + '<h2>' + esc(title) + '</h2></div>' + (note ? '<p>' + esc(note) + '</p>' : '') + '</div>';
  }

  function emptyState(title, body, actionHtml) {
    return '<div class="wc-empty"><div class="wc-empty__icon">' + icon('spark', 22) + '</div><h3>' + esc(title) + '</h3><p>' + esc(body) + '</p>' + (actionHtml || '') + '</div>';
  }

  function phoneFrame(options) {
    var opts = options || {};
    return '' +
      '<div class="wc-surface wc-surface--phone ' + esc(opts.className || '') + '" data-surface="' + esc(opts.surface || '') + '">' +
        '<div class="wc-phone-stage">' +
          '<div class="wc-phone-frame">' +
            '<div class="wc-wecom-bar">' +
              '<div class="wc-wecom-brand"><span class="wc-wecom-mark">企</span><span class="wc-wecom-name">企业微信</span><span class="wc-wecom-org">' + esc(opts.org || '青禾实验中学（演示）') + '</span></div>' +
              '<button type="button" class="wc-text-btn wc-text-btn--light" data-action="navigate" data-surface="hub">演示导航</button>' +
            '</div>' +
            '<div class="wc-app-head">' +
              '<div class="wc-app-head__title"><span class="wc-app-kicker">' + esc(opts.kicker || 'Tender Education · 第三方应用') + '</span><h1>' + esc(opts.title || '教师工作台') + '</h1></div>' +
              '<div class="wc-app-head__actions">' + (opts.headActions || '') + '</div>' +
            '</div>' +
            (opts.controlBar || '') +
            '<div class="wc-phone-scroll" id="app-main">' + (opts.content || '') + '</div>' +
            (opts.bottomNav ? '<nav class="wc-bottom-nav" aria-label="' + esc(opts.bottomLabel || '底部导航') + '">' + opts.bottomNav + '</nav>' : '') +
          '</div>' +
        '</div>' +
        (opts.overlays || '') +
      '</div>';
  }

  function bottomNavButton(active, action, page, iconName, label, badgeCount) {
    return '' +
      '<button type="button" class="wc-bottom-nav__item ' + (active ? 'is-active' : '') + '" data-action="' + esc(action) + '" data-page="' + esc(page) + '" ' + (active ? 'aria-current="page"' : '') + '>' +
        '<span class="wc-bottom-nav__icon">' + icon(iconName, 20) + (badgeCount ? '<i class="wc-nav-dot">' + esc(badgeCount) + '</i>' : '') + '</span>' +
        '<span>' + esc(label) + '</span>' +
      '</button>';
  }

  function topBrand(subtitle, actionsHtml) {
    return '' +
      '<header class="wc-topbar">' +
        '<button type="button" class="wc-brand" data-action="navigate" data-surface="hub" aria-label="返回演示导航">' +
          '<span class="wc-brand__mark">T</span>' +
          '<span class="wc-brand__copy"><b>Tender Education</b><small>' + esc(subtitle || '企业微信第三方应用 DEMO') + '</small></span>' +
        '</button>' +
        '<div class="wc-topbar__actions">' + (actionsHtml || '<span class="wc-demo-pill">DEMO · 演示数据</span>') + '</div>' +
      '</header>';
  }

  function modal(options) {
    var opts = options || {};
    return '' +
      '<div class="wc-overlay" data-action="close-overlay" role="presentation">' +
        '<div class="wc-modal ' + esc(opts.className || '') + '" role="dialog" aria-modal="true" aria-label="' + esc(opts.title || '对话框') + '" data-stop="1">' +
          '<div class="wc-modal__head"><div>' + (opts.kicker ? '<span class="wc-eyebrow">' + esc(opts.kicker) + '</span>' : '') + '<h2>' + esc(opts.title || '') + '</h2></div>' +
            '<button type="button" class="wc-icon-btn" data-action="close-overlay" aria-label="关闭">' + icon('close', 18) + '</button></div>' +
          '<div class="wc-modal__body">' + (opts.body || '') + '</div>' +
          (opts.footer ? '<div class="wc-modal__foot">' + opts.footer + '</div>' : '') +
        '</div>' +
      '</div>';
  }

  function drawer(options) {
    var opts = options || {};
    return '' +
      '<div class="wc-overlay wc-overlay--drawer" data-action="close-overlay" role="presentation">' +
        '<aside class="wc-drawer ' + esc(opts.className || '') + '" role="dialog" aria-modal="true" aria-label="' + esc(opts.title || '详情') + '" data-stop="1">' +
          '<div class="wc-drawer__head"><div>' + (opts.kicker ? '<span class="wc-eyebrow">' + esc(opts.kicker) + '</span>' : '') + '<h2>' + esc(opts.title || '') + '</h2></div>' +
            '<button type="button" class="wc-icon-btn" data-action="close-overlay" aria-label="关闭">' + icon('close', 18) + '</button></div>' +
          '<div class="wc-drawer__body">' + (opts.body || '') + '</div>' +
          (opts.footer ? '<div class="wc-drawer__foot">' + opts.footer + '</div>' : '') +
        '</aside>' +
      '</div>';
  }

  function evidenceList(items) {
    if (!items || !items.length) return '<p class="wc-muted">暂无教师确认证据。</p>';
    return '<ul class="wc-evidence-list">' + items.map(function (item) { return '<li>' + icon('check', 14) + '<span>' + esc(item) + '</span></li>'; }).join('') + '</ul>';
  }

  function formatScope(scope) {
    return String(scope || '').split(' · ').join(' · ');
  }

  function stageSummary(student) {
    var counts = { fruit: 0, bloom: 0, repeat: 0, unlit: 0 };
    D.KNOWLEDGE_POINTS.forEach(function (kp) {
      var stage = (student.knowledge && student.knowledge[kp.id]) || 'unlit';
      counts[stage] = (counts[stage] || 0) + 1;
    });
    return counts;
  }

  D.v = Object.assign(D.v || {}, {
    esc: esc,
    icon: icon,
    badge: badge,
    stagePill: stagePill,
    taskStatusBadge: taskStatusBadge,
    reportStatusBadge: reportStatusBadge,
    kpName: kpName,
    studentName: studentName,
    studentInitial: studentInitial,
    roleMeta: roleMeta,
    avatar: avatar,
    personBadge: personBadge,
    statCard: statCard,
    progressBar: progressBar,
    sectionTitle: sectionTitle,
    emptyState: emptyState,
    phoneFrame: phoneFrame,
    bottomNavButton: bottomNavButton,
    topBrand: topBrand,
    modal: modal,
    drawer: drawer,
    evidenceList: evidenceList,
    stageSummary: stageSummary
  });
})();