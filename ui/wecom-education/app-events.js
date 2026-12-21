/* Tender Education · 企业微信第三方应用 DEMO · 事件绑定与启动 */
(function () {
  'use strict';
  var D = window.TenderDemo;
  var A = D.app;
  var X = D.actions;

  function onAction(action, target) {
    var d = target.dataset || {};
    switch (action) {
      case 'navigate':
        A.navigate({ surface: d.surface, page: d.page, tab: d.tab, student: d.student });
        break;
      case 'select-staff-page':
        A.state.ui.staffPage = d.page || 'tasks';
        A.state.ui.overlay = null;
        A.render({ keepScroll: false });
        break;
      case 'select-deep-tab':
        A.state.ui.deepTab = d.tab || 'timeline';
        A.state.ui.overlay = null;
        A.render({ keepScroll: false });
        break;
      case 'select-school-page':
        A.state.ui.schoolPage = d.page || 'overview';
        A.state.ui.overlay = null;
        A.render({ keepScroll: false });
        break;
      case 'select-parent-page':
        A.state.ui.parentPage = d.page || 'report';
        A.state.ui.overlay = null;
        A.render({ keepScroll: false });
        break;
      case 'filter-tasks':
        A.state.ui.taskFilter = d.filter || 'all';
        A.render({ keepScroll: true });
        break;
      case 'select-scheme': {
        var scheme = (A.state.data.schemes || []).find(function (s) { return s.id === d.scheme; });
        if (scheme) {
          A.state.data.meta.collectionScheme = scheme.id;
          A.saveData();
          A.render({ keepScroll: true });
          A.toast('已切换为' + scheme.label + '（演示）', 'info');
        }
        break;
      }
      case 'open-task': A.openOverlay('task', { id: d.id }); break;
      case 'open-student': A.openOverlay('student', { id: d.id }); break;
      case 'open-report': A.openOverlay('report', { studentId: d.student }); break;
      case 'open-agent-panel': A.openOverlay('agents'); break;
      case 'open-connector': A.openOverlay('connector'); break;
      case 'open-uninstall': A.openOverlay('uninstall'); break;
      case 'open-grade-edit': A.openOverlay('grade-edit', { batchId: A.state.ui.activeBatch, submissionId: A.state.ui.activeSubmission }); break;
      case 'open-parent-feedback': A.openOverlay('parent-feedback', { studentId: d.student }); break;
      case 'open-drilldown': A.openOverlay('drilldown', { studentId: d.student }); break;
      case 'open-deep': A.openDeep({ tab: d.tab, batch: d.batch, submission: d.submission, student: d.student }); break;
      case 'close-overlay': A.closeOverlay(); break;
      case 'reset-demo': A.resetDemo(); break;
      case 'toggle-task-done': X.toggleTaskDone(d.id); break;
      case 'delegate-task': X.delegateTask(d.id); break;
      case 'advance-lesson': X.advanceLesson(); break;
      case 'toggle-lesson': X.toggleLesson(); break;
      case 'check-blooms': X.checkBlooms(); break;
      case 'upload-homework': X.uploadHomework(); break;
      case 'select-batch': {
        A.state.ui.activeBatch = d.id || 'b_math';
        var batch = (A.state.data.batches || []).find(function (b) { return b.id === A.state.ui.activeBatch; });
        A.state.ui.activeSubmission = batch && batch.submissions && batch.submissions.length ? batch.submissions[0].id : '';
        A.render({ keepScroll: true });
        break;
      }
      case 'select-deep-batch': {
        A.state.ui.activeBatch = d.batch || 'b_math';
        var deepBatch = (A.state.data.batches || []).find(function (b) { return b.id === A.state.ui.activeBatch; });
        A.state.ui.activeSubmission = deepBatch && deepBatch.submissions && deepBatch.submissions.length ? deepBatch.submissions[0].id : '';
        A.render({ keepScroll: false });
        break;
      }
      case 'select-submission':
        A.state.ui.activeBatch = d.batch || A.state.ui.activeBatch;
        A.state.ui.activeSubmission = d.submission || A.state.ui.activeSubmission;
        A.render({ keepScroll: true });
        break;
      case 'confirm-submission': X.confirmSubmission(); break;
      case 'return-submission': X.returnSubmission(); break;
      case 'generate-homework-bloom-task': X.generateHomeworkBloomTasks(d.batch); break;
      case 'select-deep-student':
        A.state.ui.selectedStudent = d.id || 's_lin';
        A.render({ keepScroll: true });
        break;
      case 'select-forest-node':
        A.state.ui.selectedKp = d.kp || 'kp_mono';
        A.render({ keepScroll: true });
        break;
      case 'select-forest-cell':
        A.state.ui.selectedStudent = d.student || A.state.ui.selectedStudent;
        A.state.ui.selectedKp = d.kp || A.state.ui.selectedKp;
        A.render({ keepScroll: true });
        break;
      case 'accept-agent': X.acceptAgent(d.id); break;
      case 'dismiss-agent': X.dismissAgent(d.id); break;
      case 'refresh-agents': X.refreshAgents(); break;
      case 'create-support-task': X.createSupportTask(d); break;
      case 'decide-approval': X.decideApproval(d.id, d.decision); break;
      case 'arrange-support': X.arrangeSupport(d.id); break;
      case 'revoke-drilldown':
        A.state.ui.drilldownGrant = null;
        A.addAudit('收回下钻权限', '校级临时授权', '立即到期', '执行校长（演示）');
        A.saveData();
        A.render({ keepScroll: true });
        A.toast('已收回校级下钻权限。', 'ok');
        break;
      case 'export-audit': A.exportAudit(); break;
      case 'parent-confirm-receipt': X.parentConfirmReceipt(d.student); break;
      case 'parent-contact-teacher': X.parentContactTeacher(d.student); break;
      default: break;
    }
  }

  document.addEventListener('click', function (event) {
    var target = event.target.closest ? event.target.closest('[data-action]') : null;
    if (!target) return;
    var action = target.dataset.action;
    if (action === 'close-overlay' && target.classList.contains('wc-overlay')) {
      if (event.target !== target) return;
    }
    if (target.tagName === 'A') event.preventDefault();
    onAction(action, target);
  });

  document.addEventListener('change', function (event) {
    var target = event.target;
    if (!target || !target.dataset) return;
    if (target.dataset.action === 'change-role') {
      if (D.ROLES[target.value]) {
        A.state.role = target.value;
        A.state.ui.taskFilter = 'all';
        A.state.ui.overlay = null;
        var role = D.getRole(A.state.role);
        A.addAudit('切换演示身份', role.label + ' · ' + role.name, '权限范围重新计算，不继承上一个角色的操作上下文');
        A.saveData();
        A.render({ keepScroll: false });
        A.toast('已切换为 ' + role.label + ' 视图；权限与任务范围已重新计算。', 'info');
      }
    } else if (target.dataset.action === 'change-parent-child') {
      A.state.ui.parentStudent = target.value;
      A.state.ui.parentPage = 'report';
      A.render({ keepScroll: false });
    }
  });

  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!form || !form.dataset || !form.dataset.action) return;
    event.preventDefault();
    if (form.dataset.action === 'submit-report') X.submitReport(form);
    else if (form.dataset.action === 'submit-grade-edit') X.submitGradeEdit(form);
    else if (form.dataset.action === 'submit-parent-feedback') X.submitParentFeedback(form);
    else if (form.dataset.action === 'submit-drilldown') X.submitDrilldown(form);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && A.state.ui.overlay) A.closeOverlay();
  });

  A.applyUrl();
  A.render({ keepScroll: false });
})();