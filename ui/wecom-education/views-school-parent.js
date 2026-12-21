/* Tender Education · 企业微信第三方应用 DEMO · 校级 Metameta 控制台与家长微信端 */
(function () {
  'use strict';
  var D = window.TenderDemo;
  var v = D.v;
  var esc = v.esc;
  var icon = v.icon;

  function schoolPageMeta(page) {
    var map = {
      overview: { title: '总览', desc: '先看聚合状态，再决定是否需要资源、教师支持或受控下钻。' },
      approvals: { title: '待审批', desc: '审批只决定资源和授权，不改变教师确认的学生事实。' },
      teachers: { title: '教师支持', desc: '校级 Metameta 以教师为本：看见负荷、提供支持，而不是把压力转嫁给一线。' },
      audit: { title: '风险与审计', desc: '风险信号先聚合呈现；任何个体下钻都需要事由、范围、期限和审计。' },
      resources: { title: '资源与授权', desc: '管理企业微信第三方应用、角色映射、授权范围与解除安装流程。' }
    };
    return map[page] || map.overview;
  }

  function pendingApprovals(data) {
    return (data.approvals || []).filter(function (a) { return a.status === 'pending'; });
  }

  function renderOverview(state) {
    var data = state.data;
    var pending = pendingApprovals(data);
    var attentionTeachers = data.teachers.filter(function (t) { return t.status === 'attention' || t.status === 'busy'; });
    var rows = [
      { name: '高二（3）班', students: 42, lessons: 8, bloom: 4, confirm: 92, status: '关注' },
      { name: '高二（5）班', students: 41, lessons: 7, bloom: 2, confirm: 89, status: '稳定' },
      { name: '高一（2）班', students: 40, lessons: 9, bloom: 1, confirm: 95, status: '稳定' },
      { name: '高一（6）班', students: 43, lessons: 6, bloom: 3, confirm: 84, status: '需支持' }
    ];
    var signals = [
      { label: '课堂开花干预完成率', value: 86, tone: 'olive' },
      { label: '家校报告确认率', value: 92, tone: 'blue' },
      { label: '咨询复核及时率', value: 78, tone: 'ochre' },
      { label: '教师负荷预警', value: 25, tone: 'mauve', note: '1 / 4 位需要关注' }
    ];
    return '' +
      '<div class="wc-school-stack">' +
        '<div class="wc-school-stats">' +
          v.statCard('在校学生', '1,248', '4 个年级 · 32 个班', 'olive') +
          v.statCard('今日课堂', '36', '已确认 33 场', 'blue') +
          v.statCard('教师确认率', '92%', '家长只收到确认后的摘要', 'olive') +
          v.statCard('待审批', pending.length + ' 项', '资源 / 下钻 / 教师支持', 'ochre') +
        '</div>' +
        '<div class="wc-school-grid">' +
          '<section class="wc-card">' +
            '<div class="wc-card__head"><div><span class="wc-eyebrow">CLASS OVERVIEW · 聚合数据</span><h3>班级支持总览</h3></div><button type="button" class="wc-btn wc-btn--ghost wc-btn--sm" data-action="select-school-page" data-page="approvals">查看待审批 ' + icon('arrow', 14) + '</button></div>' +
            '<div class="wc-table-wrap"><table class="wc-school-table"><thead><tr><th>班级</th><th>学生</th><th>今日课堂</th><th>开花</th><th>教师确认率</th><th>状态</th></tr></thead><tbody>' + rows.map(function (r) {
              return '<tr><td><b>' + esc(r.name) + '</b></td><td>' + r.students + '</td><td>' + r.lessons + '</td><td>' + r.bloom + '</td><td>' + r.confirm + '%</td><td>' + v.badge(r.status, r.status === '稳定' ? 'success' : r.status === '关注' ? 'warning' : 'danger') + '</td></tr>';
            }).join('') + '</tbody></table></div>' +
            '<p class="wc-small-note">校级默认只看到聚合状态；个体下钻必须走受控审批。</p>' +
          '</section>' +
          '<section class="wc-card">' +
            '<div class="wc-card__head"><div><span class="wc-eyebrow">WEEKLY SIGNALS</span><h3>本周信号</h3></div><span class="wc-badge wc-badge--muted">演示聚合</span></div>' +
            '<div class="wc-signal-list">' + signals.map(function (s) {
              return '<div class="wc-signal"><div class="wc-signal__head"><span>' + esc(s.label) + '</span><b>' + s.value + '%</b></div>' + v.progressBar(s.value, s.tone) + (s.note ? '<small>' + esc(s.note) + '</small>' : '') + '</div>';
            }).join('') + '</div>' +
          '</section>' +
        '</div>' +
        '<div class="wc-school-grid wc-school-grid--even">' +
          '<section class="wc-card">' +
            '<div class="wc-card__head"><div><span class="wc-eyebrow">PENDING DECISIONS</span><h3>需要校级处理的事项</h3></div><span class="wc-badge wc-badge--warning">' + pending.length + ' 项待处理</span></div>' +
            '<div class="wc-approval-mini-list">' + pending.map(function (ap) {
              return '<div class="wc-approval-mini"><span class="wc-approval-mini__icon">' + icon(ap.category === '下钻' ? 'lock' : ap.category === '教师支持' ? 'heart' : 'list', 16) + '</span><div><b>' + esc(ap.title) + '</b><small>' + esc(ap.requester) + ' · ' + esc(ap.scope) + '</small></div><button type="button" class="wc-text-link" data-action="select-school-page" data-page="approvals">去审批</button></div>';
            }).join('') + '</div>' +
          '</section>' +
          '<section class="wc-card">' +
            '<div class="wc-card__head"><div><span class="wc-eyebrow">TEACHER SUPPORT</span><h3>教师支持提醒</h3></div><span class="wc-badge wc-badge--ochre">' + attentionTeachers.length + ' 位需关注</span></div>' +
            '<div class="wc-approval-mini-list">' + attentionTeachers.map(function (t) {
              return '<div class="wc-approval-mini"><span class="wc-approval-mini__icon">' + icon('users', 16) + '</span><div><b>' + esc(t.name) + ' · ' + esc(t.role) + '</b><small>负荷 ' + t.load + '% · ' + esc(t.support) + '</small></div><button type="button" class="wc-text-link" data-action="select-school-page" data-page="teachers">查看</button></div>';
            }).join('') + '</div>' +
          '</section>' +
        '</div>' +
      '</div>';
  }

  function renderApprovals(state) {
    var data = state.data;
    var approvals = data.approvals || [];
    var pending = approvals.filter(function (a) { return a.status === 'pending'; }).length;
    var approved = approvals.filter(function (a) { return a.status === 'approved'; }).length;
    var rejected = approvals.filter(function (a) { return a.status === 'rejected'; }).length;
    return '' +
      '<div class="wc-school-stack">' +
        '<div class="wc-school-stats wc-school-stats--3">' +
          v.statCard('待审批', pending + ' 项', '等待校级判断', 'ochre') +
          v.statCard('已批准', approved + ' 项', '已写入审计', 'olive') +
          v.statCard('已驳回', rejected + ' 项', '保留理由', 'mauve') +
        '</div>' +
        '<div class="wc-approval-list">' + approvals.map(function (ap) {
          var isPending = ap.status === 'pending';
          var tone = ap.status === 'approved' ? 'success' : ap.status === 'rejected' ? 'danger' : 'warning';
          var label = ap.status === 'approved' ? '已批准' : ap.status === 'rejected' ? '已驳回' : '待审批';
          return '<article class="wc-card wc-approval-card">' +
            '<div class="wc-approval-card__head"><div class="wc-approval-card__title"><span class="wc-type-icon wc-type-icon--' + (ap.category === '下钻' ? 'mauve' : ap.category === '资源' ? 'blue' : 'ochre') + '">' + icon(ap.category === '下钻' ? 'lock' : ap.category === '教师支持' ? 'heart' : 'list', 17) + '</span><div><div class="wc-task-card__tags">' + v.badge(ap.category, 'muted') + v.badge(label, tone) + '</div><h3>' + esc(ap.title) + '</h3><small>' + esc(ap.requester) + ' · ' + esc(ap.createdAt) + '</small></div></div></div>' +
            '<div class="wc-approval-card__body"><div><span>范围</span><b>' + esc(ap.scope) + '</b></div><div><span>事由</span><p>' + esc(ap.reason) + '</p></div></div>' +
            (isPending
              ? '<div class="wc-approval-card__decision"><label><span>审批意见（可选）</span><input type="text" id="approval-note-' + esc(ap.id) + '" placeholder="例如：同意，按最小范围执行" /></label><div class="wc-inline-actions"><button type="button" class="wc-btn wc-btn--primary wc-btn--sm" data-action="decide-approval" data-id="' + esc(ap.id) + '" data-decision="approved">批准</button><button type="button" class="wc-btn wc-btn--ghost wc-btn--sm" data-action="decide-approval" data-id="' + esc(ap.id) + '" data-decision="rejected">驳回</button></div></div>'
              : '<div class="wc-approval-card__decided"><span>' + icon('check', 14) + '处理时间：' + esc(ap.decidedAt || '—') + '</span>' + (ap.decisionNote ? '<p>审批意见：' + esc(ap.decisionNote) + '</p>' : '') + '</div>') +
          '</article>';
        }).join('') + '</div>' +
        '<p class="wc-small-note">审批不改变教师确认的学生事实；拒绝或批准都会写入审计记录。</p>' +
      '</div>';
  }

  function renderTeachers(state) {
    var teachers = state.data.teachers || [];
    var attention = teachers.filter(function (t) { return t.status === 'attention' || t.status === 'busy'; }).length;
    return '' +
      '<div class="wc-school-stack">' +
        '<div class="wc-school-stats wc-school-stats--3">' +
          v.statCard('教师与助教席位', teachers.length + ' 位', '真人负责，AI 只辅助', 'olive') +
          v.statCard('需要关注', attention + ' 位', '负荷或队列偏高', 'ochre') +
          v.statCard('支持原则', '以教师为本', '先支持，再要求产出', 'mauve') +
        '</div>' +
        '<div class="wc-teacher-grid">' + teachers.map(function (t) {
          var supported = t.status === 'supported';
          var tone = supported ? 'success' : t.status === 'attention' ? 'warning' : t.status === 'busy' ? 'ochre' : 'muted';
          var label = supported ? '已安排支持' : t.status === 'attention' ? '需关注' : t.status === 'busy' ? '队列偏高' : '状态稳定';
          return '<article class="wc-card wc-teacher-card">' +
            '<div class="wc-teacher-card__head">' + v.avatar(t.name.slice(0, 1), t.role === '班主任' ? 'ochre' : t.role === '心理咨询师' ? 'mauve' : 'olive') + '<div><b>' + esc(t.name) + '</b><small>' + esc(t.role) + ' · ' + esc(t.classes) + '</small></div>' + v.badge(label, tone) + '</div>' +
            '<div class="wc-teacher-load"><div><span>本周负荷</span><b>' + t.load + '%</b></div>' + v.progressBar(t.load, t.load >= 85 ? 'ochre' : 'olive') + '<small>' + esc(t.note) + '</small></div>' +
            '<div class="wc-teacher-support"><span>支持建议</span><p>' + esc(t.support) + '</p></div>' +
            '<button type="button" class="wc-btn ' + (supported ? 'wc-btn--secondary' : 'wc-btn--primary') + ' wc-btn--sm wc-btn--block" data-action="arrange-support" data-id="' + esc(t.id) + '" ' + (supported ? 'disabled' : '') + '>' + (supported ? '已安排支持' : '安排支持') + '</button>' +
          '</article>';
        }).join('') + '</div>' +
      '</div>';
  }

  function renderAudit(state) {
    var data = state.data;
    var grant = state.ui.drilldownGrant;
    var validGrant = grant && grant.expiresAt > Date.now();
    var audit = (data.audit || []).slice().reverse();
    return '' +
      '<div class="wc-school-stack">' +
        '<div class="wc-school-grid wc-school-grid--even">' +
          '<section class="wc-card">' +
            '<div class="wc-card__head"><div><span class="wc-eyebrow">RISK SIGNALS</span><h3>风险信号</h3></div><span class="wc-badge wc-badge--ochre">2 条</span></div>' +
            '<div class="wc-risk-list">' +
              '<div class="wc-risk-card"><div class="wc-risk-card__head"><span class="wc-type-icon wc-type-icon--mauve">' + icon('activity', 17) + '</span><div><b>沈星遥 · 负荷信号</b><small>高二（3）班 · 置信度 0.64 · 情绪通道</small></div></div><p>近三次课堂出现回避表达。先由班主任沟通；需要个体摘要时走受控下钻。</p><button type="button" class="wc-btn wc-btn--primary wc-btn--sm" data-action="open-drilldown" data-student="s_shen">申请受控下钻</button></div>' +
              '<div class="wc-risk-card"><div class="wc-risk-card__head"><span class="wc-type-icon wc-type-icon--ochre">' + icon('spark', 17) + '</span><div><b>高二（3）班 · 数学课堂开花</b><small>2 处开花 · 已生成候选任务</small></div></div><p>已进入助教与班主任任务队列；校级只看到聚合状态，不直接改写教师确认。</p><button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="select-school-page" data-page="approvals">查看资源申请</button></div>' +
            '</div>' +
          '</section>' +
          '<section class="wc-card">' +
            '<div class="wc-card__head"><div><span class="wc-eyebrow">CONTROLLED DRILLDOWN</span><h3>受控下钻</h3></div>' + (validGrant ? v.badge('临时授权中', 'warning') : v.badge('未授权', 'muted')) + '</div>' +
            (validGrant
              ? '<div class="wc-grant-card"><div class="wc-grant-card__head">' + icon('lock', 17) + '<div><b>' + esc(grant.studentName) + ' · 支持摘要</b><small>已授权范围：' + esc(grant.scope) + ' · 到期自动收回</small></div></div><p>' + esc(grant.summary) + '</p><div class="wc-inline-actions"><button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="open-student" data-id="' + esc(grant.studentId) + '">查看受控摘要</button><button type="button" class="wc-btn wc-btn--ghost wc-btn--sm" data-action="revoke-drilldown">立即收回</button></div></div>'
              : v.emptyState('当前没有有效的下钻授权', '校级默认只能看聚合数据。需要个体信息时，请填写事由、范围和期限后申请。', '<button type="button" class="wc-btn wc-btn--primary wc-btn--sm" data-action="open-drilldown" data-student="s_shen">申请受控下钻</button>')) +
            '<p class="wc-small-note">受控下钻禁止回放原始音频、禁止导出原始对话、禁止改写教师确认事实。</p>' +
          '</section>' +
        '</div>' +
        '<section class="wc-card">' +
          '<div class="wc-card__head"><div><span class="wc-eyebrow">AUDIT TRAIL</span><h3>审计记录</h3></div><button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="export-audit">' + icon('download', 14) + ' 导出审计摘要</button></div>' +
          '<div class="wc-audit-list">' + audit.map(function (item) {
            return '<div class="wc-audit-row"><time>' + esc(item.time) + '</time><div><b>' + esc(item.actor) + ' · ' + esc(item.action) + '</b><span>' + esc(item.target) + (item.note ? ' · ' + esc(item.note) : '') + '</span></div></div>';
          }).join('') + '</div>' +
        '</section>' +
      '</div>';
  }

  function renderResources(state) {
    var connector = state.data.connector;
    var mappings = [
      ['班主任', '企业微信成员', 'homeroom', '跨场景摘要、家长反馈确认'],
      ['学科老师', '企业微信成员', 'subject', '当前课堂、作业批改、学生面板'],
      ['心理咨询师', '企业微信成员', 'counselor', '授权摘要、复核与转介'],
      ['助教任务权限', '同一 B 端系统内授予', 'assistant', '学科讲评与批改候选（非独立账号）'],
      ['校级 Metameta', '独立 Web 账号', 'school_metameta', '聚合、审批、资源、审计'],
      ['家长 / 监护人', '微信外部联系人', 'parent_external', '仅本人子女的确认报告']
    ];
    return '' +
      '<div class="wc-school-stack">' +
        '<div class="wc-school-grid wc-school-grid--even">' +
          '<section class="wc-card">' +
            '<div class="wc-card__head"><div><span class="wc-eyebrow">WECOM THIRD-PARTY APP</span><h3>企业微信第三方应用</h3></div>' + v.badge('已安装 · 模拟', 'success') + '</div>' +
            '<div class="wc-kv-grid">' +
              '<div><span>企业</span><b>' + esc(connector.corpName) + '</b></div>' +
              '<div><span>学校租户</span><b>' + esc(connector.tenantId) + '</b></div>' +
              '<div><span>corp_id（演示）</span><b>' + esc(connector.corpId) + '</b></div>' +
              '<div><span>agent_id（演示）</span><b>' + esc(connector.agentId) + '</b></div>' +
              '<div><span>同步范围</span><b>' + esc(connector.contactScope) + '</b></div>' +
              '<div><span>最后同步</span><b>' + esc(connector.lastSync) + '</b></div>' +
            '</div>' +
            '<div class="wc-scope-list">' + connector.scopes.map(function (scope) { return '<span>' + icon('check', 13) + esc(scope) + '</span>'; }).join('') + '</div>' +
            '<div class="wc-inline-actions"><button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="open-connector">查看事件日志</button><button type="button" class="wc-btn wc-btn--ghost wc-btn--sm" data-action="open-uninstall">查看解除安装流程</button></div>' +
          '</section>' +
          '<section class="wc-card">' +
            '<div class="wc-card__head"><div><span class="wc-eyebrow">ROLE MAPPING</span><h3>角色与授权映射</h3></div><span class="wc-badge wc-badge--muted">6 类身份</span></div>' +
            '<div class="wc-table-wrap"><table class="wc-school-table"><thead><tr><th>角色</th><th>身份来源</th><th>内部映射</th><th>可见范围</th></tr></thead><tbody>' + mappings.map(function (m) {
              return '<tr><td><b>' + esc(m[0]) + '</b></td><td>' + esc(m[1]) + '</td><td><code>' + esc(m[2]) + '</code></td><td>' + esc(m[3]) + '</td></tr>';
            }).join('') + '</tbody></table></div>' +
          '</section>' +
        '</div>' +
        '<div class="wc-school-grid wc-school-grid--even">' +
          '<section class="wc-card"><div class="wc-card__head"><div><span class="wc-eyebrow">DATA GOVERNANCE</span><h3>数据与隐私规则</h3></div></div><ul class="wc-evidence-list"><li>' + icon('check', 14) + '<span>通讯录只同步最小必要字段；不同学校租户隔离。</span></li><li>' + icon('check', 14) + '<span>校级默认只读聚合并保留审计；下钻需要事由、范围与期限。</span></li><li>' + icon('check', 14) + '<span>家长只接收教师确认后的报告，外部原始音频与其他学生不进入家长端。</span></li><li>' + icon('check', 14) + '<span>解除安装后停止同步与消息发送，按合同进入保留或删除流程。</span></li></ul></section>' +
          '<section class="wc-card"><div class="wc-card__head"><div><span class="wc-eyebrow">EVENT LOG</span><h3>最近连接器事件</h3></div></div><div class="wc-event-list">' + connector.events.map(function (e) { return '<div class="wc-event"><time>' + esc(e.time) + '</time><div><b>' + esc(e.name) + '</b><small>' + esc(e.detail) + '</small></div></div>'; }).join('') + '</div></section>' +
        '</div>' +
      '</div>';
  }

  function schoolBody(state) {
    switch (state.ui.schoolPage) {
      case 'approvals': return renderApprovals(state);
      case 'teachers': return renderTeachers(state);
      case 'audit': return renderAudit(state);
      case 'resources': return renderResources(state);
      default: return renderOverview(state);
    }
  }

  D.views.school = function (state) {
    var data = state.data;
    var page = state.ui.schoolPage || 'overview';
    var meta = schoolPageMeta(page);
    var nav = [
      ['overview', '总览', 'home'],
      ['approvals', '待审批', 'clipboard'],
      ['teachers', '教师支持', 'users'],
      ['audit', '风险与审计', 'shield'],
      ['resources', '资源与授权', 'settings']
    ];
    var pending = pendingApprovals(data).length;
    return '' +
      '<div class="wc-page wc-school" data-surface="school">' +
        '<aside class="wc-school-side">' +
          '<div class="wc-school-brand"><span class="wc-brand__mark">T</span><div><b>Tender School</b><small>校级 Metameta 控制台</small></div></div>' +
          '<div class="wc-school-tenant"><span>当前学校</span><b>' + esc(data.school.name) + '</b><small>执行校长视图 · 演示</small></div>' +
          '<nav class="wc-school-nav" aria-label="校级控制台固定导航">' + nav.map(function (n) {
            return '<button type="button" class="wc-school-nav__item ' + (page === n[0] ? 'is-active' : '') + '" data-action="select-school-page" data-page="' + n[0] + '" ' + (page === n[0] ? 'aria-current="page"' : '') + '>' + icon(n[2], 18) + '<span>' + n[1] + '</span>' + (n[0] === 'approvals' && pending ? '<i>' + pending + '</i>' : '') + '</button>';
          }).join('') + '</nav>' +
          '<div class="wc-school-side__foot"><button type="button" class="wc-btn wc-btn--ghost wc-btn--sm wc-btn--block" data-action="navigate" data-surface="hub">返回演示导航</button><button type="button" class="wc-btn wc-btn--ghost wc-btn--sm wc-btn--block" data-action="reset-demo">重置演示</button></div>' +
        '</aside>' +
        '<div class="wc-school-main">' +
          '<header class="wc-school-top"><div><span class="wc-eyebrow">SCHOOL METAMETA · 治理与资源</span><h1>' + esc(meta.title) + '</h1><p>' + esc(meta.desc) + '</p></div><div class="wc-school-top__actions"><span class="wc-badge wc-badge--olive">企业微信已连接（模拟）</span><span class="wc-badge wc-badge--muted">DEMO</span></div></header>' +
          '<main id="app-main">' + schoolBody(state) + '</main>' +
        '</div>' +
        (D.views.overlays ? D.views.overlays(state) : '') +
      '</div>';
  };

  /* ------------------------------ Parent WeChat H5 ------------------------------ */

  function parentReport(data, studentId) {
    return (data.reports || []).find(function (r) { return r.studentId === studentId; }) || null;
  }

  function parentStudent(state) {
    var data = state.data;
    return D.getStudent(data, state.ui.parentStudent) || data.students[0];
  }

  function parentWaiting(student) {
    return '' +
      '<div class="wc-card wc-parent-waiting">' +
        '<div class="wc-empty__icon">' + icon('clock', 24) + '</div>' +
        '<h2>' + esc(student.name) + ' 的本周报告正在等待班主任确认</h2>' +
        '<p>班主任确认并发布后，报告才会出现在家长微信端。这里不会展示外部原始音频、其他学生或未确认的 AI 候选。</p>' +
        '<div class="wc-waiting-note"><span>' + icon('shield', 15) + '</span><span>家长只能看到本人子女、经教师确认后的摘要。</span></div>' +
      '</div>';
  }

  function renderParentReport(state, student, report) {
    var data = state.data;
    if (!report || report.status === 'draft') return parentWaiting(student);
    var sections = (report.sections || []).filter(function (sec) { return report.includeEmotion !== false || sec.title.indexOf('情绪') === -1; });
    return '' +
      '<div class="wc-stack">' +
        '<section class="wc-card wc-parent-report">' +
          '<div class="wc-parent-report__head"><div><span class="wc-eyebrow">' + esc(report.week) + ' · 教师确认版</span><h2>' + esc(student.name) + ' 的本周学习与支持报告</h2><p class="wc-muted">' + esc(data.school.name) + ' · ' + esc(data.school.className) + '</p></div>' + v.reportStatusBadge(report.status) + '</div>' +
          '<div class="wc-parent-report__confirm">' + icon('shield', 15) + '<span>班主任 ' + esc(report.confirmedBy) + ' 已确认' + (report.sentAt ? ' · 发送于 ' + esc(report.sentAt) : '') + '</span></div>' +
          '<p class="wc-parent-report__summary">' + esc(report.summary) + '</p>' +
          '<div class="wc-parent-report__sections">' + sections.map(function (sec) {
            return '<div class="wc-parent-section"><h3>' + esc(sec.title) + '</h3><p>' + esc(sec.body) + '</p></div>';
          }).join('') + '</div>' +
          '<div class="wc-parent-family"><span class="wc-eyebrow">家庭支持动作</span><p>' + esc(report.familyAction) + '</p></div>' +
          '<div class="wc-parent-note"><span class="wc-eyebrow">班主任想对您说</span><p>' + esc(report.note) + '</p></div>' +
          '<details class="wc-parent-evidence"><summary>查看报告依据（仅教师确认证据）</summary>' + v.evidenceList(report.evidence) + '</details>' +
          '<div class="wc-parent-report__actions">' +
            (report.status === 'sent' ? '<button type="button" class="wc-btn wc-btn--primary wc-btn--block" data-action="parent-confirm-receipt" data-student="' + esc(student.id) + '">' + icon('check', 15) + ' 确认收到</button>' : '<div class="wc-parent-received">' + icon('check', 15) + '<span>' + (report.status === 'receipt' ? '已提交家庭反馈' : '已确认收到') + '</span></div>') +
            '<div class="wc-inline-actions">' +
              '<button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="open-parent-feedback" data-student="' + esc(student.id) + '">反馈家庭困难</button>' +
              '<button type="button" class="wc-btn wc-btn--ghost wc-btn--sm" data-action="parent-contact-teacher" data-student="' + esc(student.id) + '">' + (report.communicationRequested ? '已申请沟通' : '申请与老师沟通') + '</button>' +
            '</div>' +
          '</div>' +
          (report.parentFeedback ? '<div class="wc-parent-feedback-note"><b>您的反馈</b><p>' + esc(report.parentFeedback) + '</p></div>' : '') +
        '</section>' +
        '<p class="wc-small-note wc-parent-boundary">' + icon('lock', 14) + ' 本页仅展示教师确认后的汇总。系统不做临床诊断，也不对学生贴标签。</p>' +
      '</div>';
  }

  function renderParentForest(state, student, report) {
    if (!report || report.status === 'draft') return parentWaiting(student);
    var tips = {
      fruit: '可以请孩子用自己的话讲一遍，家长只倾听，不急着纠正。',
      bloom: '可以问“哪一步最容易卡住？”，把问题说小一点，不直接给答案。',
      repeat: '可以请孩子隔一天再讲一次，或在作业前用两分钟复述关键步骤。',
      unlit: '现在不需要额外加题，保持课堂节奏和作息即可。'
    };
    return '' +
      '<div class="wc-stack">' +
        '<section class="wc-card wc-parent-forest-hero"><span class="wc-eyebrow">知识森林 · 家长版</span><h2>' + esc(student.name) + ' 的知识森林</h2><p>这里不显示分数和排名，只显示知识点当前处于未点亮、开花还是结果。</p></section>' +
        '<div class="wc-stack wc-stack--sm">' + D.KNOWLEDGE_POINTS.map(function (kp) {
          var stage = student.knowledge[kp.id] || 'unlit';
          return '<section class="wc-card wc-parent-kp-card wc-parent-kp-card--' + stage + '"><div class="wc-parent-kp-card__head"><div><b>' + esc(kp.name) + '</b><small>' + esc(kp.unit) + '</small></div>' + v.stagePill(stage) + '</div><p>' + esc(D.stageMeta(stage).meaning) + '。' + esc(kp.short) + '。</p><div class="wc-parent-kp-card__tip">' + icon('message', 14) + '<span>' + esc(tips[stage]) + '</span></div></section>';
        }).join('') + '</div>' +
        '<section class="wc-card"><span class="wc-eyebrow">本周变化</span><h3>从一个节点到下一小步</h3><div class="wc-timeline-list wc-timeline-list--compact"><article class="wc-timeline-item"><div class="wc-timeline-item__rail"><span>1</span><i></i></div><div class="wc-timeline-item__body"><div class="wc-timeline-item__head"><b>导数定义</b><time>本周</time></div><p>已经结果，孩子能够解释导数定义的基本含义。</p></div></article><article class="wc-timeline-item"><div class="wc-timeline-item__rail"><span>2</span><i></i></div><div class="wc-timeline-item__body"><div class="wc-timeline-item__head"><b>单调区间</b><time>本周</time></div><p>出现开花，已由学科助教准备最小支持，等待孩子练习验证。</p></div></article></div></section>' +
      '</div>';
  }

  function renderParentPsych(state, student, report) {
    if (!report || report.status === 'draft') return parentWaiting(student);
    var emotion = student.emotion || { label: '待观察', confidence: 0, note: '暂无足够证据。' };
    var summary = v.stageSummary(student);
    return '' +
      '<div class="wc-stack">' +
        '<section class="wc-card wc-parent-psych-hero"><span class="wc-eyebrow">心理分析 · 家长版</span><h2>' + esc(student.name) + ' 的学习支持摘要</h2><p>认知与情绪分开呈现。这里展示的是课堂中的学习情境线索，不是心理诊断。</p></section>' +
        '<section class="wc-card wc-channel-card wc-channel-card--cognition"><div class="wc-card__head"><div><span class="wc-eyebrow">认知观察</span><h3>目前的学科进展</h3></div>' + v.badge('结果 ' + summary.fruit + ' · 开花 ' + summary.bloom + ' · 需重复 ' + summary.repeat, 'olive') + '</div><p>' + esc(report.sections.filter(function (s) { return s.title.indexOf('学习') >= 0; })[0] ? report.sections.filter(function (s) { return s.title.indexOf('学习') >= 0; })[0].body : report.summary) + '</p><div class="wc-parent-still-unknown"><b>当前仍不知道什么</b><p>还需要一次课堂练习来确认孩子能否独立迁移，不在家庭中额外加压或提前下结论。</p></div></section>' +
        '<section class="wc-card wc-channel-card wc-channel-card--emotion"><div class="wc-card__head"><div><span class="wc-eyebrow">情绪观察</span><h3>课堂中的表达线索</h3></div>' + v.badge(emotion.label, 'ochre') + '</div><p>' + esc(report.includeEmotion === false ? '教师本次未纳入情绪摘要。' : emotion.note) + '</p><div class="wc-parent-confidence"><span>证据置信度</span>' + v.progressBar(Math.round((emotion.confidence || 0) * 100), 'ochre') + '<b>' + Math.round((emotion.confidence || 0) * 100) + '%</b></div><div class="wc-parent-still-unknown"><b>当前仍不知道什么</b><p>仅凭一次课堂表达不能判断原因，需要班主任或咨询师在授权范围内进一步了解。</p></div></section>' +
        '<section class="wc-card wc-parent-action-card"><span class="wc-eyebrow">在家可以做的一件事</span><h3>先连接，再帮助</h3><p>' + esc(report.familyAction) + '</p><div class="wc-inline-actions"><button type="button" class="wc-btn wc-btn--primary wc-btn--sm" data-action="parent-contact-teacher" data-student="' + esc(student.id) + '">' + (report.communicationRequested ? '已申请与老师沟通' : '申请与老师沟通') + '</button><button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="select-parent-page" data-page="report">返回汇总报告</button></div></section>' +
        '<p class="wc-small-note wc-parent-boundary">' + icon('shield', 14) + ' 系统不做临床诊断、不贴人格标签，也不把情绪线索当成事实结论。</p>' +
      '</div>';
  }

  D.views.parent = function (state) {
    var data = state.data;
    var student = parentStudent(state);
    var report = parentReport(data, student.id);
    var page = state.ui.parentPage || 'report';
    var body = page === 'forest' ? renderParentForest(state, student, report) : page === 'psych' ? renderParentPsych(state, student, report) : renderParentReport(state, student, report);
    var bottomNav = '' +
      v.bottomNavButton(page === 'report', 'select-parent-page', 'report', 'clipboard', '汇总报告', report && report.status === 'sent' ? 1 : '') +
      v.bottomNavButton(page === 'forest', 'select-parent-page', 'forest', 'tree', '知识森林', '') +
      v.bottomNavButton(page === 'psych', 'select-parent-page', 'psych', 'brain', '心理分析', '');

    return '' +
      '<div class="wc-surface wc-surface--phone wc-parent-surface" data-surface="parent">' +
        '<div class="wc-phone-stage"><div class="wc-phone-frame">' +
          '<div class="wc-wechat-bar"><span class="wc-wechat-back">‹</span><b>微信 · Tender 家长端</b><button type="button" class="wc-text-btn" data-action="navigate" data-surface="hub">演示导航</button></div>' +
          '<div class="wc-app-head"><div class="wc-app-head__title"><span class="wc-app-kicker">家长微信端 · 无需安装企业微信</span><h1>' + esc(student.name) + '的家长端</h1></div><div class="wc-app-head__actions">' + v.avatar(student.initial, student.tone, 'wc-avatar--sm') + '</div></div>' +
          '<div class="wc-parent-control"><label><span>演示孩子</span><select data-action="change-parent-child" aria-label="切换演示孩子">' + data.students.map(function (s) { return '<option value="' + s.id + '" ' + (s.id === student.id ? 'selected' : '') + '>' + esc(s.name) + '</option>'; }).join('') + '</select></label><span class="wc-small-note">真实账号仅绑定本人子女</span></div>' +
          '<div class="wc-phone-scroll" id="app-main">' + body + '</div>' +
          '<nav class="wc-bottom-nav" aria-label="家长端固定导航">' + bottomNav + '</nav>' +
        '</div></div>' +
        (D.views.overlays ? D.views.overlays(state) : '') +
      '</div>';
  };
})();