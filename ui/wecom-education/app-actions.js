/* Tender Education · 企业微信第三方应用 DEMO · 业务动作 */
(function () {
  'use strict';
  var D = window.TenderDemo;
  var A = D.app;
  var v = D.v;

  function advanceLesson() {
    var lesson = A.state.data.lesson;
    if (!lesson.nextSegments || !lesson.nextSegments.length) {
      A.toast('外部文本演示已到末尾；可重置演示数据重新体验。', 'info');
      return;
    }
    var seg = lesson.nextSegments.shift();
    lesson.segments.push(seg);
    lesson.elapsed += 70;
    lesson.stageIndex = Math.min(lesson.stages.length - 1, Math.max(0, Math.floor((lesson.segments.length - 1) / 2)));
    if (seg.studentId) {
      var student = D.getStudent(A.state.data, seg.studentId);
      if (student) {
        var line = '课堂 ' + seg.time + '：' + seg.text;
        if (student.evidence.indexOf(line) < 0) student.evidence.push(line);
        student.updatedAt = D.nowTime();
        if (seg.emotionHint) {
          var parts = seg.emotionHint.split(' · ');
          var label = parts[0] || student.emotion.label;
          var match = seg.emotionHint.match(/置信度\s*([0-9.]+)/);
          var confidence = match ? parseFloat(match[1]) : student.emotion.confidence;
          var tone = (label === '专注' || label === '自信') ? 'confident' : (label === '平稳' ? 'calm' : (label === '负荷偏高' ? 'low' : (label === '困惑' ? 'confused' : 'tense')));
          student.emotion = { label: label, tone: tone, confidence: confidence, note: '来自最新外部文本的学习情境线索；仅作为待教师确认的假设。' };
        }
      }
    }
    A.addAudit('追加外部文本', seg.speaker + ' · ' + seg.time, '自动关联知识点：' + v.kpName(seg.kpId));
    A.saveData();
    A.render({ keepScroll: true });
    A.toast('已追加 1 段外部文本（演示）（' + seg.speaker + ' · ' + seg.time + '）', 'ok');
  }

  function toggleLesson() {
    A.state.data.lesson.running = !A.state.data.lesson.running;
    A.saveData();
    A.render({ keepScroll: true });
    A.toast(A.state.data.lesson.running ? '已继续外部文本演示。' : '已暂停接入；当前课堂授权暂停。', 'info');
  }

  function checkBlooms() {
    var created = 0;
    var existing = 0;
    (A.state.data.students || []).forEach(function (student) {
      var bloomKps = D.KNOWLEDGE_POINTS.filter(function (kp) { return student.knowledge[kp.id] === 'bloom'; });
      bloomKps.forEach(function (kp) {
        var asset = A.ensureTask({
          studentId: student.id, role: 'assistant', type: 'assistant', kpId: kp.id,
          title: '为' + student.name + '准备“' + kp.name + '”最小支持',
          priority: '中', source: '上课状态 · 开花检测',
          evidence: student.name + ' 在“' + kp.name + '”出现开花；当前情绪线索：' + student.emotion.label + '（置信度 ' + Math.round(student.emotion.confidence * 100) + '%）。',
          proposal: '先确认卡点，再用 1 道最小变式题验证；不直接给完整答案。'
        });
        if (asset.created) created += 1; else existing += 1;
      });
      if (student.emotion && ['tense', 'confused', 'low'].indexOf(student.emotion.tone) >= 0) {
        var kp = D.KNOWLEDGE_POINTS.find(function (item) { return student.knowledge[item.id] === 'bloom'; }) || D.KNOWLEDGE_POINTS[0];
        var emotionTask = A.ensureTask({
          studentId: student.id, role: 'homeroom', type: 'emotion', kpId: kp.id,
          title: '跟进' + student.name + '的学习情绪线索', priority: '中', source: '上课状态 · 开花检测',
          evidence: '课堂情绪线索：' + student.emotion.label + '（置信度 ' + Math.round(student.emotion.confidence * 100) + '%）；需要教师确认，不贴标签。',
          proposal: '先用非评价性语言询问卡点，确认是否需要学科老师协同。'
        });
        if (emotionTask.created) created += 1; else existing += 1;
      }
    });
    if (created) A.addAudit('开花检测生成候选', '课堂 · ' + A.state.data.lesson.title, '新生成 ' + created + ' 条候选任务，等待教师确认');
    A.saveData();
    A.render({ keepScroll: true });
    A.toast('开花检查完成：新生成 ' + created + ' 条候选任务' + (existing ? '；' + existing + ' 条已有任务，未重复创建' : '') + '。', 'ok');
  }

  function uploadHomework() {
    var batch = (A.state.data.batches || []).find(function (b) { return b.id === 'b_math'; });
    if (!batch) return;
    if (batch.submissions.some(function (s) { return s.id === 'sub_upload_demo'; })) {
      A.toast('本次演示已模拟上传 1 份作业；可重置后重新体验。', 'info');
      return;
    }
    batch.submissions.unshift({
      id: 'sub_upload_demo', studentId: 's_gu', question: '第 21 题（模拟拍照）', kpId: 'kp_mono',
      status: 'draft', confidence: 0.86, bloom: false,
      answer: '先求出导数，再根据导数符号判断单调区间。',
      candidate: '思路正确；建议补充区间端点说明。',
      lines: ['第 21 题 · 单调区间', '先求导数，再判断符号', '写出单调递增与递减区间'],
      note: '模拟拍照上传 · 演示'
    });
    A.addAudit('拍照上传作业', '顾清和 · 第 21 题', '已生成 AI 批改候选，等待教师确认');
    A.saveData();
    A.render({ keepScroll: true });
    A.toast('已模拟上传并识别 1 份作业（顾清和 · 第 21 题）；请到批改工作台确认。', 'ok');
  }

  function generateHomeworkBloomTasks(batchId) {
    var batch = (A.state.data.batches || []).find(function (b) { return b.id === batchId; });
    if (!batch) return;
    var created = 0;
    (batch.submissions || []).forEach(function (sub) {
      if (!sub.bloom) return;
      var student = D.getStudent(A.state.data, sub.studentId);
      var kp = D.getKp(sub.kpId);
      var result = A.ensureTask({
        studentId: sub.studentId, role: 'assistant', type: 'assistant', kpId: sub.kpId,
        title: '为' + (student ? student.name : '学生') + '准备“' + (kp ? kp.name : '知识点') + '”讲评候选',
        source: '作业状态 · ' + batch.subject, evidence: sub.candidate,
        proposal: '根据作业错误准备对比卡片，等待学科老师确认。'
      });
      if (result.created) created += 1;
    });
    if (created) A.addAudit('作业开花生成候选', batch.subject + ' · ' + batch.title, '新生成 ' + created + ' 条助教候选任务');
    A.saveData();
    A.render({ keepScroll: true });
    A.toast(created ? '已为 ' + created + ' 处作业开花生成助教候选任务。' : '本批开花已有候选任务，未重复创建。', 'ok');
  }

  function confirmSubmission() {
    var batch = (A.state.data.batches || []).find(function (b) { return b.id === A.state.ui.activeBatch; }) || (A.state.data.batches || [])[0];
    if (!batch) return;
    var sub = (batch.submissions || []).find(function (s) { return s.id === A.state.ui.activeSubmission; }) || batch.submissions[0];
    if (!sub) return;
    var previous = sub.status;
    sub.status = 'confirmed';
    if (previous === 'manual') batch.manual = Math.max(0, (batch.manual || 0) - 1);
    batch.confirmed = Math.min(batch.total || 9999, (batch.confirmed || 0) + (previous === 'confirmed' ? 0 : 1));
    var student = A.currentStudent(sub.studentId);
    A.addAudit('确认作业批改', (student ? student.name : '学生') + ' · ' + sub.question, '教师已确认 AI 批改候选并写入证据链');
    A.saveData();
    A.render({ keepScroll: true });
    A.toast('已确认批改并写入证据链（演示）。', 'ok');
  }

  function returnSubmission() {
    var batch = (A.state.data.batches || []).find(function (b) { return b.id === A.state.ui.activeBatch; }) || (A.state.data.batches || [])[0];
    if (!batch) return;
    var sub = (batch.submissions || []).find(function (s) { return s.id === A.state.ui.activeSubmission; }) || batch.submissions[0];
    if (!sub) return;
    sub.status = 'returned';
    var student = A.currentStudent(sub.studentId);
    A.addAudit('退回作业重拍', (student ? student.name : '学生') + ' · ' + sub.question, '教师退回 AI 候选，要求重新采集');
    A.saveData();
    A.render({ keepScroll: true });
    A.toast('已退回重拍（演示）。', 'ok');
  }

  function acceptAgent(agentId) {
    var agent = (A.state.data.agents || []).find(function (a) { return a.id === agentId; });
    if (!agent) return;
    if (agent.accepted) { A.toast('这条天使候选已经转为任务。', 'info'); return; }
    agent.accepted = true;
    agent.dismissed = false;
    var existing = (A.state.data.tasks || []).some(function (t) { return t.sourceAgentId === agent.id; });
    if (!existing) {
      A.state.data.tasks.unshift({
        id: D.uid('t'), type: agent.type || 'assistant', role: agent.role || 'assistant',
        studentId: agent.studentId, kpId: agent.kpId, title: agent.title || ('天使候选：' + agent.proposal.slice(0, 18)),
        priority: '中', status: 'pending', bloom: agent.type !== 'parent' && agent.type !== 'counsel',
        source: '天使协作 · 教师采纳', due: '今日 18:00', evidence: agent.proposal,
        proposal: '已采纳为候选任务；请教师确认最小支持并记录结果。',
        createdAt: D.nowTime(), sourceAgentId: agent.id
      });
    }
    A.addAudit('采纳天使候选', agent.name, '已生成候选任务，仍需教师确认');
    A.saveData();
    A.render({ keepScroll: true });
    A.toast('已把 ' + agent.name + ' 的建议转为任务候选。', 'ok');
  }

  function dismissAgent(agentId) {
    var agent = (A.state.data.agents || []).find(function (a) { return a.id === agentId; });
    if (!agent) return;
    agent.accepted = false;
    agent.dismissed = true;
    A.addAudit('暂不采纳天使候选', agent.name, '记录决定，不进入任务队列');
    A.saveData();
    A.render({ keepScroll: true });
    A.toast('已记录：暂不采纳该候选。', 'info');
  }

  function refreshAgents() {
    (A.state.data.agents || []).forEach(function (agent) {
      agent.accepted = false;
      agent.dismissed = false;
      agent.lastActive = D.nowTime();
    });
    A.addAudit('刷新天使候选', '5 位天使', '重新计算授权上下文内的候选，等待教师确认');
    A.saveData();
    A.render({ keepScroll: true });
    A.toast('已刷新天使候选；所有候选重新等待教师确认。', 'ok');
  }

  function createSupportTask(dataset) {
    var student = A.currentStudent(dataset.student);
    if (!student) return;
    var kpId = dataset.kp || 'kp_mono';
    var role = dataset.role || 'assistant';
    var type = dataset.type || 'assistant';
    var title = dataset.title || ('为' + student.name + '准备支持候选');
    var result = A.ensureTask({
      studentId: student.id, role: role, type: type, kpId: kpId, title: title,
      priority: type === 'counsel' ? '高' : '中', source: '深度工作台 · 教师确认',
      evidence: student.evidence.slice(0, 2).join('；') || student.emotion.note,
      proposal: type === 'emotion' ? '先用非评价性语言询问卡点，确认是否需要学科老师协同。' : type === 'counsel' ? '先查看授权摘要，再由班主任完成第一次沟通，必要时转介。' : '先确认卡点，再用 1 道最小变式题验证；不直接给完整答案。'
    });
    if (result.created) {
      A.addAudit('创建支持候选', title, '由教师从深度工作台发起，等待确认');
      A.saveData();
      A.render({ keepScroll: true });
      A.toast('已生成候选任务：' + D.getRole(role).label + '将看到这条任务。', 'ok');
    } else {
      A.toast('已有同类候选任务，未重复创建。', 'info');
    }
  }

  function delegateTask(taskId) {
    var task = (A.state.data.tasks || []).find(function (t) { return t.id === taskId; });
    var select = document.getElementById('delegate-role-select');
    if (!task || !select) return;
    task.role = select.value;
    task.status = 'pending';
    var role = D.getRole(select.value);
    A.addAudit('转交任务', task.title, '转交给 ' + role.label + ' · ' + role.name);
    A.saveData();
    A.closeOverlay();
    A.toast('任务已转交给 ' + role.label + '。', 'ok');
  }

  function toggleTaskDone(taskId) {
    var task = (A.state.data.tasks || []).find(function (t) { return t.id === taskId; });
    if (!task) return;
    task.status = 'done';
    var student = A.currentStudent(task.studentId);
    A.addAudit('确认任务完成', (student ? student.name : '') + ' · ' + task.title, '已写入教师确认的证据链');
    A.saveData();
    A.closeOverlay();
    A.toast('任务已完成并写入证据链。', 'ok');
  }

  function decideApproval(id, decision) {
    var approval = (A.state.data.approvals || []).find(function (a) { return a.id === id; });
    if (!approval) return;
    var noteInput = document.getElementById('approval-note-' + id);
    approval.status = decision === 'approved' ? 'approved' : 'rejected';
    approval.decidedAt = '12 月 19 日 ' + D.nowTime();
    approval.decisionNote = noteInput ? noteInput.value.trim() : '';
    A.addAudit(decision === 'approved' ? '批准审批' : '驳回审批', approval.title, approval.decisionNote || '无补充意见', '执行校长（演示）');
    A.saveData();
    A.render({ keepScroll: true });
    A.toast(decision === 'approved' ? '已批准，并写入审计记录。' : '已驳回，并保留审批意见。', 'ok');
  }

  function arrangeSupport(id) {
    var teacher = (A.state.data.teachers || []).find(function (t) { return t.id === id; });
    if (!teacher) return;
    teacher.status = 'supported';
    teacher.support = '已安排：' + teacher.support.replace(/^已安排：/, '');
    A.addAudit('安排教师支持', teacher.name + ' · ' + teacher.role, teacher.support, '执行校长（演示）');
    A.saveData();
    A.render({ keepScroll: true });
    A.toast('已为 ' + teacher.name + ' 安排支持，并写入审计。', 'ok');
  }

  function submitReport(form) {
    var studentId = form.dataset.student;
    var report = (A.state.data.reports || []).find(function (r) { return r.studentId === studentId; });
    if (!report) return;
    var formData = new FormData(form);
    report.status = 'sent';
    report.sentAt = '12 月 19 日 ' + D.nowTime();
    report.readAt = '';
    report.note = String(formData.get('note') || report.note || '').trim();
    report.includeEmotion = formData.get('includeEmotion') === 'on';
    var student = A.currentStudent(studentId);
    (A.state.data.tasks || []).forEach(function (task) {
      if (task.type === 'parent' && task.studentId === studentId && task.role === 'homeroom' && task.status !== 'done') task.status = 'done';
    });
    A.addAudit('确认并发送家长报告', (student ? student.name : '学生') + ' · ' + report.week, '仅发送教师确认后的汇总');
    A.saveData();
    A.closeOverlay();
    A.toast('已发送到家长微信端（演示）；真实发送需接入外部联系人通道。', 'ok');
  }

  function submitGradeEdit(form) {
    var batch = (A.state.data.batches || []).find(function (b) { return b.id === form.dataset.batch; });
    var sub = batch ? (batch.submissions || []).find(function (s) { return s.id === form.dataset.submission; }) : null;
    if (!batch || !sub) return;
    var formData = new FormData(form);
    sub.candidate = String(formData.get('candidate') || sub.candidate).trim();
    if (formData.get('confirm') === 'on') {
      var previous = sub.status;
      sub.status = 'confirmed';
      if (previous === 'manual') batch.manual = Math.max(0, (batch.manual || 0) - 1);
      if (previous !== 'confirmed') batch.confirmed = Math.min(batch.total || 9999, (batch.confirmed || 0) + 1);
    }
    var student = A.currentStudent(sub.studentId);
    A.addAudit('修改并确认批改候选', (student ? student.name : '学生') + ' · ' + sub.question, '教师已确认最终批改结论');
    A.saveData();
    A.closeOverlay();
    A.toast('批改候选已更新并确认。', 'ok');
  }

  function submitParentFeedback(form) {
    var studentId = form.dataset.student;
    var report = (A.state.data.reports || []).find(function (r) { return r.studentId === studentId; });
    var student = A.currentStudent(studentId);
    if (!report || !student) return;
    var formData = new FormData(form);
    var reason = String(formData.get('reason') || '暂无');
    var detail = String(formData.get('detail') || '').trim();
    var feedback = reason + (detail ? '：' + detail : '');
    report.parentFeedback = feedback;
    report.status = 'receipt';
    report.readAt = report.readAt || ('12 月 19 日 ' + D.nowTime());
    A.ensureTask({
      studentId: studentId, role: 'homeroom', type: 'parent', kpId: 'kp_mono',
      title: '家长回执：' + student.name + ' 家庭支持需求', source: '家长微信端 · 反馈',
      evidence: '家长反馈：' + feedback,
      proposal: '班主任查看后与家长确认下一步最小支持，避免把压力转嫁给孩子。'
    });
    A.addAudit('家长提交家庭反馈', student.name + ' 家长', feedback);
    A.saveData();
    A.closeOverlay();
    A.render({ keepScroll: true });
    A.toast('反馈已提交，班主任会在工作台看到。', 'ok');
  }

  function submitDrilldown(form) {
    var student = A.currentStudent(form.dataset.student);
    if (!student) return;
    var formData = new FormData(form);
    var reason = String(formData.get('reason') || '').trim();
    if (!reason) { A.toast('请填写申请事由。', 'warn'); return; }
    var scope = String(formData.get('scope') || '仅支持摘要');
    var duration = Number(formData.get('duration') || 86400000);
    A.state.ui.drilldownGrant = {
      studentId: student.id, studentName: student.name, scope: scope, reason: reason,
      expiresAt: Date.now() + duration,
      summary: '课堂情绪线索：' + student.emotion.label + '（置信度 ' + Math.round(student.emotion.confidence * 100) + '%）。教师确认证据：' + student.evidence.slice(0, 2).join('；') + '。当前仍不知道原因，需要班主任或咨询师进一步沟通。'
    };
    A.addAudit('受控下钻授权', student.name + ' · ' + scope, '事由：' + reason, '执行校长（演示）');
    A.saveData();
    A.closeOverlay();
    A.toast('已创建受控下钻授权（演示）；到期自动收回并保留审计。', 'ok');
  }

  function parentConfirmReceipt(studentId) {
    var report = (A.state.data.reports || []).find(function (r) { return r.studentId === studentId; });
    var student = A.currentStudent(studentId);
    if (!report) return;
    if (report.status !== 'sent') { A.toast('当前报告不需要重复确认。', 'info'); return; }
    report.status = 'read';
    report.readAt = '12 月 19 日 ' + D.nowTime();
    A.addAudit('家长确认收到报告', (student ? student.name : '学生') + ' · ' + report.week, '家长微信端回执');
    A.saveData();
    A.render({ keepScroll: true });
    A.toast('已确认收到，班主任会看到回执。', 'ok');
  }

  function parentContactTeacher(studentId) {
    var student = A.currentStudent(studentId);
    var report = (A.state.data.reports || []).find(function (r) { return r.studentId === studentId; });
    if (!student) return;
    if (report && report.communicationRequested) { A.toast('已提交过沟通申请，班主任会尽快联系您。', 'info'); return; }
    if (report) report.communicationRequested = true;
    var result = A.ensureTask({
      studentId: studentId, role: 'homeroom', type: 'parent', kpId: 'kp_mono',
      title: '家长沟通：' + student.name + ' 家长申请', source: '家长微信端 · 沟通申请',
      evidence: '家长在微信端申请与老师沟通，未填写原因。',
      proposal: '班主任先确认家长最关心的问题，再决定是否需要学科老师或咨询师协同。'
    });
    A.addAudit('家长申请与老师沟通', student.name + ' 家长', '已进入班主任任务队列');
    A.saveData();
    A.render({ keepScroll: true });
    A.toast(result.created ? '已提交沟通申请，班主任会在工作台看到。' : '已存在沟通任务，班主任会尽快处理。', 'ok');
  }

  D.actions = {
    advanceLesson: advanceLesson, toggleLesson: toggleLesson, checkBlooms: checkBlooms,
    uploadHomework: uploadHomework, generateHomeworkBloomTasks: generateHomeworkBloomTasks,
    confirmSubmission: confirmSubmission, returnSubmission: returnSubmission,
    acceptAgent: acceptAgent, dismissAgent: dismissAgent, refreshAgents: refreshAgents,
    createSupportTask: createSupportTask, delegateTask: delegateTask, toggleTaskDone: toggleTaskDone,
    decideApproval: decideApproval, arrangeSupport: arrangeSupport,
    submitReport: submitReport, submitGradeEdit: submitGradeEdit,
    submitParentFeedback: submitParentFeedback, submitDrilldown: submitDrilldown,
    parentConfirmReceipt: parentConfirmReceipt, parentContactTeacher: parentContactTeacher
  };
})();