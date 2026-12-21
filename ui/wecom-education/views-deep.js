/* Tender Education · 企业微信第三方应用 DEMO · 课堂总树展开工作区（同一 B 端系统内） */
(function () {
  'use strict';
  var D = window.TenderDemo;
  var v = D.v;
  var esc = v.esc;
  var icon = v.icon;

  function selectedStudent(state) {
    var data = state.data;
    return D.getStudent(data, state.ui.selectedStudent) || data.students[0];
  }

  function activeBatch(state) {
    var batches = state.data.batches || [];
    return batches.find(function (b) { return b.id === state.ui.activeBatch; }) || batches[0];
  }

  function activeSubmission(state) {
    var batch = activeBatch(state);
    if (!batch) return null;
    return (batch.submissions || []).find(function (s) { return s.id === state.ui.activeSubmission; }) || (batch.submissions || [])[0] || null;
  }

  function renderTreeSvg(student, selectedKpId) {
    var nodes = D.KNOWLEDGE_POINTS.map(function (kp, index) {
      var stage = (student.knowledge && student.knowledge[kp.id]) || 'unlit';
      var pos = [
        { left: 46, top: 17 },
        { left: 21, top: 46 },
        { left: 71, top: 46 },
        { left: 46, top: 72 }
      ][index] || { left: 46, top: 46 };
      return '<button type="button" class="wc-forest-node wc-forest-node--' + stage + ' ' + (selectedKpId === kp.id ? 'is-selected' : '') + '" data-action="select-forest-node" data-kp="' + kp.id + '" style="left:' + pos.left + '%;top:' + pos.top + '%" aria-label="' + esc(kp.name + '：' + D.stageMeta(stage).label) + '">' +
        '<span>' + (stage === 'fruit' ? '●' : stage === 'bloom' ? '✿' : stage === 'repeat' ? '↻' : '○') + '</span><b>' + esc(kp.name) + '</b><small>' + esc(D.stageMeta(stage).label) + '</small></button>';
    }).join('');
    return '' +
      '<div class="wc-forest-canvas">' +
        '<svg class="wc-forest-art" viewBox="0 0 420 340" aria-hidden="true">' +
          '<defs><radialGradient id="wg" cx="50%" cy="42%" r="60%"><stop offset="0%" stop-color="#eef1e5"/><stop offset="100%" stop-color="#f8f5ed"/></radialGradient></defs>' +
          '<ellipse cx="210" cy="290" rx="138" ry="22" fill="#ded8c9" opacity=".55"/>' +
          '<path d="M210 286 C208 242 208 220 210 190" fill="none" stroke="#9b8f76" stroke-width="14" stroke-linecap="round" opacity=".45"/>' +
          '<path d="M210 228 C170 208 138 188 118 150" fill="none" stroke="#9b8f76" stroke-width="8" stroke-linecap="round" opacity=".35"/>' +
          '<path d="M210 228 C250 208 282 188 302 150" fill="none" stroke="#9b8f76" stroke-width="8" stroke-linecap="round" opacity=".35"/>' +
          '<path d="M210 262 C176 246 150 228 134 204" fill="none" stroke="#9b8f76" stroke-width="6" stroke-linecap="round" opacity=".25"/>' +
          '<path d="M210 262 C244 246 270 228 286 204" fill="none" stroke="#9b8f76" stroke-width="6" stroke-linecap="round" opacity=".25"/>' +
          '<circle cx="210" cy="148" r="116" fill="url(#wg)" stroke="#d5dcc9" stroke-width="2"/>' +
          '<circle cx="146" cy="174" r="74" fill="#edf1e4" opacity=".9"/>' +
          '<circle cx="278" cy="170" r="72" fill="#f1eee4" opacity=".9"/>' +
          '<circle cx="210" cy="104" r="64" fill="#f4f0e2" opacity=".8"/>' +
        '</svg>' +
        '<div class="wc-forest-nodes">' + nodes + '</div>' +
        '<div class="wc-forest-legend"><span><i class="is-fruit"></i>结果</span><span><i class="is-flower"></i>开花需干预</span><span><i class="is-repeat"></i>需要重复记忆</span><span><i class="is-unlit"></i>未点亮</span></div>' +
      '</div>';
  }

  function renderTimeline(state) {
    var data = state.data;
    var lesson = data.lesson;
    var student = selectedStudent(state);
    var bloomStudents = data.students.filter(function (s) { return Object.keys(s.knowledge || {}).some(function (k) { return s.knowledge[k] === 'bloom'; }); });
    return '' +
      '<div class="wc-deep-grid wc-deep-grid--timeline">' +
        '<section class="wc-card wc-deep-transcript">' +
          '<div class="wc-card__head"><div><span class="wc-eyebrow">EXTERNAL TEXT TIMELINE · 外部文本（演示）</span><h2>' + esc(lesson.title) + '</h2><p class="wc-muted">' + esc(lesson.className) + ' · ' + esc(lesson.teacher) + ' · 已进行 ' + D.formatElapsed(lesson.elapsed) + '</p></div>' +
            '<div class="wc-inline-actions"><button type="button" class="wc-btn wc-btn--primary wc-btn--sm" data-action="advance-lesson">' + icon('play', 14) + ' 推进外部文本</button><button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="toggle-lesson">' + icon(lesson.running ? 'pause' : 'play', 14) + (lesson.running ? '暂停' : '继续') + '</button></div></div>' +
          '<div class="wc-timeline-list">' + lesson.segments.map(function (seg, index) {
            var isCurrent = seg.studentId && seg.studentId === student.id;
            return '<article class="wc-timeline-item ' + (isCurrent ? 'is-highlight' : '') + '">' +
              '<div class="wc-timeline-item__rail"><span>' + (index + 1) + '</span><i></i></div>' +
              '<div class="wc-timeline-item__body"><div class="wc-timeline-item__head"><b>' + esc(seg.speaker) + '</b><span>' + esc(seg.role) + '</span><time>' + esc(seg.time) + '</time></div>' +
                '<p>' + esc(seg.text) + '</p>' +
                '<div class="wc-timeline-item__tags">' + v.badge(v.kpName(seg.kpId), 'olive') + (seg.aiHint ? v.badge(seg.aiHint, 'blue') : '') + (seg.emotionHint ? v.badge(seg.emotionHint, 'ochre') : '') + (seg.studentId ? '<button type="button" class="wc-mini-link" data-action="open-student" data-id="' + esc(seg.studentId) + '">查看学生面板</button>' : '') + '</div>' +
              '</div>' +
            '</article>';
          }).join('') + '</div>' +
          (lesson.segments.length >= 9 ? '<p class="wc-small-note">外部文本演示队列已到末尾；可重置演示数据重新体验。</p>' : '') +
        '</section>' +
        '<aside class="wc-deep-side">' +
          '<section class="wc-card">' +
            '<div class="wc-card__head"><div><span class="wc-eyebrow">SCENE RUN</span><h3>课堂阶段</h3></div><span class="wc-badge wc-badge--olive">' + esc(lesson.stages[lesson.stageIndex]) + '</span></div>' +
            '<div class="wc-stepper wc-stepper--vertical">' + lesson.stages.map(function (stage, i) {
              var cls = i < lesson.stageIndex ? 'is-done' : i === lesson.stageIndex ? 'is-active' : '';
              return '<div class="wc-stepper__item ' + cls + '"><span>' + (i < lesson.stageIndex ? icon('check', 12) : (i + 1)) + '</span><b>' + esc(stage) + '</b></div>';
            }).join('') + '</div>' +
            '<div class="wc-mini-stats"><div><b>' + bloomStudents.length + '</b><span>开花需干预</span></div><div><b>' + lesson.segments.length + '</b><span>外部文本片段</span></div><div><b>0</b><span>自动提交结论</span></div></div>' +
          '</section>' +
          '<section class="wc-card">' +
            '<div class="wc-card__head"><div><span class="wc-eyebrow">STUDENT SYSTEM PANEL</span><h3>' + esc(student.name) + ' 的系统面板</h3></div><button type="button" class="wc-icon-btn" data-action="open-student" data-id="' + esc(student.id) + '" aria-label="展开学生面板">' + icon('external', 16) + '</button></div>' +
            '<div class="wc-kp-mini-grid">' + D.KNOWLEDGE_POINTS.map(function (kp) {
              var st = student.knowledge[kp.id] || 'unlit';
              return '<div class="wc-kp-mini wc-kp-mini--' + st + '"><span>' + D.stageMeta(st).label + '</span><b>' + esc(kp.name) + '</b></div>';
            }).join('') + '</div>' +
            '<div class="wc-separate-channels"><div class="wc-channel-box"><span>认知通道</span><b>' + v.stageSummary(student).bloom + ' 个开花 · ' + v.stageSummary(student).repeat + ' 个重复 · ' + v.stageSummary(student).fruit + ' 个结果</b></div><div class="wc-channel-box"><span>情绪通道</span><b>' + esc(student.emotion.label) + ' · 置信度 ' + Math.round(student.emotion.confidence * 100) + '%</b></div></div>' +
            '<p class="wc-small-note">情绪是独立通道，不与认知坐标混在一起。点击“查看学生面板”查看完整证据与最小支持。</p>' +
          '</section>' +
        '</aside>' +
      '</div>';
  }

  function renderGrading(state) {
    var data = state.data;
    var batches = data.batches || [];
    var batch = activeBatch(state);
    var sub = activeSubmission(state);
    var student = sub ? D.getStudent(data, sub.studentId) : null;
    var statusLabel = sub ? (sub.status === 'confirmed' ? '已确认' : sub.status === 'returned' ? '已退回重拍' : sub.status === 'manual' ? '需人工复核' : 'AI 候选') : '';
    var statusTone = sub ? (sub.status === 'confirmed' ? 'success' : sub.status === 'returned' ? 'muted' : sub.status === 'manual' ? 'warning' : 'info') : 'muted';

    return '' +
      '<div class="wc-deep-grid wc-deep-grid--grading">' +
        '<aside class="wc-card wc-grading-list">' +
          '<div class="wc-card__head"><div><span class="wc-eyebrow">BATCHES</span><h3>作业批次</h3></div><span class="wc-badge wc-badge--muted">' + batches.length + ' 批</span></div>' +
          '<div class="wc-grading-batches">' + batches.map(function (b) {
            var isBatch = batch && b.id === batch.id;
            return '<button type="button" class="wc-batch-pick ' + (isBatch ? 'is-active' : '') + '" data-action="select-deep-batch" data-batch="' + esc(b.id) + '"><b>' + esc(b.subject) + '</b><span>' + esc(b.title) + '</span><small>待人工复核 ' + b.manual + ' · 开花 ' + b.bloom + '</small></button>';
          }).join('') + '</div>' +
          (batch ? '<div class="wc-grading-subs">' + (batch.submissions || []).map(function (item) {
            var s = D.getStudent(data, item.studentId);
            var isSub = sub && sub.id === item.id;
            return '<button type="button" class="wc-sub-pick ' + (isSub ? 'is-active' : '') + '" data-action="select-submission" data-batch="' + esc(batch.id) + '" data-submission="' + esc(item.id) + '"><span class="wc-sub-pick__avatar">' + esc(s ? s.initial : '学') + '</span><span><b>' + esc(s ? s.name : '学生') + ' · ' + esc(item.question) + '</b><small>' + (item.bloom ? '开花 · ' : '') + '置信度 ' + Math.round((item.confidence || 0) * 100) + '%</small></span><i class="wc-sub-dot wc-sub-dot--' + esc(item.status) + '"></i></button>';
          }).join('') + '</div>' : '') +
        '</aside>' +

        '<section class="wc-card wc-paper-stage">' +
          '<div class="wc-card__head"><div><span class="wc-eyebrow">HOMEWORK PHOTO · 演示版</span><h3>' + esc(sub ? sub.question : '请选择一份作业') + '</h3></div>' + (student ? v.personBadge(data, student.id) : '') + '</div>' +
          (sub ? '<div class="wc-paper-sheet"><div class="wc-paper-sheet__title">' + esc(batch ? batch.title : '') + '</div><div class="wc-paper-sheet__student">' + esc(student ? student.name : '') + ' · ' + esc(sub.question) + '</div>' + (sub.lines || []).map(function (line, idx) { return '<p class="' + (idx === 0 ? 'is-heading' : '') + '">' + esc(line) + '</p>'; }).join('') + '<div class="wc-paper-stamp">拍照识别 · 演示</div></div>' : v.emptyState('暂无作业', '请选择另一个批次或重置演示数据。')) +
          '<p class="wc-small-note">真实产品中这里显示教师上传的作业照片；当前为演示排版。批改结果必须由教师确认后才写入证据链。</p>' +
        '</section>' +

        '<aside class="wc-card wc-grade-panel">' +
          (sub ? '' +
            '<div class="wc-card__head"><div><span class="wc-eyebrow">TEACHER CONFIRMATION</span><h3>批改与确认</h3></div>' + v.badge(statusLabel, statusTone) + '</div>' +
            '<div class="wc-grade-kp">' + icon('tree', 15) + '<span>' + esc(v.kpName(sub.kpId)) + '</span>' + (sub.bloom ? v.badge('开花', 'flower') : '') + '</div>' +
            '<div class="wc-grade-answer"><span>学生作答</span><p>' + esc(sub.answer) + '</p></div>' +
            '<div class="wc-grade-candidate"><span>' + icon('spark', 14) + 'AI 批改候选 · 不是最终结论</span><p>' + esc(sub.candidate) + '</p><div class="wc-confidence"><span>置信度</span>' + v.progressBar(Math.round((sub.confidence || 0) * 100), 'blue') + '<b>' + Math.round((sub.confidence || 0) * 100) + '%</b></div></div>' +
            '<div class="wc-grade-actions">' +
              '<button type="button" class="wc-btn wc-btn--primary wc-btn--block" data-action="confirm-submission">' + icon('check', 15) + (sub.status === 'confirmed' ? ' 已确认 · 可再次确认' : ' 确认批改') + '</button>' +
              '<div class="wc-inline-actions">' +
                '<button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="open-grade-edit">修改候选</button>' +
                '<button type="button" class="wc-btn wc-btn--ghost wc-btn--sm" data-action="return-submission">退回重拍</button>' +
              '</div>' +
              (sub.bloom ? '<button type="button" class="wc-btn wc-btn--secondary wc-btn--block" data-action="create-support-task" data-student="' + esc(sub.studentId) + '" data-role="assistant" data-type="assistant" data-kp="' + esc(sub.kpId) + '" data-title="为' + esc(student ? student.name : '学生') + '准备开花最小支持">' + icon('spark', 14) + ' 生成助教支持候选</button>' : '') +
            '</div>' +
            '<p class="wc-small-note">学生作答与原始照片只用于当前授权场景；家长端只看到教师确认后的摘要。</p>' : '') +
        '</aside>' +
      '</div>';
  }

  function renderForest(state) {
    var data = state.data;
    var student = selectedStudent(state);
    var selectedKpId = state.ui.selectedKp || 'kp_mono';
    var kp = D.getKp(selectedKpId) || D.KNOWLEDGE_POINTS[1];
    var stage = student.knowledge[kp.id] || 'unlit';
    var summary = v.stageSummary(student);
    var classStats = { fruit: 0, bloom: 0, repeat: 0, unlit: 0 };
    data.students.forEach(function (s) { Object.keys(s.knowledge || {}).forEach(function (kid) { classStats[s.knowledge[kid]] = (classStats[s.knowledge[kid]] || 0) + 1; }); });

    // 用选中的知识点标记节点，方便看出当前查看的是哪一个节点
    var treeHtml = renderTreeSvg(student, selectedKpId);

    return '' +
      '<div class="wc-deep-stack">' +
        '<section class="wc-card wc-forest-head">' +
          '<div class="wc-card__head"><div><span class="wc-eyebrow">KNOWLEDGE FOREST · 树 → 花 → 果 → 森林</span><h2>从一个学生的知识树，到整个班级的森林</h2><p class="wc-muted">点击树上的知识点查看状态；点击右侧学生矩阵切换观察对象。</p></div><span class="wc-badge wc-badge--olive">' + esc(data.school.className) + '</span></div>' +
          '<div class="wc-forest-summary"><div><b>' + classStats.fruit + '</b><span>结果</span></div><div><b>' + classStats.bloom + '</b><span>开花</span></div><div><b>' + classStats.repeat + '</b><span>需重复</span></div><div><b>' + classStats.unlit + '</b><span>未点亮</span></div><div><b>' + data.students.length + '</b><span>学生</span></div></div>' +
          '<div class="wc-student-selector">' + data.students.map(function (s) {
            return '<button type="button" class="wc-chip ' + (s.id === student.id ? 'is-active' : '') + '" data-action="select-deep-student" data-id="' + esc(s.id) + '">' + v.avatar(s.initial, s.tone, 'wc-avatar--xs') + esc(s.name) + '</button>';
          }).join('') + '</div>' +
        '</section>' +

        '<div class="wc-deep-grid wc-deep-grid--forest">' +
          '<section class="wc-card">' +
            '<div class="wc-card__head"><div><span class="wc-eyebrow">' + esc(student.name) + ' · 知识树</span><h3>' + summary.fruit + ' 个结果 · ' + summary.bloom + ' 个开花 · ' + summary.repeat + ' 个需重复</h3></div>' + v.avatar(student.initial, student.tone) + '</div>' +
            treeHtml +
            '<div class="wc-forest-node-detail">' +
              '<div class="wc-forest-node-detail__head"><div><span class="wc-eyebrow">当前节点</span><h3>' + esc(kp.name) + '</h3></div>' + v.stagePill(stage) + '</div>' +
              '<p>' + esc(D.stageMeta(stage).meaning) + '。' + esc(kp.short) + '。</p>' +
              '<div class="wc-forest-node-detail__foot"><span>' + icon('users', 14) + '当前学生：' + esc(student.name) + '</span><button type="button" class="wc-btn wc-btn--secondary wc-btn--xs" data-action="open-student" data-id="' + esc(student.id) + '">查看完整学生面板</button></div>' +
            '</div>' +
          '</section>' +
          '<section class="wc-card wc-forest-matrix">' +
            '<div class="wc-card__head"><div><span class="wc-eyebrow">CLASS FOREST</span><h3>班级知识森林矩阵</h3></div><span class="wc-badge wc-badge--muted">' + data.students.length + ' × ' + D.KNOWLEDGE_POINTS.length + '</span></div>' +
            '<div class="wc-matrix-scroll"><table class="wc-matrix"><thead><tr><th>学生</th>' + D.KNOWLEDGE_POINTS.map(function (k) { return '<th>' + esc(k.name) + '</th>'; }).join('') + '</tr></thead><tbody>' + data.students.map(function (s) {
              return '<tr><th>' + esc(s.name) + '</th>' + D.KNOWLEDGE_POINTS.map(function (k) {
                var st = s.knowledge[k.id] || 'unlit';
                var active = s.id === student.id && k.id === kp.id;
                return '<td><button type="button" class="wc-matrix-cell wc-matrix-cell--' + st + ' ' + (active ? 'is-active' : '') + '" data-action="select-forest-cell" data-student="' + esc(s.id) + '" data-kp="' + esc(k.id) + '" aria-label="' + esc(s.name + ' · ' + k.name + ' · ' + D.stageMeta(st).label) + '">' + (st === 'fruit' ? '●' : st === 'bloom' ? '✿' : st === 'repeat' ? '↻' : '○') + '</button></td>';
              }).join('') + '</tr>';
            }).join('') + '</tbody></table></div>' +
            '<p class="wc-small-note">这不是排名，也不显示分数。矩阵只表示每个知识点当前处于未点亮、需要重复记忆、开花需干预还是结果，帮助老师决定是否介入。</p>' +
          '</section>' +
        '</div>' +
      '</div>';
  }

  function renderPsych(state) {
    var data = state.data;
    var student = selectedStudent(state);
    var summary = v.stageSummary(student);
    var hasBloom = summary.bloom > 0;
    var emotion = student.emotion || { label: '待观察', confidence: 0, note: '暂无足够证据。' };
    return '' +
      '<div class="wc-deep-stack">' +
        '<section class="wc-card">' +
          '<div class="wc-card__head"><div><span class="wc-eyebrow">PSYCHOLOGICAL SUPPORT · 双通道观察</span><h2>' + esc(student.name) + ' 的心智化支持摘要</h2><p class="wc-muted">认知与情绪分开记录、分开呈现；不把情绪塞进认知坐标，也不做临床诊断。</p></div><button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="open-student" data-id="' + esc(student.id) + '">完整学生面板</button></div>' +
          '<div class="wc-student-selector">' + data.students.map(function (s) {
            return '<button type="button" class="wc-chip ' + (s.id === student.id ? 'is-active' : '') + '" data-action="select-deep-student" data-id="' + esc(s.id) + '">' + esc(s.name) + '</button>';
          }).join('') + '</div>' +
        '</section>' +

        '<div class="wc-deep-grid wc-deep-grid--two">' +
          '<section class="wc-card wc-channel-card wc-channel-card--cognition">' +
            '<div class="wc-card__head"><div><span class="wc-eyebrow">COGNITION CHANNEL</span><h3>认知通道</h3></div>' + v.badge(summary.bloom ? '需要最小支持' : summary.repeat ? '需要重复记忆' : summary.fruit >= 2 ? '结果稳定' : '继续观察', summary.bloom ? 'flower' : summary.repeat ? 'repeat' : 'olive') + '</div>' +
            '<div class="wc-kp-mini-grid">' + D.KNOWLEDGE_POINTS.map(function (kp) {
              var st = student.knowledge[kp.id] || 'unlit';
              return '<div class="wc-kp-mini wc-kp-mini--' + st + '"><span>' + D.stageMeta(st).label + '</span><b>' + esc(kp.name) + '</b></div>';
            }).join('') + '</div>' +
            '<div class="wc-channel-section"><h4>教师确认的证据</h4>' + v.evidenceList(student.evidence) + '</div>' +
            '<div class="wc-channel-section"><h4>当前仍不知道什么</h4><p>' + (hasBloom ? '尚未确认学生卡住的是概念起点还是计算步骤，需要通过一次最小支持验证。' : '暂无足够的新证据判断是否形成稳定迁移。') + '</p></div>' +
            '<div class="wc-channel-actions"><button type="button" class="wc-btn wc-btn--primary wc-btn--sm" data-action="create-support-task" data-student="' + esc(student.id) + '" data-role="assistant" data-type="assistant" data-kp="' + esc(D.KNOWLEDGE_POINTS.find(function (k) { return student.knowledge[k.id] === 'bloom'; }) ? D.KNOWLEDGE_POINTS.find(function (k) { return student.knowledge[k.id] === 'bloom'; }).id : 'kp_mono') + '" data-title="为' + esc(student.name) + '准备学科支持候选">' + icon('spark', 14) + ' 生成助教支持候选</button></div>' +
          '</section>' +

          '<section class="wc-card wc-channel-card wc-channel-card--emotion">' +
            '<div class="wc-card__head"><div><span class="wc-eyebrow">EMOTION CHANNEL</span><h3>情绪通道</h3></div>' + v.badge(emotion.label, emotion.confidence >= 0.7 ? 'ochre' : 'muted') + '</div>' +
            '<div class="wc-emotion-meter"><div class="wc-emotion-meter__label"><span>当前学习情境表达线索</span><b>' + Math.round((emotion.confidence || 0) * 100) + '% 置信度</b></div>' + v.progressBar(Math.round((emotion.confidence || 0) * 100), 'ochre') + '<p>' + esc(emotion.note) + '</p></div>' +
            '<div class="wc-channel-section"><h4>当前仍不知道什么</h4><p>事件本身不足以判断原因；需要班主任或咨询师在授权范围内进一步沟通。该信号只用于支持，不用于评价或标签。</p></div>' +
            '<div class="wc-channel-section"><h4>最小支持建议</h4><ul class="wc-evidence-list"><li>' + icon('check', 14) + '<span>先由班主任用非评价性语言了解卡点，不直接追问“你是不是不开心”。</span></li><li>' + icon('check', 14) + '<span>如果连续出现负荷信号，再由咨询师复核；不在班级公开讨论。</span></li></ul></div>' +
            '<div class="wc-channel-actions"><button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="create-support-task" data-student="' + esc(student.id) + '" data-role="homeroom" data-type="emotion" data-kp="' + esc(D.KNOWLEDGE_POINTS.find(function (k) { return student.knowledge[k.id] === 'bloom'; }) ? D.KNOWLEDGE_POINTS.find(function (k) { return student.knowledge[k.id] === 'bloom'; }).id : 'kp_mono') + '" data-title="跟进' + esc(student.name) + '的学习情绪线索">' + icon('heart', 14) + ' 交给班主任</button><button type="button" class="wc-btn wc-btn--ghost wc-btn--sm" data-action="create-support-task" data-student="' + esc(student.id) + '" data-role="counselor" data-type="counsel" data-kp="kp_mono" data-title="复核' + esc(student.name) + '的支持摘要">' + icon('shield', 14) + ' 提交咨询师复核</button></div>' +
          '</section>' +
        '</div>' +

        '<section class="wc-boundary-strip">' + icon('shield', 18) + '<p><b>边界声明：</b>本页呈现的是学习情境中的证据与待验证假设。情绪是独立通道；系统不进行临床诊断，不给学生贴标签，不把模型候选当成事实。</p></section>' +
      '</div>';
  }

  function renderAgents(state) {
    var agents = state.data.agents || [];
    var audit = (state.data.audit || []).slice(-6).reverse();
    return '' +
      '<div class="wc-deep-stack">' +
        '<section class="wc-card">' +
          '<div class="wc-card__head"><div><span class="wc-eyebrow">ANGELS · MULTI-AGENT COLLABORATION</span><h2>天使协作 · 多人 Agent</h2><p class="wc-muted">每位天使只读取自己授权范围内的上下文，只提出候选；教师确认后才进入任务与证据链。</p></div><button type="button" class="wc-btn wc-btn--secondary wc-btn--sm" data-action="refresh-agents">' + icon('refresh', 14) + ' 生成新一轮候选</button></div>' +
          '<div class="wc-agent-grid">' + agents.map(function (agent) {
            return '<article class="wc-agent-card ' + (agent.accepted ? 'is-accepted' : '') + '">' +
              '<div class="wc-agent-card__head"><span class="wc-agent-avatar">' + icon('spark', 18) + '</span><div><b>' + esc(agent.name) + '</b><small>' + esc(agent.scope) + '</small></div>' + v.badge(agent.status === 'active' ? '工作中' : '等待授权', agent.status === 'active' ? 'olive' : 'muted') + '</div>' +
              '<div class="wc-agent-card__meta"><span>' + icon('clock', 13) + '最近活动 ' + esc(agent.lastActive) + '</span>' + (agent.accepted ? v.badge('已采纳为候选任务', 'success') : agent.dismissed ? v.badge('已暂不采纳', 'muted') : v.badge('等待教师确认', 'warning')) + '</div>' +
              '<p class="wc-agent-card__proposal">' + esc(agent.proposal) + '</p>' +
              '<div class="wc-agent-card__foot">' +
                '<button type="button" class="wc-btn wc-btn--primary wc-btn--sm" data-action="accept-agent" data-id="' + esc(agent.id) + '" ' + ((agent.accepted || agent.dismissed) ? 'disabled' : '') + '>' + (agent.accepted ? '已采纳' : agent.dismissed ? '已暂不采纳' : '采纳为候选任务') + '</button>' +
                '<button type="button" class="wc-btn wc-btn--ghost wc-btn--sm" data-action="dismiss-agent" data-id="' + esc(agent.id) + '" ' + (agent.dismissed ? 'disabled' : '') + '>暂不采纳</button>' +
              '</div>' +
            '</article>';
          }).join('') + '</div>' +
        '</section>' +
        '<section class="wc-card">' +
          '<div class="wc-card__head"><div><span class="wc-eyebrow">COLLABORATION LOG</span><h3>协作记录</h3></div><span class="wc-badge wc-badge--muted">最近 ' + audit.length + ' 条</span></div>' +
          '<div class="wc-audit-list">' + audit.map(function (item) {
            return '<div class="wc-audit-row"><time>' + esc(item.time) + '</time><div><b>' + esc(item.actor) + ' · ' + esc(item.action) + '</b><span>' + esc(item.target) + (item.note ? ' · ' + esc(item.note) : '') + '</span></div></div>';
          }).join('') + '</div>' +
        '</section>' +
      '</div>';
  }

  D.views.deep = function (state) {
    var tab = state.ui.deepTab || 'timeline';
    var tabs = [
      ['timeline', '课堂时间线', 'mic'],
      ['grading', '批改工作台', 'camera'],
      ['forest', '知识森林', 'tree'],
      ['psych', '心理分析', 'brain'],
      ['agents', '天使协作', 'spark']
    ];
    var body = tab === 'grading' ? renderGrading(state) : tab === 'forest' ? renderForest(state) : tab === 'psych' ? renderPsych(state) : tab === 'agents' ? renderAgents(state) : renderTimeline(state);
    var ticket = state.ui.ticket;

    return '' +
      '<div class="wc-page wc-deep">' +
        '<header class="wc-deep-bar">' +
          '<div class="wc-deep-bar__left">' +
            '<button type="button" class="wc-btn wc-btn--ghost wc-btn--sm" data-action="navigate" data-surface="staff">' + icon('back', 15) + ' 返回 B 端系统</button>' +
            '<div class="wc-deep-brand"><span class="wc-brand__mark wc-brand__mark--sm">T</span><div><b>课堂总树展开工作区</b><small>同一 B 端系统内部 · 从企业微信任务卡进入</small></div></div>' +
          '</div>' +
          '<div class="wc-deep-bar__right">' +
            '<span class="wc-badge wc-badge--olive">' + esc(v.roleMeta(state.role).label) + '</span>' +
            '<span class="wc-badge wc-badge--muted">高二（3）班 · 数学</span>' +
            '<button type="button" class="wc-btn wc-btn--ghost wc-btn--sm" data-action="reset-demo">重置演示</button>' +
          '</div>' +
        '</header>' +
        '<div class="wc-ticket-banner ' + (ticket ? 'is-verified' : 'is-direct') + '">' +
          icon(ticket ? 'shield' : 'link', 17) +
          (ticket
            ? '<span><b>一次性深链票据校验通过</b> · 来源：企业微信任务卡 · 租户 / 角色 / 学生权限已在 Tender 侧重新校验（演示）</span>'
            : '<span><b>直接访问 DEMO</b> · 正式环境需从企业微信任务卡携带一次性深链票据；演示中可浏览全部页面。</span>') +
        '</div>' +
        '<nav class="wc-deep-tabs" aria-label="课堂总树展开工作区导航">' + tabs.map(function (t) {
          var active = tab === t[0];
          return '<button type="button" class="wc-deep-tab ' + (active ? 'is-active' : '') + '" data-action="select-deep-tab" data-tab="' + t[0] + '" ' + (active ? 'aria-current="page"' : '') + '>' + icon(t[2], 17) + '<span>' + t[1] + '</span></button>';
        }).join('') + '</nav>' +
        '<main class="wc-deep-main" id="app-main">' + body + '</main>' +
        (D.views.overlays ? D.views.overlays(state) : '') +
      '</div>';
  };
})();