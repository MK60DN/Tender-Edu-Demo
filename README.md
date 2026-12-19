# Tender Education · 企业微信第三方应用 DEMO

> **最新更新 / Latest update · 2026-12-19**
>
> 公开企业微信第三方应用可交互 DEMO 已上线：`https://tender.org.cn/`。从首页可进入教师工作台、Tender 深度 H5、校级 Metameta 控制台和家长微信端；本仓库只包含静态演示文件与虚构演练数据，不包含 Tender 私有后端、学校真实数据、企业微信 Secret 或家长真实信息。

## 入口

- 总入口：`https://tender.org.cn/`
- 企业微信教师工作台：`https://tender.org.cn/?surface=staff`
- Tender 深度 H5：`https://tender.org.cn/?surface=deep&ticket=demo`
- 校级 Metameta 控制台：`https://tender.org.cn/?surface=school`
- 家长微信端：`https://tender.org.cn/?surface=parent`

## 演示内容

- 教师、班主任、学科老师、心理咨询师和助教任务负责人共用一个企业微信第三方应用入口；
- 四个固定工作台页面：每日任务、上课状态、作业状态、家长反馈；
- 深度 H5 五区：课堂时间线、批改工作台、知识森林、心理分析、天使协作；
- 校级控制台五页：总览、待审批、教师支持、风险与审计、资源与授权；
- 家长微信端三页：汇总报告、知识森林、心理分析；
- 任务确认/转交、开花检测、模拟转写、模拟拍照上传、批改确认/修改/退回、家长报告发送、家长回执与反馈、校级审批、受控下钻、教师支持与审计导出。

## 边界

当前为 E0 本地交互 DEMO。企业微信第三方应用的安装、OAuth、通讯录同步、消息发送、事件回调、真实 ASR/OCR、手环和家长微信通道尚未接入。所有学校、教师、学生、转写、作业与回执均为虚构演练数据，不构成教学效果或临床诊断证据。

## 部署

GitHub Pages 从 `main` 分支根目录发布；`CNAME` 为 `tender.org.cn`。页面无需构建步骤。
