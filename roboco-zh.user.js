// ==UserScript==
// @name         RoboCo 中文汉化
// @namespace    roboco-zh
// @version      2.0
// @description  RoboCo 面板中文汉化，不改页面结构，不会崩溃
// @match        http://localhost:3000/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==
(function () {
  'use strict';
  const dict = {
    'Overview':'总览','Task Assistant':'任务助手','Tasks':'任务','Git':'代码仓库',
    'Workstation':'工作台','Social':'社交','Knowledge Base':'知识库','Agents':'员工',
    'Auditor':'审计','Metrics':'指标','Business':'业务','AI Providers':'AI 模型',
    'Settings':'设置','Collapse sidebar':'收起侧栏','Search tasks, agents...':'搜索任务、员工…',
    'Operator maintenance pause':'暂停派工','Refresh only the current page':'刷新本页',
    'Toggle theme':'切换主题','View notifications':'通知',
    'Chat with an agent that reads your code and drafts the task':'和员工聊聊，它会读你的代码并起草任务',
    'Start an intake chat':'开始下任务','Pick what you\'re working on. An agent reads that code, then interviews you and drafts the task.':'选一个项目，员工读完代码后会问你细节并起草任务。',
    'Scope':'范围','Single cell':'单个小组','Board-led':'董事会主导','MegaTask':'大任务',
    'What do you want to build?':'你想做什么？','Select a project…':'选择项目…',
    'Only this project\'s repo is cloned and read by the agent':'员工只会克隆并阅读这个项目的仓库',
    'Start chatting':'开始对话','End chat':'结束对话','Send message':'发送',
    'Describe the task you want to create… (Enter to send, Shift+Enter for newline)':'描述你想创建的任务…（回车发送，Shift+回车换行）',
    'Preparing the agent — cloning your repo and reading the code…':'正在准备员工——克隆仓库并阅读代码…',
    'Spinning up the agent…':'正在启动员工…','Copy':'复制',
    'Manage and track all tasks across teams':'管理并跟踪所有团队的任务',
    'New Task':'新建任务','List':'列表','Kanban':'看板','Search tasks...':'搜索任务…',
    'All Statuses':'全部状态','All Teams':'全部团队','All Types':'全部类型','All Projects':'全部项目',
    'Stalled':'停滞','Title':'标题','Status':'状态','Team':'团队','Priority':'优先级',
    'Assigned To':'负责人','Created':'创建时间','No tasks found':'没有任务',
    'RoboCo Command Center':'RoboCo 指挥中心','Complete visibility into all operations':'全面掌握公司运作',
    'Quick Actions':'快捷入口','No active alerts':'无警报','Key Metrics':'关键指标',
    'Velocity (7d)':'速度（7天）','Completion Rate':'完成率','Documentation Coverage':'文档覆盖率',
    'Active Blockers':'当前阻塞','Auditor Alerts':'审计警报','Token Usage & Cost':'用量与花费',
    'Live':'实时','Tokens (input)':'输入 token','Tokens (output)':'输出 token','Total cost':'总花费',
    'Trend vs prior period':'与上期对比','Period':'周期','Performance':'表现',
    'Tasks completed (30d)':'已完成任务（30天）','First-pass yield':'一次通过率',
    'Throughput / hr':'每小时产出','Active effort':'进行中工作量','Cost':'花费',
    'Spend Trend (7d)':'花费趋势（7天）','Customize Quick Actions':'自定义快捷入口',
    'View All Flags':'查看全部标记','Scorecards':'记分卡','Open settings':'打开设置',
    'Repository':'仓库','Journals':'工作日志','Secretary':'秘书',
    'Self-Hosted LLM':'自托管模型','Base URL':'服务地址','Auth token':'认证令牌','(optional)':'（可选）',
    'Save':'保存','Test Connection':'测试连接','Connected':'已连接','Refresh Models':'刷新模型',
    'Routing mode':'路由模式','Anthropic':'Anthropic','Self-Hosted':'自托管','Mix':'混合','Cost-Tiered':'按成本分级',
    'active':'已启用','auto-discovered':'自动发现','A token is stored. Type a new value to update it.':'已保存令牌，输入新值可更新。',
    'Projects':'项目','New':'新建','Name':'名称','Slug':'标识','Git URL':'Git 地址','Forge':'平台',
    'Assigned cell':'负责小组','Default branch':'默认分支','Backend':'后端','Frontend':'前端',
    'Active':'启用中','Token Set':'已设令牌','Cancel':'取消','Create':'创建','Delete':'删除',
    'Approve':'批准','Approve & Start':'批准并开始','Keep chatting':'继续聊','Board review & Start':'董事会审核并开始',
    'Company goals, your chief-of-staff Secretary, and Board pitches — all in one place.':'公司目标、秘书和董事会提案，一处搞定。',
    'Goals':'目标','Scorecard':'记分卡','Pitches':'提案','Programs':'计划','Market Briefs':'市场简报','Quality Reports':'质量报告',
    'Company Charter':'公司章程','North star':'北极星目标','Brand voice':'品牌语气','Company / product name':'公司/产品名',
    'Constraints (one per line)':'约束（每行一条）','Objectives':'目标清单','+ Add objective':'+ 添加目标',
    'Operating policy':'运营政策','Save charter':'保存章程',
    'Pick how roboco agents authenticate and which model each one runs on.':'选择员工的登录方式和各自使用的模型。',
    'AI Routing':'AI 路由','not set':'未设置','Stored Fernet-encrypted server-side; never returned by the API.':'加密存储在服务端，接口不会返回。',
    'Customize Quick Actions':'自定义快捷入口','Open settings':'打开设置','Collapse sidebar':'收起侧栏',
    'Products':'产品','New Product':'新建产品','Card view':'卡片视图','Table view':'表格视图','Toggle sort direction':'切换排序',
    'Map each cell to the project it works on for a product':'把每个小组对应到它负责的产品项目',
    'No products found':'没有产品','Create a product to map cells to projects':'创建一个产品，把小组对应到项目',
    'Fleet':'员工总览','Conversations':'对话','Monitor and control your AI workforce':'监控和管理你的 AI 员工',
    'LEADERSHIP':'领导层','BACKEND CELL':'后端组','FRONTEND CELL':'前端组','UX/UI CELL':'设计组',
    'Product Owner':'产品负责人','Head of Marketing':'市场主管','Main PM':'主项目经理',
    'Backend Developer 1':'后端开发1','Backend Developer 2':'后端开发2','Backend QA':'后端测试','Backend PM':'后端项目经理','Backend Documenter':'后端文档','Backend PR Reviewer':'后端代码审查',
    'Frontend Developer 1':'前端开发1','Frontend Developer 2':'前端开发2','Frontend QA':'前端测试','Frontend PM':'前端项目经理','Frontend Documenter':'前端文档','Frontend PR Reviewer':'前端代码审查',
    'Total Agents':'员工总数','Waiting':'等待中','Running':'运行中','stopped':'已停止','DM this agent':'私聊该员工','Agent actions':'员工操作',
    'Company goals, your chief-of-staff Secretary, and Board pitches — all in one place.':'公司目标、秘书和董事会提案，一处搞定。',
    'Goals':'目标','Scorecard':'记分卡','Pitches':'提案','Programs':'计划','Market Briefs':'市场简报','Quality Reports':'质量报告',
    'Company Charter':'公司章程','North star':'北极星目标','Brand voice':'品牌语气','Company / product name':'公司/产品名',
    'Constraints (one per line)':'约束（每行一条）','Objectives':'目标清单','+ Add objective':'+ 添加目标','Operating policy':'运营政策','Save charter':'保存章程',
    'Pick how roboco agents authenticate and which model each one runs on.':'选择员工的登录方式和各自使用的模型。',
    'AI Routing':'AI 路由','not set':'未设置','Show token':'显示令牌',
    'Stored Fernet-encrypted server-side; never returned by the API.':'加密存储在服务端，接口不会返回。',
    'Used for grok-build-0.1 at api.x.ai/v1. Stored Fernet-encrypted server-side; never returned by the API.':'用于 api.x.ai 的 grok 模型，加密存储，接口不返回。',
    'One key unlocks hundreds of models on OpenRouter (GLM, DeepSeek, Qwen, Claude, GPT and more). Stored Fernet-encrypted server-side; never returned by the API.':'一个 key 可用 OpenRouter 上数百个模型，加密存储，接口不返回。',
    'Unlocks the GLM 5.3 family via Z.ai\'s Anthropic-compatible endpoint, billed by your Z.ai subscription or API credits. Stored Fernet-encrypted server-side; never returned by the API.':'解锁 GLM 5.3 系列，按 Z.ai 订阅或额度计费，加密存储。',
    'One key unlocks Nebius AI Studio\'s hosted open models (DeepSeek, Qwen, Llama and more). Stored Fernet-encrypted server-side; never returned by the API.':'一个 key 可用 Nebius 的开源模型，加密存储，接口不返回。',
    'Customize Quick Actions':'自定义快捷入口','Open settings':'打开设置',
    'Orchestrator API reachable, re-checked every 30s':'服务正常，每30秒检查一次',
    'X and video drafts awaiting your approval, plus everything already posted or rejected.':'等待你批准的 X 和视频草稿，以及已发布或已拒绝的全部内容。',
    'X Post Queue':'X 发帖队列','Video Post Queue':'视频发帖队列','Request a video':'请求制作视频','History':'历史记录','Show history':'显示历史',
    'Drafted release announcements, feature spotlights, and mention replies (if enabled) land here for you to edit, approve, or reject. Nothing posts on its own.':'发布公告、功能亮点和回复草稿会出现在这里，供你编辑、批准或拒绝。不会自动发布。',
    'Rendered clips from a release, a feature spotlight, or a request below land here for you to preview, edit captions, approve, or reject. Nothing posts on its own.':'渲染好的视频会出现在这里，供你预览、改字幕、批准或拒绝。不会自动发布。',
    'Every posted or rejected draft across X and video — newest first.':'所有已发布或已拒绝的草稿，最新在前。',
    'No drafts yet.':'暂无草稿。',
    'Git Operations':'Git 操作','Manage repositories, branches, and commits':'管理仓库、分支和提交','Work Sessions':'工作会话',
    'Select a project...':'选择项目…','Select a Project':'选择项目','Choose a project from the dropdown to view git status and perform operations':'从下拉框选项目，查看 Git 状态并操作',
    'Search and query indexed knowledge':'搜索已索引的知识','Filter by type':'按类型筛选','Index Stats':'索引统计','docs':'篇文档',
    'Search':'搜索','Ask AI':'问 AI','Mentor':'导师','Browse':'浏览','Admin':'管理','Documentation':'文档','Errors':'错误','Standards':'规范','Decisions':'决策','Reviews':'审查','Learnings':'经验','Playbooks':'手册','Vault Notes':'笔记','Docs':'文档',
    'Search knowledge base...':'搜索知识库…','Enter at least 3 characters to search across indexed code, documentation, conversations, and journals.':'至少输入3个字，搜索代码、文档、对话和日志。',
    'Quality oversight, flagging, and reporting':'质量监督、标记和报告','Open Findings':'待处理问题','No open review findings':'没有待处理问题',
    'QA Pass Rate':'测试通过率','Avg Completion Time':'平均完成时间','Documentation Rate':'文档率','Longest Block':'最长阻塞',
    'Flagged Items':'被标记项','Reports':'报告','No reports yet':'暂无报告','Unresolved':'未解决','Flag':'标记','Generate Report':'生成报告','New Report':'新建报告',
    'Dashboard':'仪表盘','Quality':'质量','Completed (24h)':'24小时完成','finished':'已完成','Rolling 7 days':'近7天','All time':'全部时间','Of all tasks':'占全部任务',
    'No tasks':'没有任务','Available':'可用','Needs input':'需要输入','Failed agents':'失败员工','Health':'健康','Board':'董事会','Cell':'小组',
    'Blocked':'被阻塞','Done':'完成','Pending':'待处理','In Progress':'进行中','Awaiting QA':'等待测试','Completed':'已完成','Distribution':'分布','Idle':'空闲','Errors':'错误',
    'Back to top':'回到顶部','off':'关','on':'开',
    'Feature flags, credentials, and panel preferences':'功能开关、凭据和面板偏好',
    'Cognition lane':'认知通道',
    'Tier B (second wave)':'第二波功能',
    'Hints when an outbound message does not answer what was asked.':'发出消息没回答问题时给出提示。',
    'Drops stale task-detail entries at spawn (drop-only).':'启动时丢弃过期的任务详情。',
    'Graceful wrap-up choice near the budget cap.':'接近预算上限时优雅收尾。',
    'A "what changed while you were away" brief for respawned/resumed agents.':'为重启的员工提供“你不在时发生了什么”简报。',
    'Orders the QA queue and sets review depth.':'安排测试队列并设定审查深度。',
    'Early warning when a base branch moved (add-only notifications).':'基础分支变动时提前警告。',
    'Prunes inapplicable institutional-memory lessons (prune-only).':'清理不适用的经验教训。',
    'Handoff note instead of blind auto-substitute on silent exit.':'静默退出时留下交接说明。',
    'PM plan adequacy score for the decomposition gate.':'项目经理计划充分性评分。',
    'Infers the domain for pro':'推断领域：',
    'Extends TTL for sessions that look':'延长疑似活跃会话的存活时间。',
    'Accepts short but substantive decision notes.':'接受简短但实质的决策说明。',
    'Suggests which diff hunks address which QA findings (advisory).':'建议哪些代码改动对应哪些测试问题。',
    'Skips no-op board-program cycles entirely.':'完全跳过无操作的董事会周期。',
    'Spawn/amend/hold/kill choice for wedged-task respawns.':'卡住任务重启时的选择。',
    'Confidence the remaining work is zero before the submit-now prompt branch.':'提交前确认剩余工作为零的置信度。',
    'Classifies why an agent parked or stranded.':'分类员工停滞的原因。',
    'Advisory closure-safety score in the PM closure prompt.':'项目经理关闭任务的安全评分。',
    'AC-coverage scaffold for assembled-branch PR review.':'合并分支审查的验收覆盖脚手架。',
    'Decide which model backs each agent.':'决定每个员工使用哪个模型。',
    'Collapse sidebar':'收起侧栏',
    'Operator maintenance pause':'暂停维护',
    'Refresh only the current page':'刷新本页',
    'View notifications':'查看通知',
    'CEO':'老板','Jump to bottom':'跳到底部'
  };
  const words = {"the": "的", "a": "一个", "an": "一个", "and": "和", "or": "或", "of": "的", "to": "到", "in": "在", "on": "上", "for": "为", "with": "与", "without": "没有", "by": "由", "from": "从", "at": "在", "as": "作为", "is": "是", "are": "是", "was": "是", "were": "是", "be": "是", "been": "已", "being": "正在", "this": "这", "that": "那", "these": "这些", "those": "那些", "it": "它", "its": "它的", "you": "你", "your": "你的", "we": "我们", "our": "我们的", "they": "他们", "their": "他们的", "he": "他", "she": "她", "not": "不", "no": "无", "yes": "是", "only": "仅", "all": "全部", "each": "每个", "every": "每个", "any": "任何", "more": "更多", "most": "最多", "less": "更少", "other": "其他", "same": "相同", "new": "新", "old": "旧", "first": "第一", "last": "最后", "next": "下一个", "when": "当", "where": "哪里", "what": "什么", "which": "哪个", "who": "谁", "how": "如何", "why": "为什么", "if": "如果", "then": "然后", "than": "比", "so": "所以", "but": "但", "also": "也", "already": "已经", "still": "仍", "yet": "尚未", "can": "可以", "will": "将", "would": "会", "should": "应该", "may": "可能", "must": "必须", "need": "需要", "needs": "需要", "want": "想要", "use": "使用", "using": "使用", "used": "已用", "uses": "使用", "get": "获取", "set": "设置", "make": "制作", "take": "取", "give": "给", "show": "显示", "hide": "隐藏", "open": "打开", "close": "关闭", "closed": "已关闭", "start": "开始", "started": "开始", "stop": "停止", "end": "结束", "create": "创建", "created": "创建时间", "add": "添加", "added": "已添加", "remove": "移除", "removed": "已移除", "delete": "删除", "deleted": "已删除", "edit": "编辑", "update": "更新", "updated": "已更新", "save": "保存", "saved": "已保存", "change": "更改", "changed": "变化", "changes": "更改", "view": "查看", "list": "列表", "search": "搜索", "filter": "筛选", "sort": "排序", "select": "选择", "selected": "已选", "choose": "选择", "pick": "选择", "check": "检查", "checked": "已检查", "test": "测试", "testing": "测试", "run": "运行", "running": "运行中", "runs": "运行", "work": "工作", "working": "工作中", "works": "工作", "send": "发送", "sent": "已发送", "receive": "接收", "read": "读", "write": "写", "writes": "写", "reply": "回复", "message": "消息", "messages": "消息", "chat": "聊天", "conversation": "对话", "conversations": "对话", "task": "任务", "tasks": "任务", "agent": "员工", "agents": "员工", "team": "团队", "teams": "团队", "project": "项目", "projects": "项目", "product": "产品", "products": "产品", "model": "模型", "models": "模型", "provider": "提供商", "providers": "提供商", "routing": "路由", "route": "路线", "mode": "模式", "modes": "模式", "settings": "设置", "setting": "设置", "config": "配置", "configuration": "配置", "preference": "偏好", "preferences": "偏好", "option": "选项", "options": "选项", "feature": "功能", "features": "功能", "flag": "标记", "flags": "开关", "credential": "凭据", "credentials": "凭据", "panel": "面板", "quality": "质量", "report": "报告", "reports": "报告", "review": "审查", "reviews": "审查", "finding": "问题", "findings": "问题", "flagged": "已标记", "status": "状态", "state": "状态", "health": "健康", "error": "错误", "errors": "错误", "warning": "警告", "alert": "警报", "alerts": "警报", "notification": "通知", "notifications": "通知", "active": "当前", "inactive": "未启用", "enabled": "已启用", "disabled": "已禁用", "available": "可用", "unavailable": "不可用", "pending": "待处理", "waiting": "等待", "idle": "空闲", "busy": "忙碌", "completed": "已完成", "complete": "全面", "completion": "完成率", "finished": "已完成", "done": "完成", "failed": "失败", "failure": "失败", "success": "成功", "successful": "成功", "blocked": "被阻塞", "blocker": "阻塞", "blockers": "阻塞", "stalled": "停滞", "stuck": "卡住", "progress": "进度", "time": "时间", "date": "日期", "day": "天", "days": "天", "week": "周", "month": "月", "monthly": "每月", "hour": "小时", "hours": "小时", "minute": "分钟", "second": "第二", "seconds": "秒", "total": "总计", "count": "数量", "number": "数量", "rate": "率", "amount": "金额", "cost": "成本", "price": "价格", "budget": "预算", "token": "令牌", "tokens": "令牌", "usage": "用量", "input": "输入", "output": "输出", "name": "名称", "title": "标题", "description": "说明", "detail": "详情", "details": "详情", "info": "信息", "information": "信息", "user": "用户", "users": "用户", "account": "账户", "login": "登录", "logout": "退出", "password": "密码", "key": "密钥", "keys": "密钥", "auth": "认证", "authentication": "认证", "server": "服务器", "client": "客户端", "local": "本地", "remote": "远程", "host": "主机", "url": "地址", "address": "处理", "endpoint": "接口", "api": "接口", "code": "代码", "file": "文件", "files": "文件", "folder": "文件夹", "directory": "目录", "branch": "分支", "branches": "分支", "commit": "提交", "commits": "提交", "repository": "仓库", "repositories": "仓库", "repo": "仓库", "git": "代码仓库", "pull": "拉取", "push": "推送", "merge": "合并", "merged": "已合并", "clone": "克隆", "cloned": "已克隆", "document": "文档", "documents": "文档", "documentation": "文档", "page": "页面", "pages": "页面", "card": "卡片", "table": "表格", "knowledge": "知识", "base": "基础", "index": "索引", "indexed": "已索引", "query": "查询", "browse": "浏览", "admin": "管理", "mentor": "导师", "goal": "目标", "goals": "目标", "objective": "目标", "objectives": "目标", "charter": "章程", "policy": "政策", "constraint": "约束", "constraints": "约束", "board": "董事会", "secretary": "秘书", "marketing": "市场", "owner": "负责人", "developer": "开发", "qa": "测试", "documenter": "文档", "reviewer": "审查", "backend": "后端", "frontend": "前端", "cell": "小组", "cells": "小组", "leadership": "领导层", "fleet": "员工总览", "workforce": "员工", "monitor": "监控", "control": "控制", "approve": "批准", "approved": "已批准", "approval": "批准", "reject": "拒绝", "rejected": "已拒绝", "draft": "起草", "drafts": "起草", "publish": "发布", "posted": "已发布", "post": "发布", "queue": "队列", "video": "视频", "videos": "视频", "clip": "片段", "clips": "片段", "caption": "字幕", "captions": "字幕", "preview": "预览", "render": "渲染", "rendered": "已渲染", "history": "历史记录", "record": "记录", "records": "记录", "log": "日志", "logs": "日志", "journal": "工作日志", "journals": "工作日志", "note": "说明", "notes": "说明", "decision": "决策", "decisions": "决策", "standard": "规范", "standards": "规范", "learning": "经验", "learnings": "经验", "playbook": "手册", "playbooks": "手册", "vault": "保险库", "session": "会话", "sessions": "会话", "spawn": "启动", "spawned": "已启动", "respawn": "重启", "resume": "恢复", "resumed": "恢复", "pause": "暂停", "paused": "已暂停", "cap": "上限", "limit": "上限", "limits": "上限", "threshold": "阈值", "score": "评分", "scores": "评分", "scorecard": "记分卡", "scorecards": "记分卡", "plan": "计划", "plans": "计划", "planning": "规划", "program": "计划", "programs": "计划", "pitch": "提案", "pitches": "提案", "brief": "简报", "briefs": "简报", "market": "市场", "overview": "总览", "dashboard": "仪表盘", "metric": "指标", "metrics": "指标", "performance": "表现", "trend": "趋势", "period": "周期", "velocity": "速度", "coverage": "覆盖", "yield": "通过率", "throughput": "产出", "effort": "工作量", "distribution": "分布", "workstation": "工作台", "social": "社交", "auditor": "审计", "audit": "审计", "business": "业务", "self": "自", "hosted": "托管", "cloud": "云", "subscription": "订阅", "subscriptions": "订阅", "billed": "计费", "credits": "额度", "unlock": "解锁", "unlocks": "解锁", "hundreds": "数百", "family": "系列", "via": "通过", "compatible": "兼容", "stored": "已存储", "encrypted": "加密", "side": "端", "never": "从不", "returned": "返回", "decide": "决定", "decides": "决定", "backs": "支撑", "authenticate": "认证", "mounted": "挂载", "own": "自己的", "needed": "需要", "delivery": "交付", "roles": "角色", "role": "角色", "intake": "接单", "connect": "连接", "connects": "连接", "connection": "连接", "connected": "已连接", "refresh": "刷新", "reload": "重新加载", "loading": "加载中", "load": "加载", "loaded": "已加载", "prepare": "准备", "preparing": "准备中", "ready": "就绪", "describe": "描述", "build": "构建", "building": "构建", "interview": "询问", "reads": "阅读", "reading": "阅读", "scope": "范围", "single": "单个", "led": "主导", "mega": "大", "large": "大", "small": "小", "simple": "简单", "complex": "复杂", "manage": "管理", "track": "跟踪", "across": "跨越", "priority": "优先级", "assigned": "负责人", "visibility": "可见性", "operations": "运作", "operation": "运作", "quick": "快捷", "actions": "操作", "action": "操作", "customize": "自定义", "collapse": "收起", "sidebar": "侧栏", "toggle": "切换", "theme": "主题", "cognition": "认知", "lane": "通道", "tier": "层级", "wave": "波", "hints": "提示", "hint": "提示", "outbound": "发出", "answer": "回答", "asked": "已问", "drops": "丢弃", "stale": "过期", "entries": "条目", "entry": "条目", "graceful": "优雅", "wrap": "收尾", "choice": "选择", "near": "接近", "away": "离开", "respawned": "重启", "orders": "安排", "order": "顺序", "sets": "设定", "depth": "深度", "early": "提前", "moved": "变动", "prunes": "清理", "prune": "清理", "inapplicable": "不适用", "institutional": "机构", "memory": "记忆", "lessons": "教训", "lesson": "教训", "handoff": "交接", "instead": "代替", "blind": "盲目", "auto": "自动", "substitute": "替代", "silent": "静默", "exit": "退出", "adequacy": "充分性", "decomposition": "拆分", "gate": "门槛", "infers": "推断", "infer": "推断", "domain": "领域", "proactive": "主动", "extends": "延长", "extend": "延长", "look": "看起来", "accepts": "接受", "accept": "接受", "short": "简短", "substantive": "实质", "suggests": "建议", "suggest": "建议", "diff": "差异", "hunks": "代码块", "advisory": "建议性", "skips": "跳过", "skip": "跳过", "cycles": "周期", "cycle": "周期", "entirely": "完全", "wedged": "卡住", "respawns": "重启", "confidence": "置信度", "remaining": "剩余", "zero": "零", "before": "之前", "submit": "提交", "now": "现在", "prompt": "提示", "classifies": "分类", "classify": "分类", "parked": "停滞", "stranded": "搁浅", "closure": "关闭", "safety": "安全", "scaffold": "脚手架", "assembled": "合并", "completeness": "完整性", "context": "上下文", "pruning": "修剪", "legitimacy": "合理性", "activity": "活动", "staleness": "过期", "inference": "推断", "reaping": "回收", "ttl": "存活时间", "sufficiency": "充分性", "mapping": "映射", "evidence": "证据", "verdict": "裁决", "cause": "原因", "stranding": "搁浅", "pre": "预", "proximity": "接近", "delta": "变化", "catch": "追赶", "up": "上", "cancel": "取消", "confirm": "确认", "back": "返回", "top": "顶部", "bottom": "底部", "jump": "跳到", "expand": "展开", "none": "无", "another": "另一个", "different": "不同", "required": "必填", "optional": "可选", "default": "默认", "custom": "自定义", "automatic": "自动", "manual": "手动", "discovered": "已发现", "enter": "输入", "type": "输入", "placeholder": "占位符", "leave": "留", "blank": "空白", "keep": "保留", "value": "值", "values": "值", "current": "当前", "previous": "上一个", "prior": "上一个", "disconnect": "断开", "switch": "切换", "pins": "固定", "overrides": "覆盖", "kept": "保留", "replaced": "替换", "assignments": "分配", "assignment": "分配", "global": "全局", "complexity": "复杂度", "tiered": "分级", "mix": "混合", "per": "每个", "below": "下方", "above": "上方", "wait": "等待", "please": "请", "try": "重试", "again": "再次", "later": "稍后", "today": "今天", "yesterday": "昨天", "tomorrow": "明天", "found": "找到", "results": "结果", "result": "结果", "empty": "空", "nothing": "暂无", "begin": "开始", "continue": "继续", "finish": "完成", "request": "请求", "requested": "已请求", "response": "回复", "responses": "回复", "question": "问题", "questions": "问题", "ask": "问", "help": "帮助", "support": "支持", "contact": "联系", "about": "关于", "version": "版本", "upgrade": "升级", "install": "安装", "installed": "已安装"};
  function trWords(text){
    return text.replace(/[A-Za-z][A-Za-z'-]*/g, function(w){
      const lw=w.toLowerCase();
      if(words[lw]) return words[lw];
      if(lw.endsWith('ies') && words[lw.slice(0,-3)+'y']) return words[lw.slice(0,-3)+'y'];
      if(lw.endsWith('ing') && words[lw.slice(0,-3)]) return words[lw.slice(0,-3)];
      if(lw.endsWith('ed') && words[lw.slice(0,-2)]) return words[lw.slice(0,-2)];
      if(lw.endsWith('s') && words[lw.slice(0,-1)]) return words[lw.slice(0,-1)];
      return w;
    });
  }
  const skip = new Set(['SCRIPT','STYLE','TEXTAREA','INPUT','CODE','PRE']);
  function tr(node) {
    if (node.nodeType === 3) {
      const t = node.nodeValue.trim();
      if (dict[t]) { node.nodeValue = node.nodeValue.replace(t, dict[t]); return; }
      for (const k in dict) if (k.length>3 && node.nodeValue.includes(k)) node.nodeValue = node.nodeValue.split(k).join(dict[k]);
      if (/[A-Za-z]{2,}/.test(node.nodeValue)) node.nodeValue = trWords(node.nodeValue);
      return;
    }
    if (node.nodeType !== 1 || skip.has(node.tagName)) return;
    if (node.placeholder) node.placeholder = dict[node.placeholder.trim()] || trWords(node.placeholder);
    if (node.title) node.title = dict[node.title.trim()] || trWords(node.title);
    const al=node.getAttribute && node.getAttribute('aria-label'); if(al) node.setAttribute('aria-label', dict[al.trim()] || trWords(al));
    for (const c of node.childNodes) tr(c);
  }
  let busy = false;
  function run() { if (!busy) { busy = true; tr(document.body); busy = false; } }
  run();
  new MutationObserver(() => requestAnimationFrame(run)).observe(document.body, {childList:true, subtree:true});
})();
