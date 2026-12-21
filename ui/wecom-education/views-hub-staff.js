/* Tender Education · 企业微信第三方应用 DEMO · 演示导航与教师工作台 */
(function () {
  'use strict';
  var D = window.TenderDemo;
  var v = D.v;
  var esc = v.esc;
  var icon = v.icon;

  function tasksForRole(data, roleId) {
    return (data.tasks || []).filter(function (task) {
      if (task.role === roleId) return true;
      // 助教是同一 B 端系统内的任务权限，不单独设账号；学科老师账号可承接助教任务。
      return roleId === 'subject' && task.role === 'assistant';
    });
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
        key: 'staff', number: '01', tag: 'ONE B-END SYSTEM · 3 ACCOUNTS', title: 'Tender Education B 端系统',
        desc: '班主任、学科老师、心理咨询师三种账号在同一个系统按权限工作；助教是任务权限，不是第四个端。固定四页：每日任务、上课状态、作业状态、家长反馈。',
        cta: '打开同一个 B 端系统 →', icon: 'clipboard', tone: 'olive'
      },
      {
        key: 'deep', number: '02', tag: 'TOTAL TREE · SAME B-END SYSTEM', title: '课堂总树展开工作区',
        desc: '同一 B 端系统内部的展开视图：全班四态课堂总树、课堂时间线、批改工作台、知识森林、心理分析与天使协作。不单独做一个端。',
        cta: '打开课堂总树展开工作区 →', icon: 'tree', tone: 'blue'
      },
      {
        key: 'school', number: '03', tag: 'SCHOOL METAMETA WEB', title: '校级 Metameta 治理控制台',
        desc: '独立治理入口，固定五页：总览、待审批、教师支持、风险与审计、资源与授权。',
        cta: '打开学校治理控制台 →', icon: 'shield', tone: 'mauve'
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
              '<div class="wc-eyebrow">ONE B-END SYSTEM · 3 ACCOUNTS · CLASS TOTAL TREE</div>' +
              '<h1>一个 B 端系统，<br><em>让全班每个学生都在课堂总树上。</em></h1>' +
              '<p>班主任、学科老师、心理咨询师三种账号在同一个 B 端系统按权限工作，助教是同一系统内的任务权限。课堂时间线升级为全班参与的课堂总树：外部录音/转写工具提供文本 → Tender 适配 → AI 识别 → 教师确认，记录每个学生谁需要重复记忆、谁开花需要干预、谁已经结果；全班默认采用“全班基线（外部文本 + 作业）”，手环只对少数需要重点情绪/负荷支持的学生按需一对一增强；Tender 不自研录音与 ASR。</p>' +
              '<div class="wc-hero__actions">' +
                '<button type="button" class="wc-btn wc-btn--primary" data-action="navigate" data-surface="staff">进入同一个 B 端系统 ' + icon('arrow', 16) + '</button>' +
                '<button type="button" class="wc-btn wc-btn--secondary" data-action="navigate" data-surface="deep" data-tab="forest">打开课堂总树展开工作区</button>' +
              '</div>' +
              '<div class="wc-hero__proof"><span>' + icon('check', 14) + ' 1 个 B 端系统</span><span>' + icon('check', 14) + ' 3 种账号权限</span><span>' + icon('check', 14) + ' 4 态课堂总树</span><span>' + icon('check', 14) + ' 2 套采集方案</span></div>' +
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
                  '<div class="wc-mock-phone__task"><span class="wc-live-dot"></span><div><b>课堂总树 · 全班在树上</b><small>需要重复记忆 / 开花需干预 / 结果</small></div></div>' +
                '</div>' +
              '</div>' +
              '<div class="wc-hero__stamp"><b>E0 · 可交互演示</b><span>真实企业微信授权、外部 ASR/OCR 与家长微信通道待接入</span></div>' +
            '</div>' +
          '</section>' +

          '<section class="wc-section">' +
            v.sectionTitle('ONE B-END SYSTEM · GOVERNANCE · FAMILY', '同一个 B 端系统，加上治理与家长交付', '教师侧不再拆成多个端；账号权限决定能看什么、能做什么。') +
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
                '<li><b>进入同一个 B 端系统</b><span>切换班主任、学科老师、心理咨询师三种账号，查看不同权限；助教是任务权限。</span></li>' +
                '<li><b>打开课堂总树</b><span>在上课状态查看全班四态：未点亮、需要重复记忆、开花需干预、结果。</span></li>' +
                '<li><b>切换采集层</b><span>全班基线（外部文本 + 作业）/ 个体一对一增强（按需手环）；HRV/ECG 只进入独立情绪通道。</span></li>' +
                '<li><b>推进时间线并确认候选</b><span>外部文本 → AI 候选 → 教师确认 → 总树更新。</span></li>' +
                '<li><b>作业回流同一棵树</b><span>作业批改确认后回到相同学生与知识点。</span></li>' +
                '<li><b>家长反馈与校级治理</b><span>教师确认后发送家长微信端；校级在独立治理控制台审批与审计。</span></li>' +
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
          '<div><span class="wc-eyebrow">' + esc(data.school.week) + ' · ' + esc(data.school.className) + '</span><h2>' + esc(role.name) + '，今天先处理这 ' + counts.all + ' 件事</h2><p>天使只生成候选，确认权在你；外部原始音频与对话不会直接进入家长报告。</p></div>' +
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
        '<div class="wc-tip-card"><span>' + icon('shield', 16) + '</span><p>当前演示账号：<b>' + esc(role.label) + '</b>。三种账号在同一个 B 端系统内切换，可见范围重新计算、不继承旧上下文；助教是任务权限，不单独设端。</p></div>' +
      '</div>';
  }

  function studentsByStage(data, kpId) {
    var groups = { unlit: [], repeat: [], bloom: [], fruit: [] };
    (data.students || []).forEach(function (student) {
      var st = (student.knowledge && student.knowledge[kpId]) || 'unlit';
      (groups[st] || groups.unlit).push(student);
    });
    return groups;
  }

  function wristbandFor(student, schemeId) {
    if (!student.wristband || schemeId !== 'one2one') return null;
    return student.wristband.low;
  }

  function renderClassTotalTree(state) {
    var data = state.data;
    var schemeId = data.meta.collectionScheme || 'baseline';
    var schemes = data.schemes || [];
    var scheme = schemes.find(function (s) { return s.id === schemeId; }) || schemes[0] || { id: 'baseline', short: '全班基线 · 文本 + 作业', label: '全班基线：外部文本 + 作业', note: '', summary: '' };
    var covered = (data.students || []).filter(function (s) { return !!wristbandFor(s, schemeId); });
    var coveredNames = covered.map(function (s) { return s.name; }).join('、');
    var bandNote = schemeId === 'one2one'
      ? '个体一对一增强：本节 ' + covered.length + '/' + data.students.length + ' 人经授权一对一佩戴（' + (coveredNames || '无') + '）；只进入情绪通道，其余学生不推断、不补值。'
      : '全班基线：外部文本 + 作业，覆盖全班 ' + data.students.length + ' 人；本课不要求佩戴手环，未佩戴学生显示“无生理通道证据”。';
    var labels = { unlit: '未点亮', repeat: '需要重复记忆', bloom: '开花需干预', fruit: '结果' };
    var nodes = D.KNOWLEDGE_POINTS.map(function (kp) {
      var groups = studentsByStage(data, kp.id);
      var chips = (data.students || []).map(function (s) {
        var st = (s.knowledge && s.knowledge[kp.id]) || 'unlit';
        var band = wristbandFor(s, schemeId);
        return '<button type="button" class="wc-tree-chip wc-tree-chip--' + st + '" data-action="open-student" data-id="' + esc(s.id) + '" title="' + esc(s.name + ' · ' + kp.name + ' · ' + labels[st]) + '">' +
          '<span>' + esc(s.initial) + '</span><small>' + esc(labels[st]) + '</small>' + (band ? '<i>' + esc(band.type) + '</i>' : '') + '</button>';
      }).join('');
      return '<div class="wc-total-node">' +
        '<div class="wc-total-node__head"><span class="wc-total-node__index">' + kp.order + '</span><div><b>' + esc(kp.name) + '</b><small>' + groups.fruit.length + ' 结果 · ' + groups.bloom.length + ' 开花 · ' + groups.repeat.length + ' 重复 · ' + groups.unlit.length + ' 未点亮</small></div></div>' +
        '<div class="wc-tree-chips">' + chips + '</div>' +
      '</div>';
    }).join('');
    function stageList(stage, label, tone) {
      var items = [];
      (data.students || []).forEach(function (s) {
        D.KNOWLEDGE_POINTS.forEach(function (kp) {
          if (((s.knowledge || {})[kp.id] || 'unlit') === stage) items.push({ s: s, kp: kp });
        });
      });
      return '<div class="wc-tree-quick-group wc-tree-quick-group--' + tone + '"><b>' + label + '</b><div>' +
        (items.length ? items.map(function (it) {
          return '<button type="button" class="wc-tree-quick-item" data-action="open-student" data-id="' + esc(it.s.id) + '">' + esc(it.s.name) + '<small>' + esc(it.kp.name) + '</small></button>';
        }).join('') : '<span class="wc-muted wc-sm">暂无</span>') +
        '</div></div>';
    }
    return '' +
      '<section class="wc-card wc-class-tree">' +
        '<div class="wc-card__head"><div><span class="wc-eyebrow">CLASS TOTAL TREE · 全班参与</span><h3>课堂总树</h3><p class="wc-muted">' + esc(scheme.summary || '全班每个学生都在树上；先看状态，再确认支持。') + '</p></div><span class="wc-badge wc-badge--olive">全班 ' + data.students.length + ' 人</span></div>' +
        '<div class="wc-scheme-switch" role="tablist" aria-label="采集方案">' + schemes.map(function (s) {
          return '<button type="button" class="wc-scheme-btn ' + (s.id === schemeId ? 'is-active' : '') + '" data-action="select-scheme" data-scheme="' + esc(s.id) + '" role="tab" aria-selected="' + (s.id === schemeId) + '"><b>' + esc(s.short) + '</b><small>' + esc(s.note) + '</small></button>';
        }).join('') + '</div>' +
        '<div class="wc-band-note ' + (schemeId === 'one2one' ? 'is-one2one' : 'is-baseline') + '">' + icon('activity', 15) + '<span>' + esc(bandNote) + '</span></div>' +
        '<div class="wc-total-tree">' +
          '<svg class="wc-total-tree__art" viewBox="0 0 360 300" aria-hidden="true"><circle cx="180" cy="120" r="118" fill="#edf1e5"/><circle cx="112" cy="152" r="72" fill="#f1eee3"/><circle cx="250" cy="150" r="76" fill="#efece0"/><path d="M180 288 C176 246 180 224 180 190" fill="none" stroke="#c9c4b4" stroke-width="12" stroke-linecap="round" opacity=".55"/><path d="M180 220 C142 200 112 178 96 148" fill="none" stroke="#c9c4b4" stroke-width="7" stroke-linecap="round" opacity=".45"/><path d="M180 220 C218 200 248 178 264 148" fill="none" stroke="#c9c4b4" stroke-width="7" stroke-linecap="round" opacity=".45"/><circle cx="180" cy="112" r="70" fill="#f6f2e7" opacity=".9"/></svg>' +
          '<div class="wc-total-tree__legend">' + ['unlit', 'repeat', 'bloom', 'fruit'].map(function (st) { return '<span><i class="wc-dot wc-dot--' + st + '"></i>' + labels[st] + '</span>'; }).join('') + '</div>' +
          '<div class="wc-total-tree__nodes">' + nodes + '</div>' +
        '</div>' +
        '<div class="wc-tree-quick-lists">' +
          stageList('repeat', '谁需要重复记忆', 'repeat') +
          stageList('bloom', '谁正在开花需干预', 'bloom') +
          stageList('fruit', '谁已经结果', 'fruit') +
        '</div>' +
        '<p class="wc-small-note">总树不是排名：每个学生都在树上；无证据显示未点亮；状态由教师确认，作业可回流修正，新的反证可触发回退。</p>' +
      '</section>';
  }

  function renderLessonPage(state) {
    var data = state.data;
    var lesson = data.lesson;
    var bloomStudents = allBloomStudents(data);
    var repeatStudents = (data.students || []).filter(function (student) {
      return Object.keys(student.knowledge || {}).some(function (kpId) { return student.knowledge[kpId] === 'repeat'; });
    });
    var recent = lesson.segments.slice(-3).reverse();
    var kpStats = D.KNOWLEDGE_POINTS.map(function (kp) {
      var counts = { fruit: 0, bloom: 0, repeat: 0, unlit: 0 };
      (data.students || []).forEach(function (student) {
        var stage = (student.knowledge && student.knowledge[kp.id]) || 'unlit';
        counts[stage] = (counts[stage] || 0) + 1;
      });
      return { kp: kp, counts: counts };
    });

    return '' +
      '<div class="wc-stack">' +
        '<section class="wc-card wc-lesson-card">' +
          '<div class="wc-card__head"><div><span class="wc-eyebrow">课堂总树 · 一堂课一个 SceneRun</span><h2>' + esc(lesson.title) + '</h2><p class="wc-muted">' + esc(lesson.className) + ' · 授课教师 ' + esc(lesson.teacher) + '（Human Metameta）</p></div>' +
            '<span class="wc-live-pill ' + (lesson.running ? 'is-live' : 'is-paused') + '">' + (lesson.running ? '<i class="wc-live-dot"></i>外部文本演示中' : '已暂停') + '</span></div>' +
          '<div class="wc-lesson-meta">' +
            '<div><span>已进行</span><b>' + D.formatElapsed(lesson.elapsed) + '</b></div>' +
            '<div><span>当前阶段</span><b>' + esc(lesson.stages[lesson.stageIndex] || lesson.stages[0]) + '</b></div>' +
            '<div><span>开花 / 需重复</span><b>' + bloomStudents.length + ' / ' + repeatStudents.length + ' 人</b></div>' +
          '</div>' +
          '<div class="wc-stepper">' + lesson.stages.map(function (stage, i) {
            var cls = i < lesson.stageIndex ? 'is-done' : i === lesson.stageIndex ? 'is-active' : '';
            return '<div class="wc-stepper__item ' + cls + '"><span>' + (i < lesson.stageIndex ? icon('check', 12) : (i + 1)) + '</span><b>' + esc(stage) + '</b></div>';
          }).join('') + '</div>' +
          '<div class="wc-inline-actions">' +
            '<button type="button" class="wc-btn wc-btn--primary wc-btn--sm" data-action="advance-lesson">' + icon('play', 14) + ' 推进外部文本（演示）</button>' +
            '<button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="toggle-lesson">' + icon(lesson.running ? 'pause' : 'play', 14) + (lesson.running ? ' 暂停采集' : ' 继续采集') + '</button>' +
          '</div>' +
          '<p class="wc-small-note">外部文本只生成本节课证据；Tender 不自研录音与 ASR；AI 提出四态候选，教师确认后才更新总树；授权一次开启，可随时手动暂停。</p>' +
        '</section>' +

        renderClassTotalTree(state) +

        '<section class="wc-card">' +
          '<div class="wc-card__head"><div><span class="wc-eyebrow">CLASS TIMELINE · 外部文本 → 适配 → AI 候选 → 教师确认</span><h3>课堂时间线</h3></div>' +
            '<button type="button" class="wc-text-link" data-action="open-deep" data-tab="timeline">展开完整总树与时间线 ' + icon('arrow', 14) + '</button></div>' +
          '<div class="wc-transcript-list">' + recent.map(function (seg) {
            return '<div class="wc-transcript"><time>' + esc(seg.time) + '</time><div><div class="wc-transcript__who"><b>' + esc(seg.speaker) + '</b><span>' + esc(seg.role) + '</span>' + (seg.studentId ? '<button type="button" class="wc-mini-link" data-action="open-student" data-id="' + esc(seg.studentId) + '">查看学生面板</button>' : '') + '</div><p>' + esc(seg.text) + '</p><div class="wc-transcript__tags">' + v.badge(v.kpName(seg.kpId), 'olive') + (seg.aiHint ? v.badge(seg.aiHint, 'blue') : '') + (seg.emotionHint ? v.badge(seg.emotionHint, 'ochre') : '') + '</div></div></div>';
          }).join('') + '</div>' +
        '</section>' +

        '<section class="wc-card">' +
          '<div class="wc-card__head"><div><span class="wc-eyebrow">KNOWLEDGE NODES</span><h3>这节课的知识节点</h3></div><span class="wc-muted wc-sm">不同知识点对应不同状态与情绪线索</span></div>' +
          '<div class="wc-kp-list">' + kpStats.map(function (item) {
            var total = item.counts.fruit + item.counts.bloom + item.counts.repeat + item.counts.unlit || 1;
            return '<div class="wc-kp-row"><div class="wc-kp-row__head"><b>' + esc(item.kp.name) + '</b><span>' + item.counts.fruit + ' 结果 · ' + item.counts.bloom + ' 开花 · ' + item.counts.repeat + ' 重复 · ' + item.counts.unlit + ' 未点亮</span></div>' +
              '<div class="wc-segment-bar"><span class="is-fruit" style="width:' + Math.round(item.counts.fruit / total * 100) + '%"></span><span class="is-flower" style="width:' + Math.round(item.counts.bloom / total * 100) + '%"></span><span class="is-repeat" style="width:' + Math.round(item.counts.repeat / total * 100) + '%"></span><span class="is-unlit" style="width:' + Math.round(item.counts.unlit / total * 100) + '%"></span></div></div>';
          }).join('') + '</div>' +
        '</section>' +

        '<section class="wc-card">' +
          '<div class="wc-card__head"><div><span class="wc-eyebrow">BLOOM EVENTS · 需要教师确认</span><h3>正在开花需要干预的学生</h3></div><div class="wc-card__head-actions"><button type="button" class="wc-btn wc-btn--primary wc-btn--xs" data-action="check-blooms">' + icon('spark', 14) + ' 检查开花并生成候选</button></div></div>' +
          '<div class="wc-stack wc-stack--sm">' + bloomStudents.map(function (student) {
            var bloomKps = D.KNOWLEDGE_POINTS.filter(function (kp) { return student.knowledge[kp.id] === 'bloom'; });
            return '<button type="button" class="wc-student-row" data-action="open-student" data-id="' + esc(student.id) + '">' +
              v.avatar(student.initial, student.tone) +
              '<span class="wc-student-row__main"><b>' + esc(student.name) + '</b><small>' + bloomKps.map(function (kp) { return kp.name; }).join('、') + ' · ' + esc(student.emotion.label) + '</small></span>' +
              '<span class="wc-student-row__side">' + v.badge(student.support, student.supportTone || 'muted') + icon('chevron', 16) + '</span>' +
            '</button>';
          }).join('') + '</div>' +
          '<p class="wc-small-note">规则：学科问题进入助教任务权限或学科老师任务；情绪问题进入班主任任务；需要重复记忆只安排短复现或次日最小验证，任何候选都要教师确认。</p>' +
        '</section>' +

        '<section class="wc-card">' +
          '<div class="wc-card__head"><div><span class="wc-eyebrow">STUDENT PANELS · 全班参与</span><h3>学生系统面板</h3></div><span class="wc-muted wc-sm">点击查看单个学生</span></div>' +
          '<div class="wc-student-strip">' + data.students.map(function (student) {
            var summary = v.stageSummary(student);
            return '<button type="button" class="wc-student-chip" data-action="open-student" data-id="' + esc(student.id) + '">' + v.avatar(student.initial, student.tone, 'wc-avatar--sm') + '<span><b>' + esc(student.name) + '</b><small>' + summary.fruit + ' 结果 · ' + summary.bloom + ' 开花 · ' + summary.repeat + ' 重复</small></span></button>';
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
          '<span class="wc-eyebrow">家长反馈 · 教师确认后的汇总</span><h2>先确认，再发送</h2><p>这里只发送老师确认后的摘要。外部原始音频、其他学生、AI 未确认候选都不会出现在家长微信端。</p>' +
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
      '<p class="wc-role-note">一个 B 端系统 · 三种账号权限；助教是任务权限，不单独设端。切换账号会重新计算权限，不继承旧上下文。</p>';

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