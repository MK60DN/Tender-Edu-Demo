/* Tender Education · 企业微信第三方应用 DEMO · 演示数据与领域常量
 * 所有姓名、学校、外部文本片段、作业与连接器标识均为演示数据，不代表真实学校生产数据。
 */
(function () {
  'use strict';

  window.TenderDemo = window.TenderDemo || {};

  var ROLES = {
    homeroom: {
      id: 'homeroom', label: '班主任', name: '周文静', initial: '周',
      scope: '高二（3）班', description: '跨课堂、作业、家庭动作与次日验证'
    },
    subject: {
      id: 'subject', label: '学科老师', name: '李明远', initial: '李',
      scope: '高二（3）班 · 数学', description: '当前课堂场景的 Human Metameta'
    },
    counselor: {
      id: 'counselor', label: '心理咨询师', name: '王宁', initial: '王',
      scope: '高二年级', description: '在授权范围内提供支持与转介'
    },
    assistant: {
      id: 'assistant', label: '助教任务权限', name: '助教任务队列', initial: '助',
      scope: '按任务授予 · 不是独立账号', description: '处理被派发的学科讲评、批改候选与复现任务'
    }
  };

  var ROLE_ORDER = ['homeroom', 'subject', 'counselor'];

  var KNOWLEDGE_POINTS = [
    { id: 'kp_limit', name: '导数定义', unit: '导数与函数单调性', short: '理解导数符号与函数变化的关系', order: 1 },
    { id: 'kp_mono', name: '单调区间', unit: '导数与函数单调性', short: '由导数符号判断单调区间', order: 2 },
    { id: 'kp_extrema', name: '极值判定', unit: '导数与函数单调性', short: '识别极值点与端点的区别', order: 3 },
    { id: 'kp_param', name: '含参讨论', unit: '导数与函数单调性', short: '在参数变化下讨论单调性', order: 4 }
  ];

  var STAGE_META = {
    unlit: { label: '未点亮', tone: 'muted', order: 0, meaning: '尚未形成可确认的证据' },
    repeat: { label: '需要重复记忆', tone: 'repeat', order: 1, meaning: '尚未稳定，需要一次短复现、间隔重复或次日最小验证' },
    bloom: { label: '开花需干预', tone: 'flower', order: 2, meaning: '已出现明确卡点或误解，需要最小支持' },
    fruit: { label: '结果', tone: 'fruit', order: 3, meaning: '已经形成稳定理解，可迁移到新问题' }
  };

  var TASK_TYPES = {
    subject: { label: '学科支持', tone: 'olive', icon: 'book' },
    emotion: { label: '情绪关怀', tone: 'ochre', icon: 'heart' },
    homework: { label: '作业批改', tone: 'blue', icon: 'camera' },
    parent: { label: '家长反馈', tone: 'mauve', icon: 'message' },
    counsel: { label: '咨询复核', tone: 'mauve', icon: 'shield' },
    assistant: { label: '助教任务', tone: 'blue', icon: 'list' }
  };

  var TASK_STATUS = {
    pending: { label: '待处理', tone: 'warning' },
    in_progress: { label: '进行中', tone: 'info' },
    done: { label: '已完成', tone: 'success' },
    delegated: { label: '已转交', tone: 'muted' }
  };

  var REPORT_STATUS = {
    draft: { label: '待教师确认', tone: 'warning' },
    sent: { label: '已发送 · 待家长确认', tone: 'info' },
    read: { label: '家长已确认收到', tone: 'success' },
    receipt: { label: '家长已反馈', tone: 'mauve' }
  };

  var SCHEMES = [
    {
      id: 'baseline', short: '全班基线 · 文本 + 作业', label: '全班基线：外部文本 + 作业',
      note: '全班默认，不依赖手环',
      summary: '全班默认基线：课堂外部文本 + 课后作业 + 教师观察；不要求佩戴手环，手环不是班级标配。'
    },
    {
      id: 'one2one', short: '个体增强 · 一对一手环', label: '个体一对一增强：按需手环',
      note: '少数学生，按授权一对一',
      summary: '在基线之上，只对少数需要重点情绪/负荷支持的学生，在一对一、授权、限时场景中按需使用外部手环；只进入情绪通道，不推断其他学生。'
    }
  ];

  var SEED = {
    meta: {
      version: 1,
      generatedAt: '2026-12-19 09:45',
      collectionScheme: 'baseline',
      demoNotice: 'DEMO · 所有学校、教师、学生、外部文本和作业均为演示数据；真实企业微信授权、通讯录同步、消息发送、外部 ASR/OCR 与家长微信通道尚未接入；Tender 不自研录音与 ASR。'
    },
    school: {
      name: '青禾实验中学',
      shortName: '青禾',
      tenantId: 'school_qinghe_demo',
      grade: '高二',
      className: '高二（3）班',
      term: '2026 秋季学期',
      week: '第 16 周',
      studentCount: 42
    },
    lesson: {
      id: 'lesson_math_1219',
      title: '导数与函数单调性（第 2 课时）',
      subject: '数学',
      className: '高二（3）班',
      teacher: '李明远',
      elapsed: 1712,
      running: true,
      stageIndex: 2,
      stages: ['开场定向', '讲解与追问', '引导练习', '独立迁移', '收束与验证'],
      segments: [
        { id: 'seg_01', time: '00:02:10', speaker: '李明远', role: '老师', text: '我们先看导数的符号怎样决定函数的单调性。', kpId: 'kp_limit', studentId: '', aiHint: '课堂指令 · 未归属学生' },
        { id: 'seg_02', time: '00:08:42', speaker: '林晨', role: '学生', text: '老师，分类讨论的时候我先看哪一项？', kpId: 'kp_mono', studentId: 's_lin', emotionHint: '紧张 · 置信度 0.72', aiHint: '开花候选 · 单调区间 · 待教师确认' },
        { id: 'seg_03', time: '00:12:05', speaker: '许嘉木', role: '学生', text: '如果导数在区间内小于零，原函数就递减。', kpId: 'kp_param', studentId: 's_xu', emotionHint: '自信 · 置信度 0.80', aiHint: '结果候选 · 含参讨论 · 待教师确认' },
        { id: 'seg_04', time: '00:18:30', speaker: '周予安', role: '学生', text: '极值点是不是也可能是端点？', kpId: 'kp_extrema', studentId: 's_zhou', emotionHint: '困惑 · 置信度 0.69', aiHint: '开花候选 · 极值判定 · 待教师确认' },
        { id: 'seg_05', time: '00:25:14', speaker: '李明远', role: '老师', text: '做完练习的同学，把关键步骤写给同桌看。', kpId: 'kp_param', studentId: '' }
      ],
      nextSegments: [
        { id: 'seg_06', time: '00:31:08', speaker: '沈星遥', role: '学生', text: '我先跳过最后一道，等会儿再写。', kpId: 'kp_mono', studentId: 's_shen', emotionHint: '负荷偏高 · 置信度 0.64', aiHint: '开花候选 · 单调区间 · 情绪通道独立' },
        { id: 'seg_07', time: '00:34:16', speaker: '陈知夏', role: '学生', text: '端点代入以后，还要比较左右两侧吗？', kpId: 'kp_extrema', studentId: 's_chen', emotionHint: '平稳 · 置信度 0.74', aiHint: '需要重复记忆候选 · 极值判定 · 待教师确认' },
        { id: 'seg_08', time: '00:38:40', speaker: '李明远', role: '老师', text: '给大家一分钟，把刚才的错因写成一个可验证的句子。', kpId: 'kp_mono', studentId: '' },
        { id: 'seg_09', time: '00:42:12', speaker: '林晨', role: '学生', text: '我知道要先看导数在区间内是否变号了。', kpId: 'kp_mono', studentId: 's_lin', emotionHint: '专注 · 置信度 0.78', aiHint: '结果候选 · 单调区间 · 待教师确认' }
      ]
    },
    students: [
      {
        id: 's_lin', name: '林晨', initial: '林', tone: 'ochre',
        knowledge: { kp_limit: 'fruit', kp_mono: 'bloom', kp_extrema: 'unlit', kp_param: 'unlit' },
        emotion: { label: '紧张', tone: 'tense', confidence: 0.72, note: '连续两次回答前停顿变长；只作为学习情境中的表达线索。' },
        support: '等待学科支持', supportTone: 'flower',
        voice: '“我知道要分类，但不知道从哪一步开始。”',
        evidence: ['课堂 00:08:42：回答前停顿约 6 秒', '作业第 18 题：单调区间方向判断错误'],
        wristband: { full: { type: 'HRV', summary: '相对自身基线略升高', quality: 'good' }, low: { type: 'HRV', summary: '相对自身基线略升高', quality: 'good' } },
        updatedAt: '09:42'
      },
      {
        id: 's_zhou', name: '周予安', initial: '周', tone: 'mauve',
        knowledge: { kp_limit: 'fruit', kp_mono: 'repeat', kp_extrema: 'bloom', kp_param: 'unlit' },
        emotion: { label: '困惑', tone: 'confused', confidence: 0.69, note: '连续两次未提交练习，提问集中在端点概念。' },
        support: '等待班主任关怀', supportTone: 'ochre',
        voice: '“极值点是不是也可能是端点？”',
        evidence: ['课堂 00:18:30：提出问题，语气不确定', '作业第 20 题：混淆端点与极值点', '作业第 22 题：同类步骤需要提示'],
        wristband: { full: { type: 'HRV', summary: '基线附近', quality: 'good' }, low: null },
        updatedAt: '09:40'
      },
      {
        id: 's_chen', name: '陈知夏', initial: '陈', tone: 'olive',
        knowledge: { kp_limit: 'fruit', kp_mono: 'fruit', kp_extrema: 'repeat', kp_param: 'unlit' },
        emotion: { label: '平稳', tone: 'calm', confidence: 0.74, note: '课堂参与稳定，暂无需要立即介入的信号。' },
        support: '极值判定需一次短复现', supportTone: 'repeat',
        voice: '“端点代入以后，还要比较左右两侧吗？”',
        evidence: ['课堂 00:34:16：主动确认步骤', '作业第 15 题：基础步骤正确', '极值判定：需要提示后才能继续'],
        wristband: { full: { type: 'HRV', summary: '基线附近', quality: 'good' }, low: null },
        updatedAt: '09:35'
      },
      {
        id: 's_xu', name: '许嘉木', initial: '许', tone: 'olive',
        knowledge: { kp_limit: 'fruit', kp_mono: 'fruit', kp_extrema: 'fruit', kp_param: 'fruit' },
        emotion: { label: '自信', tone: 'confident', confidence: 0.80, note: '能够用自己的话解释导数符号与单调性的关系。' },
        support: '结果成熟，可迁移', supportTone: 'fruit',
        voice: '“如果导数在区间内小于零，原函数就递减。”',
        evidence: ['课堂 00:12:05：完整复述规律', '迁移练习：正确完成 2 道变式题'],
        wristband: { full: { type: 'ECG', summary: '节律稳定', quality: 'good' }, low: null },
        updatedAt: '09:38'
      },
      {
        id: 's_shen', name: '沈星遥', initial: '沈', tone: 'blue',
        knowledge: { kp_limit: 'fruit', kp_mono: 'bloom', kp_extrema: 'unlit', kp_param: 'unlit' },
        emotion: { label: '负荷偏高', tone: 'low', confidence: 0.64, note: '近三次课堂出现回避表达；置信度中等，需要教师确认。' },
        support: '等待班主任与咨询师协同', supportTone: 'ochre',
        voice: '“我先跳过最后一道，等会儿再写。”',
        evidence: ['课堂 00:31:08：回避长题', '近三次练习未完成率上升'],
        wristband: { full: { type: 'HRV', summary: '相对自身基线升高', quality: 'fair' }, low: { type: 'HRV', summary: '相对自身基线升高', quality: 'fair' } },
        updatedAt: '09:39'
      },
      {
        id: 's_gu', name: '顾清和', initial: '顾', tone: 'blue',
        knowledge: { kp_limit: 'repeat', kp_mono: 'unlit', kp_extrema: 'unlit', kp_param: 'unlit' },
        emotion: { label: '专注', tone: 'focused', confidence: 0.76, note: '能够跟随课堂节奏，等待进一步证据。' },
        support: '需要重复记忆：安排概念复述', supportTone: 'repeat',
        voice: '“导数定义里的极限，我还没完全想明白。”',
        evidence: ['课堂：主动记录关键步骤', '作业第 12 题：概念辨析不完整'],
        wristband: { full: { type: 'ECG', summary: '节律稳定', quality: 'good' }, low: null },
        updatedAt: '09:33'
      }
    ],
    tasks: [
      {
        id: 't_001', type: 'subject', role: 'assistant', studentId: 's_lin', kpId: 'kp_mono',
        title: '为林晨准备“单调区间”最小支持', priority: '高', status: 'pending', bloom: true,
        source: '上课状态 · 09:38', due: '今日 16:00',
        evidence: '课堂回答前停顿约 6 秒；作业第 18 题单调区间方向判断错误。',
        proposal: '先确认“分类讨论的起点”，再用 1 道变式题验证；不直接给完整答案。',
        createdAt: '09:38'
      },
      {
        id: 't_002', type: 'emotion', role: 'homeroom', studentId: 's_zhou', kpId: 'kp_extrema',
        title: '跟进周予安的情绪线索', priority: '高', status: 'pending', bloom: true,
        source: '上课状态 · 09:40', due: '今日 15:30',
        evidence: '连续两次未提交练习；课堂提问时语气不确定。',
        proposal: '先用非评价性语言询问卡点，确认是否需要学科老师协同。',
        createdAt: '09:40'
      },
      {
        id: 't_003', type: 'homework', role: 'subject', studentId: 's_lin', kpId: 'kp_mono',
        title: '确认高二（3）班数学作业批改候选', priority: '中', status: 'in_progress', bloom: false,
        source: '作业状态 · 12.18', due: '今日 18:00',
        evidence: '42 份提交，37 份已有 AI 候选，5 份需要人工复核。',
        proposal: '优先复核低置信度作业；任何最终批准都由学科老师完成。',
        createdAt: '08:55'
      },
      {
        id: 't_004', type: 'parent', role: 'homeroom', studentId: 's_lin', kpId: 'kp_mono',
        title: '确认林晨本周家长反馈', priority: '中', status: 'pending', bloom: false,
        source: '家长反馈 · 待确认', due: '今日 19:00',
        evidence: '报告草稿已生成，包含 3 条教师确认证据。',
        proposal: '保留“家庭支持动作”，去掉未确认的推测和临床化表述。',
        createdAt: '09:05'
      },
      {
        id: 't_005', type: 'counsel', role: 'counselor', studentId: 's_shen', kpId: 'kp_mono',
        title: '复核沈星遥的负荷信号', priority: '中', status: 'pending', bloom: false,
        source: '心理分析 · 受控摘要', due: '明日 10:00',
        evidence: '近 3 次课堂情绪线索连续偏低，置信度 0.64；原始对话未进入摘要。',
        proposal: '先查看授权摘要，由班主任完成第一次沟通；必要时再转介。',
        createdAt: '09:25'
      },
      {
        id: 't_006', type: 'assistant', role: 'assistant', studentId: 's_zhou', kpId: 'kp_extrema',
        title: '准备“极值判定”讲评卡片', priority: '中', status: 'pending', bloom: true,
        source: '作业状态 · 12.18', due: '今日 17:00',
        evidence: '周予安在极值判定题中混淆了端点与极值点。',
        proposal: '生成 2 张对比卡片，等待学科老师确认后再用于讲评。',
        createdAt: '09:12'
      },
      {
        id: 't_007', type: 'subject', role: 'subject', studentId: 's_xu', kpId: 'kp_param',
        title: '确认课堂场景记录并收束', priority: '低', status: 'done', bloom: false,
        source: '上课状态 · 09:45', due: '今日 10:00',
        evidence: '课堂目标已达成，3 名学生完成迁移练习。',
        proposal: '记录结果，保留 1 条课后观察。',
        createdAt: '09:44'
      }
    ],
    batches: [
      {
        id: 'b_math', subject: '数学', title: '周一作业 · 导数与单调性', due: '12 月 18 日',
        total: 42, confirmed: 36, manual: 5, bloom: 2,
        submissions: [
          {
            id: 'sub_lin_18', studentId: 's_lin', question: '第 18 题', kpId: 'kp_mono', status: 'draft', confidence: 0.82, bloom: true,
            answer: '先求出导数，再令导数大于零；得到 x 小于 0 或 x 大于 2，所以增区间为负无穷到 0，以及 2 到正无穷。',
            candidate: '方向正确；补上“区间端点是否包含”的说明，并指出分类讨论起点。',
            lines: ['第 18 题 · 求单调区间', '先求导数，再令导数大于零', '得到 x 小于 0 或 x 大于 2', '写出两个单调递增区间'],
            note: '演示作业照片'
          },
          {
            id: 'sub_zhou_20', studentId: 's_zhou', question: '第 20 题', kpId: 'kp_extrema', status: 'draft', confidence: 0.68, bloom: true,
            answer: '极值点可能是端点。先比较端点值，再找导数等于 0 的点。',
            candidate: '错误：端点不是极值点；应检查导数在点两侧是否变号，并区分极值与最值。',
            lines: ['第 20 题 · 判断极值点', '极值点可能是端点。', '先比较端点值，再找导数为 0 的点。'],
            note: '演示作业照片'
          },
          {
            id: 'sub_shen_22', studentId: 's_shen', question: '第 22 题', kpId: 'kp_mono', status: 'manual', confidence: 0.45, bloom: true,
            answer: '（未作答，留白）',
            candidate: '未作答：建议先降低题量，保留关键步骤；由学科老师确认后再生成助教任务。',
            lines: ['第 22 题 · 含参讨论', '（题面下方留白）', '学生批注：先做前面两问'],
            note: '低置信度 · 需人工复核'
          },
          {
            id: 'sub_chen_15', studentId: 's_chen', question: '第 15 题', kpId: 'kp_limit', status: 'draft', confidence: 0.91, bloom: false,
            answer: '导数定义中的极限表示平均变化率趋近于瞬时变化率。',
            candidate: '基础步骤正确，概念表述完整。',
            lines: ['第 15 题 · 导数定义', '平均变化率趋近于瞬时变化率。', '基础步骤正确。'],
            note: '演示作业照片'
          }
        ]
      },
      {
        id: 'b_english', subject: '英语', title: '阅读推断 · 周二练习', due: '12 月 18 日',
        total: 42, confirmed: 40, manual: 2, bloom: 1,
        submissions: [
          {
            id: 'sub_lin_eng', studentId: 's_lin', question: '阅读 B 篇 · 第 28 题', kpId: 'kp_mono', status: 'draft', confidence: 0.77, bloom: false,
            answer: '选择 B；依据是第二段转折后的观点。',
            candidate: '答案正确；依据定位准确，可补充转折词的作用。',
            lines: ['阅读 B 篇 · 第 28 题', '答案：B', '依据：第二段转折后的观点'],
            note: '演示作业照片'
          },
          {
            id: 'sub_gu_eng', studentId: 's_gu', question: '阅读 C 篇 · 第 31 题', kpId: 'kp_limit', status: 'manual', confidence: 0.52, bloom: true,
            answer: '选择 A；原文没有直接说，但我觉得作者想表达这个意思。',
            candidate: '证据不足：需区分作者明示观点与个人推断，建议课堂追问。',
            lines: ['阅读 C 篇 · 第 31 题', '答案：A', '理由：我觉得作者想表达这个意思'],
            note: '低置信度 · 需人工复核'
          }
        ]
      },
      {
        id: 'b_physics', subject: '物理', title: '电路分析 · 周一练习', due: '12 月 17 日',
        total: 38, confirmed: 35, manual: 3, bloom: 1,
        submissions: [
          {
            id: 'sub_xu_phy', studentId: 's_xu', question: '第 12 题', kpId: 'kp_param', status: 'draft', confidence: 0.93, bloom: false,
            answer: '先判断串并联，再用总电阻计算电流。',
            candidate: '思路正确，计算过程完整。',
            lines: ['第 12 题 · 电路分析', '先判断串并联', '再用总电阻计算电流'],
            note: '演示作业照片'
          },
          {
            id: 'sub_zhou_phy', studentId: 's_zhou', question: '第 14 题', kpId: 'kp_extrema', status: 'draft', confidence: 0.71, bloom: true,
            answer: '把电流表当成理想导线，所以支路短路。',
            candidate: '需要区分理想电流表与实际电流表；建议用一道对比题验证。',
            lines: ['第 14 题 · 电路故障', '电流表相当于导线', '所以支路短路'],
            note: '演示作业照片'
          }
        ]
      }
    ],
    reports: [
      {
        studentId: 's_lin', week: '第 16 周', status: 'sent', sentAt: '12 月 18 日 19:20', readAt: '',
        confirmedBy: '周文静（班主任）', includeEmotion: true,
        summary: '林晨本周在“导数定义”上已经结果，在“单调区间”上出现开花；数学课堂出现短暂的紧张线索。已安排学科支持，本周不需要额外加压。',
        sections: [
          { title: '本周学习进展', body: '数学：导数定义已经结果，单调区间正在开花。英语：阅读推断保持稳定，能定位关键句。' },
          { title: '课堂状态摘要', body: '能跟随课堂节奏；在需要自主分类讨论时停顿变长，已由学科助教准备最小支持。' },
          { title: '作业状态摘要', body: '数学第 18 题方向判断有误，已进入批改确认；其余基础题完成稳定。' },
          { title: '情绪支持摘要', body: '课堂表达中出现紧张线索（置信度中等）。建议先肯定孩子已经完成的部分，再一起说清第一步。' }
        ],
        note: '先肯定他已经能写出导数表达式，再一起把分类讨论的第一步说清楚。',
        familyAction: '今晚可以请孩子用自己的话讲一遍“为什么要分类讨论”，家长只倾听，不急着纠正。',
        evidence: ['课堂 00:08:42 教师确认片段', '作业第 18 题批改结论', '助教任务 t_001 已生成'],
        parentFeedback: '', communicationRequested: false
      },
      {
        studentId: 's_zhou', week: '第 16 周', status: 'draft', sentAt: '', readAt: '',
        confirmedBy: '周文静（班主任）', includeEmotion: true,
        summary: '周予安本周在“极值判定”上出现开花，课堂提问显示端点概念存在混淆；已由学科老师和班主任协同支持。',
        sections: [
          { title: '本周学习进展', body: '数学：导数定义已经结果，极值判定正在开花。' },
          { title: '课堂状态摘要', body: '能主动提问，对端点与极值点的区别还不确定。' },
          { title: '作业状态摘要', body: '第 20 题将端点误认为极值点，已进入讲评队列。' },
          { title: '情绪支持摘要', body: '课堂提问时语气不确定，建议先听孩子讲思路，不急于评价。' }
        ],
        note: '先听孩子讲一遍他的想法，再决定是否需要额外练习。',
        familyAction: '请孩子找出一个“函数图像的最高点”，再说说它是不是一定在端点。',
        evidence: ['课堂 00:18:30 教师确认片段', '作业第 20 题批改结论'],
        parentFeedback: '', communicationRequested: false
      },
      {
        studentId: 's_chen', week: '第 16 周', status: 'read', sentAt: '12 月 18 日 18:50', readAt: '12 月 18 日 20:10',
        confirmedBy: '周文静（班主任）', includeEmotion: true,
        summary: '陈知夏本周课堂状态平稳，基础知识掌握稳定；建议保持当前节奏。',
        sections: [
          { title: '本周学习进展', body: '数学：导数定义与单调区间已经结果。' },
          { title: '课堂状态摘要', body: '参与稳定，遇到不确定的步骤会主动确认。' },
          { title: '作业状态摘要', body: '第 15 题基础步骤正确。' },
          { title: '情绪支持摘要', body: '课堂表达平稳，暂无需要立即介入的信号。' }
        ],
        note: '本周不需要额外加题，保证睡眠和复习节奏。',
        familyAction: '保持正常作息，周末可以请孩子选一道最有把握的题讲给家人听。',
        evidence: ['课堂参与记录', '作业第 15 题批改结论'],
        parentFeedback: '', communicationRequested: false
      }
    ],
    approvals: [
      {
        id: 'ap_001', title: '跨班资源：数学助教支持', category: '资源', requester: '高二年级组',
        scope: '高二（3）班 / 高二（5）班', reason: '两张课堂场景同时出现“单调区间”开花，申请增加 2 次助教支持。',
        status: 'pending', createdAt: '12 月 19 日 09:10'
      },
      {
        id: 'ap_002', title: '受控下钻：沈星遥支持摘要', category: '下钻', requester: '王宁（心理咨询师）',
        scope: '仅本人 · 24 小时', reason: '复核近三次课堂情绪线索，判断是否需要进一步支持。',
        status: 'pending', createdAt: '12 月 19 日 09:25'
      },
      {
        id: 'ap_003', title: '教师支持：周文静负荷调整', category: '教师支持', requester: '年级主任',
        scope: '下周排班', reason: '班主任任务连续 5 天超过 85% 负荷，申请减少一次非教学会议。',
        status: 'pending', createdAt: '12 月 19 日 08:40'
      },
      {
        id: 'ap_004', title: '家长公开课：情绪支持主题', category: '家校', requester: '家校中心',
        scope: '高二年级家长', reason: '家长回执中“不知道如何开口”出现频次上升，申请开展一次 30 分钟线上说明。',
        status: 'approved', createdAt: '12 月 18 日 16:20', decidedAt: '12 月 18 日 17:05'
      }
    ],
    teachers: [
      { id: 'tch_zhou', name: '周文静', role: '班主任', classes: '高二（3）班', load: 88, status: 'attention', support: '建议减少 1 次非教学会议', note: '连续 5 天任务超过 85% 负荷' },
      { id: 'tch_li', name: '李明远', role: '学科老师', classes: '高二（3）班 /（5）班', load: 76, status: 'normal', support: '保持当前节奏', note: '课堂场景确认率 94%' },
      { id: 'tch_wang', name: '王宁', role: '心理咨询师', classes: '高二年级', load: 64, status: 'normal', support: '保持当前节奏', note: '2 条复核任务，均在授权范围内' },
      { id: 'tch_zhao', name: '赵安然', role: '助教任务负责人', classes: '学科支持队列', load: 82, status: 'busy', support: '建议补充 1 名学科助教', note: '队列中 6 条待处理' }
    ],
    agents: [
      {
        id: 'ag_subject', name: '学科助教天使', scope: '知识点讲评与变式题', status: 'active', lastActive: '09:42',
        proposal: '为林晨生成“单调区间”最小支持：先确认分类讨论起点，再用 1 道变式题验证。', accepted: false,
        role: 'assistant', type: 'assistant', studentId: 's_lin', kpId: 'kp_mono',
        title: '为林晨准备“单调区间”最小支持（天使候选）'
      },
      {
        id: 'ag_homeroom', name: '班主任天使', scope: '跨场景连续性与家校沟通', status: 'active', lastActive: '09:43',
        proposal: '周予安连续两次未提交练习，建议先由班主任用非评价性语言询问卡点。', accepted: false,
        role: 'homeroom', type: 'emotion', studentId: 's_zhou', kpId: 'kp_extrema',
        title: '跟进周予安的情绪线索（天使候选）'
      },
      {
        id: 'ag_parent', name: '家长沟通天使', scope: '教师确认后的报告草稿', status: 'waiting', lastActive: '09:41',
        proposal: '林晨家长报告草稿已生成；建议保留“家庭支持动作”并移除未确认推测。', accepted: false,
        role: 'homeroom', type: 'parent', studentId: 's_lin', kpId: 'kp_mono',
        title: '确认林晨本周家长反馈（天使候选）'
      },
      {
        id: 'ag_counsel', name: '咨询师 Copilot', scope: '授权摘要与风险复核', status: 'waiting', lastActive: '09:39',
        proposal: '沈星遥的负荷信号置信度 0.64，建议先由班主任沟通，必要时提交咨询师复核。', accepted: false,
        role: 'counselor', type: 'counsel', studentId: 's_shen', kpId: 'kp_mono',
        title: '复核沈星遥的负荷信号（Copilot 候选）'
      },
      {
        id: 'ag_meta', name: 'Metameta Copilot', scope: '课堂场景收束与证据检查', status: 'active', lastActive: '09:44',
        proposal: '当前课堂检测到 2 处开花，建议在收束前确认是否已生成最小支持任务。', accepted: false,
        role: 'subject', type: 'subject', studentId: 's_shen', kpId: 'kp_mono',
        title: '确认沈星遥的课堂支持任务（Metameta 候选）'
      }
    ],
    connector: {
      installed: true,
      corpName: '青禾实验中学（演示企业）',
      corpId: 'ww_demo_qinghe_001',
      agentId: '1000042',
      tenantId: 'school_qinghe_demo',
      version: '1.0.0-demo',
      lastSync: '2026-12-19 09:42',
      contactScope: '最小必要通讯录',
      scopes: ['成员身份', '工作台入口', '消息与待办', '外部联系人（经授权）'],
      events: [
        { time: '09:42', name: '通讯录同步', detail: '已同步 68 名成员；仅保留必要字段' },
        { time: '09:41', name: '任务卡送达', detail: '每日任务 6 条 · 送达 4 位成员' },
        { time: '09:20', name: '第三方应用授权', detail: '企业管理员完成安装与角色映射' },
        { time: '09:18', name: '学校租户绑定', detail: 'corp_id → school_qinghe_demo' }
      ]
    },
    audit: [
      { id: 'au_001', time: '09:44', actor: 'Metameta Copilot', action: '生成课堂收束建议', target: '课堂 · 导数与函数单调性', note: '等待教师确认' },
      { id: 'au_002', time: '09:42', actor: '李明远', action: '确认课堂片段', target: '林晨 · 单调区间', note: '证据来源：课堂 00:08:42' },
      { id: 'au_003', time: '09:40', actor: 'Tender 规则', action: '检测到开花', target: '周予安 · 极值判定', note: '已生成班主任候选任务' },
      { id: 'au_004', time: '09:25', actor: '王宁', action: '申请受控下钻', target: '沈星遥 · 支持摘要', note: '待校级审批' },
      { id: 'au_005', time: '09:20', actor: '企业管理员', action: '安装企业微信第三方应用', target: '青禾实验中学（演示企业）', note: '已授权最小必要范围' }
    ],
    parentReceipts: []
  };

  SEED.schemes = SCHEMES;

  function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function createSeedData() {
    return deepClone(SEED);
  }

  function getStudent(data, id) {
    return (data.students || []).find(function (student) { return student.id === id; }) || null;
  }

  function getKp(id) {
    return KNOWLEDGE_POINTS.find(function (kp) { return kp.id === id; }) || null;
  }

  function getRole(id) {
    return ROLES[id] || ROLES.homeroom;
  }

  function stageMeta(stage) {
    return STAGE_META[stage] || STAGE_META.unlit;
  }

  function nowTime() {
    try {
      return new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false });
    } catch (error) {
      return '09:45';
    }
  }

  function formatElapsed(seconds) {
    var safe = Math.max(0, Number(seconds) || 0);
    var mins = Math.floor(safe / 60);
    var secs = safe % 60;
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  }

  function uid(prefix) {
    return prefix + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  window.TenderDemo = Object.assign(window.TenderDemo || {}, {
    ROLES: ROLES,
    ROLE_ORDER: ROLE_ORDER,
    KNOWLEDGE_POINTS: KNOWLEDGE_POINTS,
    STAGE_META: STAGE_META,
    TASK_TYPES: TASK_TYPES,
    TASK_STATUS: TASK_STATUS,
    REPORT_STATUS: REPORT_STATUS,
    SCHEMES: SCHEMES,
    createSeedData: createSeedData,
    getStudent: getStudent,
    getKp: getKp,
    getRole: getRole,
    stageMeta: stageMeta,
    nowTime: nowTime,
    formatElapsed: formatElapsed,
    uid: uid
  });
})();