/* Tender Education · 企业微信第三方应用 DEMO · 演示导航与教师工作台 */
(function () {
  'use strict';
  var D = window.TenderDemo;
  var v = D.v;
  var esc = v.esc;
  var icon = v.icon;

  function tasksForRole(data, roleId) {
    return (data.tasks || []).filter(function (task) { return task.role === roleId; });
  }

  function roleTaskCounts(data, roleId) {
    var tasks = tasksForRole(data, roleId);
    return {
      all: tasks.length,
      pending: tasks.filter(function (t) { return t.status === 'pending'; }).length,
      inProgress: tasks.filter(function (t) { return t.status === 'in_progress'; }).length,
      done: tasks.filter(function (t) { return t.status === 'done'; }).length,
      tasks: tasks
    };
  }

  function allBloomStudents(data) {
    return (data.students || []).filter(function (student) {
      return Object.keys(student.knowledge || {}).some(function (kpId) { return student.knowledge[kpId] === 'bloom'; });
    });
  }

  function pendingHomeworkCount(data) {
    return (data.batches || []).reduce(function (sum, batch) {
      return sum + (batch.submissions || []).filter(function (s) { return s.status === 'draft' || s.status === 'manual'; }).length;
    }, 0);
  }

  function draftReportCount(data) {
    return (data.reports || []).filter(function (report) { return report.status === 'draft'; }).length;
  }

  D.views.hub = function (state) {
    var data = state.data;
    var connector = data.connector;
    var pendingTasks = (data.tasks || []).filter(function (t) { return t.status !== 'done'; }).length;
    var surfaces = [
      {
        key: 'staff', number: '01', tag: 'WECOM THIRD-PARTY APP', title: '企业微信第三方应用',
        desc: '教师、班主任、学科老师、心理咨询师与助教任务负责人共用一个入口。固定四页：每日任务、上课状态、作业状态、家长反馈。',
        cta: '打开教师工作台 →', icon: 'clipboard', tone: 'olive'
      },
      {
        key: 'deep', number: '02', tag: 'TENDER DEEP H5 / PWA', title: 'Tender 深度工作台',
        desc: '承接长录音时间线、批量作业批改、学生系统面板、知识森林、心理分析与多人 Agent 协作。',
        cta: '打开深度 H5 →', icon: 'spark', tone: 'blue'
      },
      {
        key: 'school', number: '03', tag: 'SCHOOL METAMETA WEB', title: '校级 Metameta 控制台',
        desc: '独立桌面 Web，固定五页：总览、待审批、教师支持、风险与审计、资源与授权。',
        cta: '打开学校控制台 →', icon: 'shield', tone: 'mauve'
      },
      {
        key: 'parent', number: '04', tag: 'PARENT WECHAT H5', title: '家长微信端',
        desc: '家长无需安装企业微信，在微信端查看教师确认后的汇总报告、知识森林与心理分析摘要。',
        cta: '打开家长微信端 →', icon: 'message', tone: 'ochre'
      }
    ];

    return '' +
      '<div class="wc-page wc-hub">' +
        v.topBrand('企业微信第三方应用 · 可交互 DEMO',
          '<span class="wc-demo-pill">DEMO · 模拟数据</span>' +
          '<button type="button" class="wc-btn wc-btn--ghost wc-btn--sm" data-action="open-connector">连接器状态</button>' +
          '<button type="button" class="wc-btn wc-btn--ghost wc-btn--sm" data-action="reset-demo">重置演示</button>'
        ) +
        '<main class="wc-hub-main" id="app-main">' +
          '<section class="wc-hero">' +
            '<div class="wc-hero__copy">' +
              '<div class="wc-eyebrow">ENTERPRISE WECHAT · THIRD-PARTY APP · E0 INTERACTIVE DEMO</div>' +
              '<h1>从企业微信工作台，<br><em>进入一所学校真实的一天。</em></h1>' +
              '<p>教师、班主任、学科老师、心理咨询师和助教任务负责人共用一个企业微信第三方应用；重任务进入 Tender 深度 H5/PWA；校级 Metameta 使用独立 Web 控制台；家长在微信端接收教师确认后的报告。</p>' +
              '<div class="wc-hero__actions">' +
                '<button type="button" class="wc-btn wc-btn--primary" data-action="navigate" data-surface="staff">从企业微信进入教师工作台 ' + icon('arrow', 16) + '</button>' +
                '<button type="button" class="wc-btn wc-btn--secondary" data-action="navigate" data-surface="deep">打开 Tender 深度 H5</button>' +
              '</div>' +
              '<div class="wc-hero__proof"><span>' + icon('check', 14) + ' 4 个固定工作台页面</span><span>' + icon('check', 14) + ' 5 个校级治理页面</span><span>' + icon('check', 14) + ' 3 个家长端页面</span></div>' +
            '</div>' +
            '<div class="wc-hero__stage" aria-label="企业微信工作台预览">' +
              '<div class="wc-mock-phone">' +
                '<div class="wc-mock-phone__bar"><span class="wc-wecom-mark">企</span><span>企业微信 · 工作台</span><small>' + esc(connector.corpName) + '</small></div>' +
                '<div class="wc-mock-phone__app">' +
                  '<div class="wc-mock-phone__app-head"><span class="wc-brand__mark wc-brand__mark--sm">T</span><div><b>Tender Education</b><small>第三方应用 · 已安装</small></div></div>' +
                  '<div class="wc-mock-phone__grid">' +
                    '<span>' + icon('clipboard', 18) + '每日任务<i>' + pendingTasks + '</i></span>' +
                    '<span>' + icon('mic', 18) + '上课状态</span>' +
                    '<span>' + icon('camera', 18) + '作业状态</span>' +
                    '<span>' + icon('message', 18) + '家长反馈</span>' +
                  '</div>' +
                  '<div class="wc-mock-phone__task"><span class="wc-live-dot"></span><div><b>今日 6 条候选任务</b><small>天使已生成建议，等待教师确认</small></div></div>' +
                '</div>' +
              '</div>' +
              '<div class="wc-hero__stamp"><b>E0 · 可交互演示</b><span>真实企业微信授权、ASR/OCR 与家长微信通道待接入</span></div>' +
            '</div>' +
          '</section>' +

          '<section class="wc-section">' +
            v.sectionTitle('FOUR SURFACES · ONE EVIDENCE CHAIN', '四个产品面，围绕同一个学生', '不是把功能堆在一起，而是让每个角色只看自己需要的那一面。') +
            '<div class="wc-surface-grid">' +
              surfaces.map(function (surface) {
                return '<article class="wc-surface-card wc-surface-card--' + surface.tone + '">' +
                  '<div class="wc-surface-card__top"><span class="wc-surface-card__number">' + surface.number + '</span><span class="wc-surface-card__icon">' + icon(surface.icon, 20) + '</span></div>' +
                  '<span class="wc-eyebrow">' + surface.tag + '</span>' +
                  '<h3>' + surface.title + '</h3><p>' + surface.desc + '</p>' +
                  '<button type="button" class="wc-text-link" data-action="navigate" data-surface="' + surface.key + '">' + surface.cta + '</button>' +
                '</article>';
              }).join('') +
            '</div>' +
          '</section>' +

          '<section class="wc-hub-columns">' +
            '<div class="wc-card wc-connector-card">' +
              '<div class="wc-card__head"><div><span class="wc-eyebrow">WECOM CONNECTOR</span><h3>企业微信连接器</h3></div>' + v.badge(connector.installed ? '已安装 · 本地模拟' : '未安装', connector.installed ? 'success' : 'muted') + '</div>' +
              '<div class="wc-kv-grid">' +
                '<div><span>学校租户</span><b>' + esc(connector.tenantId) + '</b></div>' +
                '<div><span>企业 ID（演示）</span><b>' + esc(connector.corpId) + '</b></div>' +
                '<div><span>应用 ID（演示）</span><b>' + esc(connector.agentId) + '</b></div>' +
                '<div><span>上次同步</span><b>' + esc(connector.lastSync) + '</b></div>' +
              '</div>' +
              '<div class="wc-event-list">' +
                connector.events.slice(0, 3).map(function (e) { return '<div class="wc-event"><time>' + esc(e.time) + '</time><div><b>' + esc(e.name) + '</b><small>' + esc(e.detail) + '</small></div></div>'; }).join('') +
              '</div>' +
              '<button type="button" class="wc-btn wc-btn--secondary wc-btn--block" data-action="open-connector">查看连接器状态与解除安装流程</button>' +
            '</div>' +
            '<div class="wc-card wc-guide-card">' +
              '<div class="wc-card__head"><div><span class="wc-eyebrow">DEMO ROUTE</span><h3>六步走完一次完整闭环</h3></div>' + v.badge('约 3 分钟', 'olive') + '</div>' +
              '<ol class="wc-steps">' +
                '<li><b>进入教师工作台</b><span>在“每日任务”看班主任、学科、咨询师与助教的任务。</span></li>' +
                '<li><b>查看上课状态</b><span>推进模拟转写，观察“开花”如何生成最小支持候选。</span></li>' +
                '<li><b>打开深度 H5</b><span>确认作业批改、查看知识森林与独立情绪通道。</span></li>' +
                '<li><b>发送家长反馈</b><span>教师确认报告后，发送到家长微信端。</span></li>' +
                '<li><b>家长确认收到</b><span>在家长微信端确认回执、反馈家庭困难。</span></li>' +
                '<li><b>校级审批与审计</b><span>在独立 Web 控制台批准资源或受控下钻。</span></li>' +
              '</ol>' +
            '</div>' +
          '</section>' +

          '<section class="wc-boundary-note">' +
            '<div>' + icon('shield', 20) + '</div>' +
            '<div><b>演示边界</b><p>' + esc(data.meta.demoNotice) + ' 演示数据只保存在本机浏览器；页面中的企业微信连接、消息送达和外部联系人发送均为本地状态模拟，不代表真实接入、教学效果或临床诊断。</p></div>' +
          '</section>' +
        '</main>' +
      '</div>';
  };

  function renderTaskCard(state, task) {
    var data = state.data;
    var type = D.TASK_TYPES[task.type] || D.TASK_TYPES.subject;
    var typeIcon = icon(type.icon, 17);
    var student = D.getStudent(data, task.studentId);
    return '' +
      '<article class="wc-card wc-task-card" data-task-id="' + esc(task.id) + '">' +
        '<div class="wc-task-card__top">' +
          '<span class="wc-type-icon wc-type-icon--' + esc(type.tone) + '">' + typeIcon + '</span>' +
          '<div class="wc-task-card__title"><div class="wc-task-card__tags">' + v.badge(type.label, type.tone) + v.badge(task.priority + '优先', task.priority === '高' ? 'danger' : task.priority === '中' ? 'warning' : 'muted') + '</div><h3>' + esc(task.title) + '</h3></div>' +
          '<button type="button" class="wc-icon-btn" data-action="open-task" data-id="' + esc(task.id) + '" aria-label="打开任务">' + icon('chevron', 18) + '</button>' +
        '</div>' +
        '<div class="wc-task-card__meta">' +
          (student ? v.personBadge(data, student.id) : '') +
          '<span class="wc-meta-dot">' + icon('tree', 14) + esc(v.kpName(task.kpId)) + '</span>' +
        '</div>' +
        '<p class="wc-task-card__evidence">' + esc(task.evidence) + '</p>' +
        '<div class="wc-task-card__agent"><span>' + icon('spark', 14) + '天使建议</span><p>' + esc(task.proposal) + '</p></div>' +
        '<div class="wc-task-card__foot">' +
          '<span class="wc-task-card__source">' + icon('clock', 13) + esc(task.source) + ' · ' + esc(task.due) + '</span>' +
          '<div class="wc-task-card__actions">' + v.taskStatusBadge(task.status) + '<button type="button" class="wc-btn wc-btn--primary wc-btn--xs" data-action="open-task" data-id="' + esc(task.id) + '">打开处理</button></div>' +
        '</div>' +
      '</article>';
  }

  function renderTasksPage(state) {
    var data = state.data;
    var role = v.roleMeta(state.role);
    var counts = roleTaskCounts(data, state.role);
    var filter = state.ui.taskFilter || 'all';
    var filtered = counts.tasks.filter(function (task) { return filter === 'all' || task.status === filter; });
    var pendingAgents = (data.agents || []).filter(function (a) { return !a.accepted; }).length;

    return '' +
      '<div class="wc-stack">' +
        '<section class="wc-welcome-card">' +
          '<div><span class="wc-eyebrow">' + esc(data.school.week) + ' · ' + esc(data.school.className) + '</span><h2>' + esc(role.name) + '，今天先处理这 ' + counts.all + ' 件事</h2><p>天使只生成候选，确认权在你；原始录音与对话不会直接进入家长报告。</p></div>' +
          '<div class="wc-welcome-card__badge">' + v.avatar(role.initial, 'olive') + '<div><b>' + esc(role.label) + '</b><small>' + esc(role.scope) + '</small></div></div>' +
        '</section>' +
        '<div class="wc-stat-grid">' +
          v.statCard('待处理', counts.pending, '需要你判断', 'ochre') +
          v.statCard('进行中', counts.inProgress, '已有讨论或草稿', 'blue') +
          v.statCard('今日已完成', counts.done, '已写入证据链', 'olive') +
        '</div>' +
        '<button type="button" class="wc-agent-banner" data-action="open-agent-panel">' +
          '<span class="wc-agent-banner__icon">' + icon('spark', 20) + '</span>' +
          '<span class="wc-agent-banner__copy"><b>天使协作 · 多人 Agent</b><small>' + (pendingAgents ? pendingAgents + ' 条候选建议等待确认' : '本轮候选已处理') + ' · 点击查看每位天使在做什么</small></span>' +
          '<span class="wc-agent-banner__arrow">' + icon('chevron', 18) + '</span>' +
        '</button>' +
        '<div class="wc-filter-row" role="tablist" aria-label="任务筛选">' +
          [['all', '全部', counts.all], ['pending', '待处理', counts.pending], ['in_progress', '进行中', counts.inProgress], ['done', '已完成', counts.done]].map(function (item) {
            return '<button type="button" class="wc-chip ' + (filter === item[0] ? 'is-active' : '') + '" data-action="filter-tasks" data-filter="' + item[0] + '" role="tab" aria-selected="' + (filter === item[0]) + '">' + item[1] + '<span>' + item[2] + '</span></button>';
          }).join('') +
        '</div>' +
        (filtered.length
          ? '<div class="wc-stack wc-stack--sm">' + filtered.map(function (task) { return renderTaskCard(state, task); }).join('') + '</div>'
          : v.emptyState('这个筛选下没有任务', '切换筛选条件，或切换到其他演示身份查看对应任务。', '<button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="filter-tasks" data-filter="all">查看全部任务</button>')) +
        '<div class="wc-tip-card"><span>' + icon('shield', 16) + '</span><p>当前演示身份：<b>' + esc(role.label) + '</b>。切换身份会重新计算可见范围，不继承上一个角色的操作上下文。</p></div>' +
      '</div>';
  }

  function renderLessonPage(state) {
    var data = state.data;
    var lesson = data.lesson;
    var bloomStudents = allBloomStudents(data);
    var recent = lesson.segments.slice(-3).reverse();
    var kpStats = D.KNOWLEDGE_POINTS.map(function (kp) {
      var counts = { fruit: 0, bloom: 0, unlit: 0 };
      data.students.forEach(function (student) {
        var stage = (student.knowledge && student.knowledge[kp.id]) || 'unlit';
        counts[stage] = (counts[stage] || 0) + 1;
      });
      return { kp: kp, counts: counts };
    });

    return '' +
      '<div class="wc-stack">' +
        '<section class="wc-card wc-lesson-card">' +
          '<div class="wc-card__head"><div><span class="wc-eyebrow">课堂场景控制台 · 一堂课一个 SceneRun</span><h2>' + esc(lesson.title) + '</h2><p class="wc-muted">' + esc(lesson.className) + ' · 授课教师 ' + esc(lesson.teacher) + '（Human Metameta）</p></div>' +
            '<span class="wc-live-pill ' + (lesson.running ? 'is-live' : 'is-paused') + '">' + (lesson.running ? '<i class="wc-live-dot"></i>模拟转写中' : '已暂停') + '</span></div>' +
          '<div class="wc-lesson-meta">' +
            '<div><span>已进行</span><b>' + D.formatElapsed(lesson.elapsed) + '</b></div>' +
            '<div><span>当前阶段</span><b>' + esc(lesson.stages[lesson.stageIndex] || lesson.stages[0]) + '</b></div>' +
            '<div><span>检测到开花</span><b>' + bloomStudents.length + ' 位学生</b></div>' +
          '</div>' +
          '<div class="wc-stepper">' + lesson.stages.map(function (stage, i) {
            var cls = i < lesson.stageIndex ? 'is-done' : i === lesson.stageIndex ? 'is-active' : '';
            return '<div class="wc-stepper__item ' + cls + '"><span>' + (i < lesson.stageIndex ? icon('check', 12) : (i + 1)) + '</span><b>' + esc(stage) + '</b></div>';
          }).join('') + '</div>' +
          '<div class="wc-inline-actions">' +
            '<button type="button" class="wc-btn wc-btn--primary wc-btn--sm" data-action="advance-lesson">' + icon('play', 14) + ' 推进 10 秒课堂（模拟转写）</button>' +
            '<button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="toggle-lesson">' + icon(lesson.running ? 'pause' : 'play', 14) + (lesson.running ? ' 暂停采集' : ' 继续采集') + '</button>' +
            '<button type="button" class="wc-text-link" data-action="open-deep" data-tab="timeline">完整时间线 ' + icon('arrow', 14) + '</button>' +
          '</div>' +
          '<p class="wc-small-note">录音授权在本节课内一次开启，可随时手动暂停；教师确认前，转写不会变成学生结论。</p>' +
        '</section>' +

        '<section class="wc-card">' +
          '<div class="wc-card__head"><div><span class="wc-eyebrow">LIVE TRANSCRIPT · 最近 3 条</span><h3>课堂转写</h3></div><span class="wc-badge wc-badge--muted">演示识别</span></div>' +
          '<div class="wc-transcript-list">' + recent.map(function (seg) {
            return '<div class="wc-transcript"><time>' + esc(seg.time) + '</time><div><div class="wc-transcript__who"><b>' + esc(seg.speaker) + '</b><span>' + esc(seg.role) + '</span>' + (seg.studentId ? '<button type="button" class="wc-mini-link" data-action="open-student" data-id="' + esc(seg.studentId) + '">查看学生面板</button>' : '') + '</div><p>' + esc(seg.text) + '</p><div class="wc-transcript__tags">' + v.badge(v.kpName(seg.kpId), 'olive') + (seg.emotionHint ? v.badge(seg.emotionHint, 'ochre') : '') + '</div></div></div>';
          }).join('') + '</div>' +
        '</section>' +

        '<section class="wc-card">' +
          '<div class="wc-card__head"><div><span class="wc-eyebrow">KNOWLEDGE NODES</span><h3>这节课的知识节点</h3></div><span class="wc-muted wc-sm">不同知识点对应不同状态与情绪线索</span></div>' +
          '<div class="wc-kp-list">' + kpStats.map(function (item) {
            var total = item.counts.fruit + item.counts.bloom + item.counts.unlit || 1;
            return '<div class="wc-kp-row"><div class="wc-kp-row__head"><b>' + esc(item.kp.name) + '</b><span>' + item.counts.fruit + ' 结果 · ' + item.counts.bloom + ' 开花 · ' + item.counts.unlit + ' 未点亮</span></div>' +
              '<div class="wc-segment-bar"><span class="is-fruit" style="width:' + Math.round(item.counts.fruit / total * 100) + '%"></span><span class="is-flower" style="width:' + Math.round(item.counts.bloom / total * 100) + '%"></span><span class="is-unlit" style="width:' + Math.round(item.counts.unlit / total * 100) + '%"></span></div></div>';
          }).join('') + '</div>' +
        '</section>' +

        '<section class="wc-card">' +
          '<div class="wc-card__head"><div><span class="wc-eyebrow">BLOOM EVENTS</span><h3>正在开花的学生</h3></div><div class="wc-card__head-actions"><button type="button" class="wc-btn wc-btn--primary wc-btn--xs" data-action="check-blooms">' + icon('spark', 14) + ' 检查开花并生成候选</button></div></div>' +
          '<div class="wc-stack wc-stack--sm">' + bloomStudents.map(function (student) {
            var bloomKps = D.KNOWLEDGE_POINTS.filter(function (kp) { return student.knowledge[kp.id] === 'bloom'; });
            return '<button type="button" class="wc-student-row" data-action="open-student" data-id="' + esc(student.id) + '">' +
              v.avatar(student.initial, student.tone) +
              '<span class="wc-student-row__main"><b>' + esc(student.name) + '</b><small>' + bloomKps.map(function (kp) { return kp.name; }).join('、') + ' · ' + esc(student.emotion.label) + '</small></span>' +
              '<span class="wc-student-row__side">' + v.badge(student.support, student.supportTone || 'muted') + icon('chevron', 16) + '</span>' +
            '</button>';
          }).join('') + '</div>' +
          '<p class="wc-small-note">规则：学科问题进入助教任务；情绪问题进入班主任任务；任何候选都要教师确认。</p>' +
        '</section>' +

        '<section class="wc-card">' +
          '<div class="wc-card__head"><div><span class="wc-eyebrow">STUDENT PANELS</span><h3>学生系统面板</h3></div><span class="wc-muted wc-sm">点击查看单个学生</span></div>' +
          '<div class="wc-student-strip">' + data.students.map(function (student) {
            var summary = v.stageSummary(student);
            return '<button type="button" class="wc-student-chip" data-action="open-student" data-id="' + esc(student.id) + '">' + v.avatar(student.initial, student.tone, 'wc-avatar--sm') + '<span><b>' + esc(student.name) + '</b><small>' + summary.fruit + ' 结果 · ' + summary.bloom + ' 开花</small></span></button>';
          }).join('') + '</div>' +
        '</section>' +
      '</div>';
  }

  function renderHomeworkPage(state) {
    var data = state.data;
    var batches = data.batches || [];
    var activeBatch = batches.find(function (b) { return b.id === state.ui.activeBatch; }) || batches[0];
    var totalConfirmed = batches.reduce(function (sum, b) { return sum + (b.confirmed || 0); }, 0);
    var totalManual = batches.reduce(function (sum, b) { return sum + (b.manual || 0); }, 0);
    var totalBloom = batches.reduce(function (sum, b) { return sum + (b.bloom || 0); }, 0);

    return '' +
      '<div class="wc-stack">' +
        '<section class="wc-card wc-homework-hero">' +
          '<div class="wc-card__head"><div><span class="wc-eyebrow">作业状态 · 拍照识别</span><h2>今天先确认这些作业</h2><p class="wc-muted">全班 42 份 · 已确认 ' + totalConfirmed + ' 份 · 待人工复核 ' + totalManual + ' 份</p></div><button type="button" class="wc-btn wc-btn--primary wc-btn--sm" data-action="upload-homework">' + icon('upload', 15) + ' 模拟拍照上传</button></div>' +
          '<div class="wc-stat-grid">' +
            v.statCard('数学提交', '42 份', '高二（3）班', 'olive') +
            v.statCard('AI 候选', '37 份', '等待教师确认', 'blue') +
            v.statCard('检测到开花', totalBloom + ' 处', '已关联知识点', 'ochre') +
          '</div>' +
          '<p class="wc-small-note">上传后只生成批改候选与知识点线索；最终结果由教师确认。</p>' +
        '</section>' +

        '<section class="wc-card">' +
          '<div class="wc-card__head"><div><span class="wc-eyebrow">HOMEWORK BATCHES</span><h3>作业批次</h3></div><span class="wc-muted wc-sm">点击切换</span></div>' +
          '<div class="wc-batch-list">' + batches.map(function (batch) {
            var active = activeBatch && activeBatch.id === batch.id;
            return '<button type="button" class="wc-batch-card ' + (active ? 'is-active' : '') + '" data-action="select-batch" data-id="' + esc(batch.id) + '">' +
              '<span class="wc-batch-card__subject">' + esc(batch.subject) + '</span><b>' + esc(batch.title) + '</b><small>' + esc(batch.due) + ' · 待人工复核 ' + batch.manual + ' 份 · 开花 ' + batch.bloom + ' 处</small>' +
            '</button>';
          }).join('') + '</div>' +
        '</section>' +

        (activeBatch ? '' +
          '<section class="wc-card">' +
            '<div class="wc-card__head"><div><span class="wc-eyebrow">' + esc(activeBatch.subject) + ' · ' + esc(activeBatch.title) + '</span><h3>本批作业候选</h3></div><button type="button" class="wc-btn wc-btn--secondary wc-btn--xs" data-action="open-deep" data-tab="grading" data-batch="' + esc(activeBatch.id) + '">进入批改工作台 ' + icon('arrow', 13) + '</button></div>' +
            '<div class="wc-stack wc-stack--sm">' + (activeBatch.submissions || []).map(function (sub) {
              var student = D.getStudent(data, sub.studentId);
              var statusTone = sub.status === 'confirmed' ? 'success' : sub.status === 'returned' ? 'muted' : sub.status === 'manual' ? 'warning' : 'info';
              var statusLabel = sub.status === 'confirmed' ? '已确认' : sub.status === 'returned' ? '已退回' : sub.status === 'manual' ? '需人工复核' : 'AI 候选';
              return '<article class="wc-homework-card">' +
                '<div class="wc-paper-thumb" aria-hidden="true"><span>' + esc(sub.question) + '</span>' + (sub.lines || []).slice(1, 3).map(function (line) { return '<i></i><b>' + esc(line) + '</b>'; }).join('') + '</div>' +
                '<div class="wc-homework-card__main">' +
                  '<div class="wc-homework-card__tags">' + (student ? v.personBadge(data, student.id) : '') + v.badge(statusLabel, statusTone) + (sub.bloom ? v.badge('检测到开花', 'flower') : '') + '</div>' +
                  '<p class="wc-homework-card__answer">学生作答：' + esc(sub.answer) + '</p>' +
                  '<p class="wc-homework-card__candidate"><span>' + icon('spark', 13) + 'AI 候选</span>' + esc(sub.candidate) + '</p>' +
                  '<div class="wc-homework-card__foot"><span>' + icon('tree', 13) + esc(v.kpName(sub.kpId)) + ' · 置信度 ' + Math.round((sub.confidence || 0) * 100) + '%</span><button type="button" class="wc-btn wc-btn--primary wc-btn--xs" data-action="open-deep" data-tab="grading" data-batch="' + esc(activeBatch.id) + '" data-submission="' + esc(sub.id) + '">进入批改</button></div>' +
                '</div>' +
              '</article>';
            }).join('') + '</div>' +
            '<div class="wc-inline-actions wc-inline-actions--spread"><span class="wc-small-note">检测到 ' + activeBatch.bloom + ' 处开花，可能需要助教讲评。</span><button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="generate-homework-bloom-task" data-batch="' + esc(activeBatch.id) + '">为开花学生生成助教候选</button></div>' +
          '</section>' : '') +
      '</div>';
  }

  function renderParentPage(state) {
    var data = state.data;
    var reports = data.reports || [];
    return '' +
      '<div class="wc-stack">' +
        '<section class="wc-card wc-parent-hero">' +
          '<span class="wc-eyebrow">家长反馈 · 教师确认后的汇总</span><h2>先确认，再发送</h2><p>这里只发送老师确认后的摘要。原始录音、其他学生、AI 未确认候选都不会出现在家长微信端。</p>' +
          '<div class="wc-inline-actions"><button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="navigate" data-surface="parent" data-student="s_lin">打开家长微信端预览 ' + icon('external', 14) + '</button><span class="wc-small-note">家长不需要安装企业微信</span></div>' +
        '</section>' +
        '<div class="wc-report-list">' + reports.map(function (report) {
          var student = D.getStudent(data, report.studentId);
          var statusMeta = D.REPORT_STATUS[report.status] || D.REPORT_STATUS.draft;
          return '<article class="wc-card wc-report-card">' +
            '<div class="wc-report-card__head">' + (student ? v.avatar(student.initial, student.tone) : '') + '<div><b>' + esc(student ? student.name : '学生') + ' · ' + esc(report.week) + '</b><small>' + esc(report.confirmedBy) + '</small></div>' + v.reportStatusBadge(report.status) + '</div>' +
            '<p class="wc-report-card__summary">' + esc(report.summary) + '</p>' +
            '<div class="wc-report-card__meta">' + (report.sentAt ? '<span>' + icon('send', 13) + '发送：' + esc(report.sentAt) + '</span>' : '<span>' + icon('clock', 13) + '尚未发送</span>') + (report.readAt ? '<span>' + icon('check', 13) + '已读：' + esc(report.readAt) + '</span>' : '') + '</div>' +
            '<div class="wc-report-card__actions">' +
              '<button type="button" class="wc-btn wc-btn--primary wc-btn--sm" data-action="open-report" data-student="' + esc(report.studentId) + '">' + (report.status === 'draft' ? '预览并确认发送' : '查看报告') + '</button>' +
              '<button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="navigate" data-surface="parent" data-student="' + esc(report.studentId) + '">打开家长端</button>' +
            '</div>' +
          '</article>';
        }).join('') + '</div>' +
      '</div>';
  }

  D.views.staffPage = function (state) {
    switch (state.ui.staffPage) {
      case 'lesson': return renderLessonPage(state);
      case 'homework': return renderHomeworkPage(state);
      case 'parent': return renderParentPage(state);
      default: return renderTasksPage(state);
    }
  };

  D.views.staff = function (state) {
    var data = state.data;
    var role = v.roleMeta(state.role);
    var counts = roleTaskCounts(data, state.role);
    var bloomCount = allBloomStudents(data).length;
    var homeworkCount = pendingHomeworkCount(data);
    var reportCount = draftReportCount(data);

    var roleSelect = '' +
      '<div class="wc-role-strip">' +
        '<label class="wc-role-select-wrap"><span>演示身份</span><select class="wc-role-select" data-action="change-role" aria-label="切换演示角色">' +
          D.ROLE_ORDER.map(function (rid) { var r = D.getRole(rid); return '<option value="' + rid + '" ' + (rid === state.role ? 'selected' : '') + '>' + esc(r.label) + ' · ' + esc(r.name) + '</option>'; }).join('') +
        '</select></label>' +
        '<span class="wc-role-scope">' + icon('users', 13) + esc(role.scope) + '</span>' +
      '</div>' +
      '<p class="wc-role-note">切换演示身份会重新计算权限；不会继承上一个角色的操作上下文。</p>';

    var bottomNav = '' +
      v.bottomNavButton(state.ui.staffPage === 'tasks', 'select-staff-page', 'tasks', 'clipboard', '每日任务', counts.pending || '') +
      v.bottomNavButton(state.ui.staffPage === 'lesson', 'select-staff-page', 'lesson', 'mic', '上课状态', bloomCount || '') +
      v.bottomNavButton(state.ui.staffPage === 'homework', 'select-staff-page', 'homework', 'camera', '作业状态', homeworkCount || '') +
      v.bottomNavButton(state.ui.staffPage === 'parent', 'select-staff-page', 'parent', 'message', '家长反馈', reportCount || '');

    return v.phoneFrame({
      surface: 'staff',
      className: 'wc-staff-surface',
      org: '青禾实验中学（演示）',
      kicker: 'Tender Education · 企业微信第三方应用',
      title: role.label + '工作台',
      headActions: '<button type="button" class="wc-icon-btn" data-action="open-deep" data-tab="timeline" aria-label="打开深度工作台" title="打开深度 H5">' + icon('external', 18) + '</button>',
      controlBar: roleSelect,
      content: D.views.staffPage(state),
      bottomNav: bottomNav,
      bottomLabel: '教师工作台固定导航',
      overlays: D.views.overlays ? D.views.overlays(state) : ''
    });
  };
})();