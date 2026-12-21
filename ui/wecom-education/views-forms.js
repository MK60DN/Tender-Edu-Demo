/* Tender Education · 企业微信第三方应用 DEMO · 抽屉、模态框与表单 */
(function () {
  'use strict';
  var D = window.TenderDemo;
  var v = D.v;
  var esc = v.esc;
  var icon = v.icon;

  function getReport(data, studentId) {
    return (data.reports || []).find(function (r) { return r.studentId === studentId; }) || null;
  }

  function taskOverlay(state, task) {
    var data = state.data;
    var type = D.TASK_TYPES[task.type] || D.TASK_TYPES.subject;
    var student = D.getStudent(data, task.studentId);
    var others = D.ROLE_ORDER.filter(function (rid) { return rid !== task.role; });
    var deepTab = task.type === 'homework' ? 'grading' : task.type === 'subject' || task.type === 'assistant' || task.type === 'emotion' ? 'timeline' : task.type === 'parent' ? 'forest' : 'psych';
    return v.drawer({
      kicker: type.label + ' · ' + task.priority + '优先',
      title: task.title,
      body: '' +
        '<div class="wc-drawer-meta">' +
          '<div>' + v.taskStatusBadge(task.status) + v.badge(task.due, 'muted') + '</div>' +
          (student ? v.personBadge(data, student.id) : '') +
          '<span class="wc-meta-dot">' + icon('tree', 14) + esc(v.kpName(task.kpId)) + '</span>' +
        '</div>' +
        '<div class="wc-drawer-block"><h3>为什么出现这条任务</h3><p>' + esc(task.evidence) + '</p><span class="wc-small-note">来源：' + esc(task.source) + ' · 由 Tender 规则生成候选，等待教师确认</span></div>' +
        '<div class="wc-drawer-block wc-drawer-block--agent"><h3>' + icon('spark', 15) + ' 天使建议（不是最终结论）</h3><p>' + esc(task.proposal) + '</p></div>' +
        (student ? '<div class="wc-drawer-block"><h3>学生当前状态</h3><div class="wc-separate-channels"><div class="wc-channel-box"><span>认知通道</span><b>' + v.stageSummary(student).fruit + ' 个结果 · ' + v.stageSummary(student).bloom + ' 个开花</b></div><div class="wc-channel-box"><span>情绪通道</span><b>' + esc(student.emotion.label) + ' · 置信度 ' + Math.round(student.emotion.confidence * 100) + '%</b></div></div><p class="wc-student-voice">' + esc(student.voice) + '</p></div>' : '') +
        (task.status !== 'done' ? '' +
          '<div class="wc-drawer-block"><h3>转交任务</h3><div class="wc-delegate-row"><select id="delegate-role-select" class="wc-select" aria-label="选择转交对象">' + others.map(function (rid) { var r = D.getRole(rid); return '<option value="' + rid + '">' + esc(r.label) + ' · ' + esc(r.name) + '</option>'; }).join('') + '</select><button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="delegate-task" data-id="' + esc(task.id) + '">转交</button></div></div>' : ''),
      footer: '' +
        '<div class="wc-drawer-actions">' +
          (task.status !== 'done' ? '<button type="button" class="wc-btn wc-btn--primary wc-btn--block" data-action="toggle-task-done" data-id="' + esc(task.id) + '">' + icon('check', 15) + ' 确认完成并写入证据链</button>' : '') +
          '<div class="wc-inline-actions">' +
            '<button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="open-deep" data-tab="' + esc(deepTab) + '">打开课堂总树展开工作区</button>' +
            (student ? '<button type="button" class="wc-btn wc-btn--ghost wc-btn--sm" data-action="open-student" data-id="' + esc(student.id) + '">学生系统面板</button>' : '') +
          '</div>' +
        '</div>'
    });
  }

  function studentOverlay(state, student) {
    var data = state.data;
    var summary = v.stageSummary(student);
    var bloomKp = D.KNOWLEDGE_POINTS.find(function (kp) { return student.knowledge[kp.id] === 'bloom'; }) || D.KNOWLEDGE_POINTS.find(function (kp) { return student.knowledge[kp.id] === 'repeat'; });
    var kpId = bloomKp ? bloomKp.id : 'kp_mono';
    var schemeId = data.meta.collectionScheme || 'full';
    var scheme = (data.schemes || []).find(function (s) { return s.id === schemeId; }) || { short: '全手环 + 作业', label: '全手环方案 + 作业方案' };
    var band = student.wristband ? (schemeId === 'full' ? student.wristband.full : student.wristband.low) : null;
    var wristbandBlock = '<div class="wc-drawer-block"><h3>手环与情绪通道 · ' + esc(scheme.short) + '</h3>' +
      (band
        ? '<p><b>' + esc(band.type) + '</b> · ' + esc(band.summary) + ' · 信号质量 ' + esc(band.quality === 'good' ? '良好' : '一般') + '</p><span class="wc-small-note">HRV/ECG 只进入情绪/负荷通道，不进入认知坐标，不做临床诊断。</span>'
        : '<p>本课未佩戴手环，显示“无生理通道证据”。</p><span class="wc-small-note">低手环方案不推断、不补值；认知状态仍由外部文本、教师观察和作业决定。</span>') +
      '</div>';
    return v.drawer({
      kicker: '学生系统面板 · 教师确认后查看',
      title: student.name + ' · ' + data.school.className,
      body: '' +
        '<div class="wc-student-panel-head">' + v.avatar(student.initial, student.tone) + '<div><b>' + esc(student.name) + '</b><small>更新于 ' + esc(student.updatedAt) + ' · ' + esc(student.support) + '</small></div>' + v.badge(student.support, student.supportTone || 'muted') + '</div>' +
        '<div class="wc-separate-channels">' +
          '<div class="wc-channel-box"><span>认知通道</span><b>' + summary.fruit + ' 个结果 · ' + summary.bloom + ' 个开花 · ' + summary.repeat + ' 个需重复</b><small>知识点状态独立记录</small></div>' +
          '<div class="wc-channel-box"><span>情绪通道</span><b>' + esc(student.emotion.label) + '</b><small>置信度 ' + Math.round(student.emotion.confidence * 100) + '% · 学习情境线索</small></div>' +
        '</div>' +
        '<div class="wc-drawer-block"><h3>知识树位置</h3><div class="wc-kp-mini-grid">' + D.KNOWLEDGE_POINTS.map(function (kp) {
          var st = student.knowledge[kp.id] || 'unlit';
          return '<div class="wc-kp-mini wc-kp-mini--' + st + '"><span>' + D.stageMeta(st).label + '</span><b>' + esc(kp.name) + '</b></div>';
        }).join('') + '</div></div>' +
        '<div class="wc-drawer-block"><h3>教师确认证据</h3>' + v.evidenceList(student.evidence) + '</div>' +
        '<div class="wc-drawer-block"><h3>学生声音</h3><p class="wc-student-voice">' + esc(student.voice) + '</p></div>' +
        '<div class="wc-drawer-block"><h3>情绪通道证据</h3><p>' + esc(student.emotion.note) + '</p><span class="wc-small-note">情绪是独立通道；当前只是待验证的学习情境线索，不是临床诊断。</span></div>' +
        wristbandBlock,
      footer: '' +
        '<div class="wc-drawer-actions">' +
          '<div class="wc-inline-actions">' +
            '<button type="button" class="wc-btn wc-btn--primary wc-btn--sm" data-action="create-support-task" data-student="' + esc(student.id) + '" data-role="assistant" data-type="assistant" data-kp="' + esc(kpId) + '" data-title="为' + esc(student.name) + '准备学科支持候选">' + icon('spark', 14) + ' 助教支持</button>' +
            '<button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="create-support-task" data-student="' + esc(student.id) + '" data-role="homeroom" data-type="emotion" data-kp="' + esc(kpId) + '" data-title="跟进' + esc(student.name) + '的学习情绪线索">' + icon('heart', 14) + ' 班主任关怀</button>' +
            '<button type="button" class="wc-btn wc-btn--ghost wc-btn--sm" data-action="create-support-task" data-student="' + esc(student.id) + '" data-role="counselor" data-type="counsel" data-kp="' + esc(kpId) + '" data-title="复核' + esc(student.name) + '的支持摘要">' + icon('shield', 14) + ' 咨询师复核</button>' +
          '</div>' +
          '<button type="button" class="wc-btn wc-btn--secondary wc-btn--block" data-action="open-deep" data-tab="psych">进入心理分析 ' + icon('arrow', 14) + '</button>' +
        '</div>'
    });
  }

  function reportOverlay(state, report) {
    var data = state.data;
    var student = D.getStudent(data, report.studentId);
    var isDraft = report.status === 'draft';
    var sections = (report.sections || []).filter(function (sec) { return report.includeEmotion !== false || sec.title.indexOf('情绪') === -1; });
    var body = '' +
      '<div class="wc-report-preview">' +
        '<div class="wc-report-preview__head"><div><span class="wc-eyebrow">' + esc(data.school.name) + ' · ' + esc(data.school.className) + '</span><h3>' + esc(student ? student.name : '学生') + ' · ' + esc(report.week) + ' 家长反馈</h3></div>' + v.reportStatusBadge(report.status) + '</div>' +
        '<div class="wc-report-preview__confirm">' + icon('shield', 14) + ' ' + esc(report.confirmedBy) + ' · 教师确认版</div>' +
        '<p class="wc-report-preview__summary">' + esc(report.summary) + '</p>' +
        '<div class="wc-report-preview__sections">' + sections.map(function (sec) { return '<div class="wc-report-section"><h4>' + esc(sec.title) + '</h4><p>' + esc(sec.body) + '</p></div>'; }).join('') + '</div>' +
        '<div class="wc-report-preview__family"><span>家庭支持动作</span><p>' + esc(report.familyAction) + '</p></div>' +
        '<div class="wc-report-preview__family"><span>报告依据</span>' + v.evidenceList(report.evidence) + '</div>' +
        (report.sentAt ? '<div class="wc-report-preview__sent">' + icon('send', 14) + ' 已发送：' + esc(report.sentAt) + (report.readAt ? ' · 已读：' + esc(report.readAt) : '') + '</div>' : '') +
        (report.parentFeedback ? '<div class="wc-parent-feedback-note"><b>家长反馈</b><p>' + esc(report.parentFeedback) + '</p></div>' : '') +
      '</div>';

    if (isDraft) {
      body += '' +
        '<form class="wc-report-form" data-action="submit-report" data-student="' + esc(report.studentId) + '">' +
          '<label class="wc-check-row"><input type="checkbox" name="includeEmotion" ' + (report.includeEmotion !== false ? 'checked' : '') + ' /> <span>包含教师已确认的情绪支持摘要</span></label>' +
          '<label class="wc-field"><span>班主任备注（会显示在家长端）</span><textarea name="note" rows="3">' + esc(report.note) + '</textarea></label>' +
          '<div class="wc-form-note">' + icon('lock', 14) + ' 只发送教师确认后的汇总；不包含外部原始音频、其他学生和 AI 未确认候选。</div>' +
          '<div class="wc-inline-actions"><button type="submit" class="wc-btn wc-btn--primary wc-btn--block">' + icon('send', 15) + ' 确认并发送到家长微信端</button><button type="button" class="wc-btn wc-btn--secondary wc-btn--block" data-action="navigate" data-surface="parent" data-student="' + esc(report.studentId) + '">打开家长微信端预览</button></div>' +
        '</form>';
    } else {
      body += '<div class="wc-inline-actions wc-inline-actions--spaced"><button type="button" class="wc-btn wc-btn--primary wc-btn--block" data-action="navigate" data-surface="parent" data-student="' + esc(report.studentId) + '">打开家长微信端查看</button></div>';
    }

    return v.modal({
      kicker: '家长反馈 · 教师确认',
      title: (student ? student.name : '学生') + ' 的本周家长反馈',
      body: body,
      className: 'wc-modal--wide'
    });
  }

  function agentsOverlay(state) {
    var agents = state.data.agents || [];
    return v.modal({
      kicker: '多人 Agent 协作 · 天使只提出候选',
      title: '天使协作面板',
      body: '' +
        '<p class="wc-modal-note">每位天使只读取自己授权范围内的上下文；采纳后会生成一名教师的任务候选，仍需教师确认。</p>' +
        '<div class="wc-agent-grid wc-agent-grid--modal">' + agents.map(function (agent) {
          return '<article class="wc-agent-card ' + (agent.accepted ? 'is-accepted' : '') + '">' +
            '<div class="wc-agent-card__head"><span class="wc-agent-avatar">' + icon('spark', 17) + '</span><div><b>' + esc(agent.name) + '</b><small>' + esc(agent.scope) + '</small></div>' + v.badge(agent.accepted ? '已采纳' : agent.dismissed ? '已暂不采纳' : '待确认', agent.accepted ? 'success' : agent.dismissed ? 'muted' : 'warning') + '</div>' +
            '<p class="wc-agent-card__proposal">' + esc(agent.proposal) + '</p>' +
            '<div class="wc-agent-card__foot"><button type="button" class="wc-btn wc-btn--primary wc-btn--xs" data-action="accept-agent" data-id="' + esc(agent.id) + '" ' + ((agent.accepted || agent.dismissed) ? 'disabled' : '') + '>' + (agent.accepted ? '已采纳' : agent.dismissed ? '已暂不采纳' : '采纳') + '</button><button type="button" class="wc-btn wc-btn--ghost wc-btn--xs" data-action="dismiss-agent" data-id="' + esc(agent.id) + '" ' + (agent.dismissed ? 'disabled' : '') + '>暂不采纳</button></div>' +
          '</article>';
        }).join('') + '</div>',
      footer: '<div class="wc-inline-actions"><button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="open-deep" data-tab="agents">进入完整天使协作</button><button type="button" class="wc-btn wc-btn--ghost wc-btn--sm" data-action="close-overlay">关闭</button></div>'
    });
  }

  function connectorOverlay(state) {
    var c = state.data.connector;
    return v.modal({
      kicker: 'WECOM CONNECTOR · 本地模拟',
      title: '企业微信第三方应用连接器状态',
      body: '' +
        '<div class="wc-kv-grid wc-kv-grid--modal">' +
          '<div><span>企业</span><b>' + esc(c.corpName) + '</b></div>' +
          '<div><span>学校租户</span><b>' + esc(c.tenantId) + '</b></div>' +
          '<div><span>corp_id（演示）</span><b>' + esc(c.corpId) + '</b></div>' +
          '<div><span>agent_id（演示）</span><b>' + esc(c.agentId) + '</b></div>' +
          '<div><span>版本</span><b>' + esc(c.version) + '</b></div>' +
          '<div><span>最后同步</span><b>' + esc(c.lastSync) + '</b></div>' +
        '</div>' +
        '<div class="wc-drawer-block"><h3>已授权范围</h3><div class="wc-scope-list">' + c.scopes.map(function (s) { return '<span>' + icon('check', 13) + esc(s) + '</span>'; }).join('') + '</div></div>' +
        '<div class="wc-drawer-block"><h3>最近事件</h3><div class="wc-event-list">' + c.events.map(function (e) { return '<div class="wc-event"><time>' + esc(e.time) + '</time><div><b>' + esc(e.name) + '</b><small>' + esc(e.detail) + '</small></div></div>'; }).join('') + '</div></div>' +
        '<p class="wc-small-note">当前连接为本地模拟状态；真实第三方应用需要企业管理员安装授权、corp_id/agent_id、OAuth 与事件回调配置。解除安装流程：停止通讯录同步与消息发送 → 记录操作者与时间 → 按合同进入保留或删除 → 写入审计。</p>',
      footer: '<div class="wc-inline-actions"><button type="button" class="wc-btn wc-btn--ghost wc-btn--sm" data-action="close-overlay">关闭</button></div>'
    });
  }

  function gradeEditOverlay(state) {
    var data = state.data;
    var ctx = state.ui.overlayContext || {};
    var batch = (data.batches || []).find(function (b) { return b.id === ctx.batchId; }) || (data.batches || [])[0];
    var sub = batch ? (batch.submissions || []).find(function (s) { return s.id === ctx.submissionId; }) : null;
    if (!batch || !sub) return '';
    var student = D.getStudent(data, sub.studentId);
    return v.modal({
      kicker: '修改批改候选 · 教师确认',
      title: (student ? student.name : '学生') + ' · ' + sub.question,
      body: '' +
        '<form class="wc-report-form" data-action="submit-grade-edit" data-batch="' + esc(batch.id) + '" data-submission="' + esc(sub.id) + '">' +
          '<div class="wc-drawer-block"><h3>学生作答</h3><p>' + esc(sub.answer) + '</p></div>' +
          '<label class="wc-field"><span>教师批改结论（会写入证据链）</span><textarea name="candidate" rows="4">' + esc(sub.candidate) + '</textarea></label>' +
          '<label class="wc-check-row"><input type="checkbox" name="confirm" checked /> <span>保存后确认为教师批改结论</span></label>' +
          '<div class="wc-form-note">' + icon('shield', 14) + ' 任何结果都以教师确认为准，AI 候选不会直接写入证据链。</div>' +
          '<div class="wc-inline-actions"><button type="submit" class="wc-btn wc-btn--primary wc-btn--sm">' + icon('check', 14) + ' 保存并确认</button><button type="button" class="wc-btn wc-btn--ghost wc-btn--sm" data-action="close-overlay">取消</button></div>' +
        '</form>'
    });
  }

  function parentFeedbackOverlay(state) {
    var data = state.data;
    var student = D.getStudent(data, state.ui.overlayContext && state.ui.overlayContext.studentId) || data.students[0];
    return v.modal({
      kicker: '家长反馈 · 回到班主任任务队列',
      title: '反馈家庭困难',
      body: '' +
        '<form class="wc-report-form" data-action="submit-parent-feedback" data-student="' + esc(student.id) + '">' +
          '<p class="wc-modal-note">您的反馈只用于帮助班主任提供更合适的支持，不会公开给其他家长或学生。</p>' +
          '<fieldset class="wc-radio-group"><legend>最接近您当前情况的是</legend>' +
            '<label><input type="radio" name="reason" value="时间不足" /> 时间不足</label>' +
            '<label><input type="radio" name="reason" value="不知道如何开口" checked /> 不知道如何开口</label>' +
            '<label><input type="radio" name="reason" value="需要学习方法" /> 需要具体的学习方法</label>' +
            '<label><input type="radio" name="reason" value="暂无" /> 暂无，只想确认收到</label>' +
          '</fieldset>' +
          '<label class="wc-field"><span>想补充的话（可选）</span><textarea name="detail" rows="3" placeholder="例如：孩子最近作业时间比较晚，想了解怎么安排。"></textarea></label>' +
          '<div class="wc-inline-actions"><button type="submit" class="wc-btn wc-btn--primary wc-btn--sm">' + icon('send', 14) + ' 提交反馈</button><button type="button" class="wc-btn wc-btn--ghost wc-btn--sm" data-action="close-overlay">取消</button></div>' +
        '</form>'
    });
  }

  function drilldownOverlay(state) {
    var data = state.data;
    var student = D.getStudent(data, state.ui.overlayContext && state.ui.overlayContext.studentId) || data.students[0];
    return v.modal({
      kicker: '受控下钻 · 需要事由、范围与期限',
      title: '申请查看 ' + student.name + ' 的支持摘要',
      body: '' +
        '<form class="wc-report-form" data-action="submit-drilldown" data-student="' + esc(student.id) + '">' +
          '<div class="wc-form-note">' + icon('lock', 14) + ' 校级默认只读聚合。受控下钻禁止回放原始音频、禁止导出原始对话、禁止改写教师确认事实。</div>' +
          '<label class="wc-field"><span>申请事由（必填）</span><textarea name="reason" rows="3" required placeholder="例如：复核连续三次课堂情绪线索，判断是否需要咨询师支持。"></textarea></label>' +
          '<label class="wc-field"><span>授权范围</span><select name="scope"><option value="仅支持摘要">仅支持摘要</option><option value="单个学生摘要">单个学生摘要</option><option value="本班聚合">本班聚合</option></select></label>' +
          '<label class="wc-field"><span>有效期</span><select name="duration"><option value="3600000">1 小时</option><option value="86400000" selected>24 小时</option><option value="604800000">7 天</option></select></label>' +
          '<div class="wc-inline-actions"><button type="submit" class="wc-btn wc-btn--primary wc-btn--sm">' + icon('shield', 14) + ' 提交并记录审计</button><button type="button" class="wc-btn wc-btn--ghost wc-btn--sm" data-action="close-overlay">取消</button></div>' +
        '</form>'
    });
  }

  function uninstallOverlay() {
    return v.modal({
      kicker: '解除安装流程 · 仅说明，不执行',
      title: '企业解除第三方应用授权时会发生什么',
      body: '' +
        '<div class="wc-uninstall-steps">' +
          '<div><span>1</span><div><b>停止同步与发送</b><p>企业微信回调解除安装后，Connector 立即停止通讯录同步和消息发送。</p></div></div>' +
          '<div><span>2</span><div><b>记录操作者与时间</b><p>记录 corp_id、agent_id、解除时间、操作者和受影响租户。</p></div></div>' +
          '<div><span>3</span><div><b>按合同进入保留或删除</b><p>依据学校合同与数据治理约定，进入保留期或删除流程；删除动作会生成审计回执。</p></div></div>' +
          '<div><span>4</span><div><b>恢复与重新安装</b><p>重新安装后重新完成授权、角色映射和最小必要通讯录同步，不继承旧会话票据。</p></div></div>' +
        '</div>' +
        '<p class="wc-small-note">当前为本地 DEMO，不会真正解除任何企业微信授权。</p>',
      footer: '<div class="wc-inline-actions"><button type="button" class="wc-btn wc-btn--ghost wc-btn--sm" data-action="close-overlay">我知道，关闭</button></div>'
    });
  }

  D.views.overlays = function (state) {
    var overlay = state.ui.overlay;
    if (!overlay) return '';
    var data = state.data;
    var ctx = state.ui.overlayContext || {};
    var overlayId = overlay.id || ctx.id;
    if (overlay.type === 'task') {
      var task = (data.tasks || []).find(function (t) { return t.id === overlayId; });
      return task ? taskOverlay(state, task) : '';
    }
    if (overlay.type === 'student') {
      var student = D.getStudent(data, overlayId);
      return student ? studentOverlay(state, student) : '';
    }
    if (overlay.type === 'report') {
      var report = getReport(data, overlay.studentId || ctx.studentId);
      return report ? reportOverlay(state, report) : '';
    }
    if (overlay.type === 'agents') return agentsOverlay(state);
    if (overlay.type === 'connector') return connectorOverlay(state);
    if (overlay.type === 'grade-edit') return gradeEditOverlay(state);
    if (overlay.type === 'parent-feedback') return parentFeedbackOverlay(state);
    if (overlay.type === 'drilldown') return drilldownOverlay(state);
    if (overlay.type === 'uninstall') return uninstallOverlay(state);
    return '';
  };
})();