export type Lang = "en" | "zh";

const KEY = "lang";
let lang: Lang = "en";
if (typeof window !== "undefined") {
  try {
    const v = localStorage.getItem(KEY);
    lang = v === "zh" || v === "en" ? v : (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en";
  } catch {}
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
}


/** The English source text is the key: an unknown string falls back to English. */
export const zh: Record<string, string> = {
  // ---- rail, menus, sidebar
  Main: "主导航",
  "Account menu": "账户菜单",
  "Help menu": "帮助菜单",
  Home: "首页",
  Projects: "项目",
  Inbox: "收件箱",
  Workbench: "工作台",
  Reviews: "评审",
  "Preferences...": "偏好设置…",
  "Workspace settings": "工作区设置",
  "Invite and manage members": "邀请和管理成员",
  "Switch workspace": "切换工作区",
  "+ New workspace": "新建工作区",
  "Log out": "退出登录",
  "Connect AI agents": "连接 AI 代理",
  "Keyboard shortcuts": "键盘快捷键",
  "Use small sidebar": "使用窄侧栏",
  "Use large sidebar": "使用宽侧栏",
  "Light theme": "浅色主题",
  "Dark theme": "深色主题",
  "Match system": "跟随系统",
  Theme: "主题",
  Language: "语言",
  Sidebar: "侧栏",
  "Sidebar options": "侧栏选项",
  "My issues": "我的任务",
  Chat: "对话",
  Code: "代码",
  Drafts: "草稿",
  Members: "成员",
  Trash: "回收站",
  "New issue": "新建任务",
  "New issue (C)": "新建任务 (C)",
  "New project from a folder...": "从文件夹新建项目…",
  "Customize sidebar...": "自定义侧栏…",
  "New project": "新建项目",
  "‹ Back": "‹ 返回",
  "‹ Workspace": "‹ 工作区",
  Workspace: "工作区",
  Personal: "个人",
  "Customize sidebar": "自定义侧栏",
  "Default badge style": "默认徽标样式",
  Count: "数字",
  Dot: "圆点",
  "Always show": "总是显示",
  "Show when badged": "有徽标时显示",
  "Don't show": "不显示",
  "Visibility of {label}": "{label} 的可见性",
  "Move {label} (arrow keys)": "移动 {label}（方向键）",
  "Show {label} list": "显示 {label} 列表",
  // ---- settings sidebar
  General: "通用",
  "AI agents": "AI 代理",
  Data: "数据",
  Preferences: "偏好设置",
  // ---- project pages
  Overview: "概览",
  Ask: "提问",
  Assets: "素材",
  "Stack & features": "技术栈与功能",
  "All issues": "全部任务",
  Work: "工作",
  "Pull requests": "Pull requests",
  Planning: "规划",
  Roadmap: "路线图",
  Insights: "洞察",
  "To do": "待办",
  Features: "功能",
  Errors: "错误",
  Backlog: "待办池",
  Releases: "发布",
  "Tech debt": "技术债",
  Security: "安全",
  Done: "已完成",
  Cancelled: "已取消",
  Manage: "管理",
  Agents: "代理",
  Automations: "自动化",
  Documents: "文档",
  Files: "文件",
  Settings: "设置",
  Grow: "增长",
  Marketing: "营销",
  Launch: "发布推广",
  "Launch list": "发布清单",
  Changelog: "更新日志",
  Videos: "视频",
  Ideas: "创意",
  Pipeline: "流程",
  Shorts: "短视频",
  Schedule: "排期",
  Analytics: "分析",
  Tasks: "任务",
  Media: "媒体",
  Activity: "动态",
  // ---- status / priority / type vocabulary (api.ts)
  Todo: "待办",
  "In Progress": "进行中",
  "In Review": "评审中",
  Canceled: "已取消",
  Duplicate: "重复",
  Planned: "已规划",
  Completed: "已完成",
  "On track": "正常",
  "At risk": "有风险",
  "Off track": "已偏离",
  "No priority": "无优先级",
  Urgent: "紧急",
  High: "高",
  Medium: "中",
  Low: "低",
  Critical: "严重",
  Someday: "将来",
  Task: "任务",
  Bug: "缺陷",
  Feature: "功能",
  Incident: "故障",
  "Team request": "团队需求",
  "SaaS / software": "SaaS / 软件",
  YouTube: "YouTube",
  "Everything in this workspace · {n} member": "此工作区的全部内容 · {n} 位成员",
  "Everything in this workspace · {n} members": "此工作区的全部内容 · {n} 位成员",
  "Open issues": "未完成任务",
  "Open bugs": "未修缺陷",
  Overdue: "已逾期",
  // ---- empty states
  "A project keeps your tasks, documents and marketing together.": "项目把任务、文档和营销内容放在一起。",
  "Messages from your AI arrive here.": "来自 AI 的消息会出现在这里。",
  "Create one, or ask the AI to plan the work.": "新建一个任务，或者让 AI 来规划工作。",
  "Write notes, specs and plans here.": "在这里写笔记、规格和计划。",
  "Try another word or clear the filter.": "换个词试试，或清除筛选条件。",
  "Give something a date and it shows up here.": "给任务指定日期后就会显示在这里。",
  "Nothing is waiting for you.": "没有需要你处理的内容。",
  "Files in the project folder show here.": "项目文件夹里的文件会显示在这里。",
  "Add an idea and move it through the stages.": "添加一个创意，然后把它推进到各个阶段。",
  "Your data is safe on this computer.": "你的数据安全地保存在这台电脑上。",
  "The link may be old, or it was deleted.": "链接可能已过期，或者内容已被删除。",
  "No messages yet": "还没有消息",
  "No chats yet": "还没有对话",
  "Say something to start one.": "说点什么开始第一个对话。",
  "Ask anything, or type /": "问点什么，或输入 /",
  "All projects": "全部项目",
  "Loading your workspace...": "正在加载你的工作区…",
  // ---- common actions
  Cancel: "取消",
  Save: "保存",
  Delete: "删除",
  Create: "创建",
  Close: "关闭",
  Edit: "编辑",
  Copy: "复制",
  Copied: "已复制",
  Search: "搜索",
  Loading: "加载中…",
  "Loading...": "加载中…",
  Open: "打开",
  Add: "添加",
  Remove: "移除",
  Back: "返回",
  Next: "下一步",
  Previous: "上一步",
  Submit: "提交",
  Send: "发送",
  Rename: "重命名",
  Untitled: "未命名",
  Failed: "失败",
  Progress: "进度",
  // ---- dashboard
  "All projects in {name}": "「{name}」中的全部项目",
  "No folder yet": "还没有文件夹",
  "{n} overdue": "{n} 个逾期",
  Bugs: "缺陷",
  "+ New project": "+ 新建项目",
  "Delete project": "删除项目",
  "Project options": "项目选项",
  // ---- auth / onboarding
  "One place for work that works for you": "让工作为你所用的一处空间",
  "Projects, issues and AI agents, stored on your own computer.": "项目、任务和 AI 代理，都保存在你自己的电脑上。",
  "Log in": "登录",
  "Create your account": "创建账户",
  "Your data stays on this computer.": "你的数据保存在这台电脑上。",
  "No account? Sign up": "没有账户？去注册",
  "Have an account? Log in": "已有账户？登录",
  "Sign up": "注册",
  Name: "名称",
  Email: "邮箱",
  Password: "密码",
  "Welcome,": "欢迎，",
  "Your first project": "你的第一个项目",
  "Step 1 of 2": "第 1 步，共 2 步",
  "Step 2 of 2": "第 2 步，共 2 步",
  "Workspace name (e.g. My Studio)": "工作区名称（例如 我的工作室）",
  "Project name": "项目名称",
  "Project category": "项目分类",
  Continue: "继续",
  Skip: "跳过",
  // ---- checklists (roadmap)
  Checklist: "清单",
  "Roadmap checklist": "开发路线图",
  "One-off milestones and phases, ticked as they ship.": "一次性的里程碑与阶段，完成后勾选。",
  "No roadmap items yet": "还没有清单条目",
  "Add the milestones and phases you are working through; tick them as they ship.": "把正在推进的里程碑和阶段写下来，完成后勾选。",
  "Add an item": "新增一项",
  "What needs to be done?": "要做什么？",
  "Phase (e.g. Now, Phase 2)": "阶段（如 Now、Phase 2）",
  "Note (optional)": "备注（可选）",
  "Item title": "条目名称",
  Phase: "阶段",
  "Open the linked issue": "打开关联任务",
  'Delete "{title}"?': "删除「{title}」？",
  // ---- preferences
  "Search or run a command": "搜索或运行命令",
  Agent: "代理",
  Light: "浅色",
  Dark: "深色",
  "Language changes apply right away.": "切换语言后立即生效。",
  "No drafts": "没有草稿",
  "An issue you start and close is kept here.": "你创建后又关闭的任务会保留在这里。",
  assigned: "分配给我",
  created: "我创建的",
  subscribed: "我关注的",
  activity: "动态",
  "New issue...": "新建任务…",
  "New project...": "新建项目…",
  "Command menu": "命令菜单",
  "Assign / assign to me": "分配 / 分配给我",
  "Change status": "修改状态",
  "Set priority": "设置优先级",
  Labels: "标签",
  "Small or large left bar": "窄/宽左侧栏",
  "Home, my issues, inbox": "首页、我的任务、收件箱",
  Planner: "发布计划",
  "Notifications are on.": "通知已开启。",
  "Reset layout": "重置布局",
  "Drag the edge of the left bar or the sidebar to resize it.": "拖动左侧栏或侧栏的边缘可以调整宽度。",
  "Light uses a soft daylight palette; dark is the original look.": "浅色是柔和的日光配色，深色是原本的外观。",
  "Desktop notifications tell you when an AI changes something while this window is hidden.": "当窗口隐藏时，AI 改动内容会通过桌面通知提醒你。",
  "Turn on notifications": "开启通知",
  "Notifications are on": "通知已开启",
  "Notifications are blocked in the browser settings": "通知已在浏览器设置中被阻止",
  "This browser has no notifications": "此浏览器不支持通知",
};

/** Translate an English source string to the current language (English falls through). */
export function t(text: string): string {
  return lang === "zh" ? (zh[text] ?? text) : text;
}

/** Translate a template with {name} placeholders filled in. */
export function tf(s: string, vars: Record<string, string | number>): string {
  return t(s).replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ""));
}

/** Wrap a map/array of English labels so every lookup comes back in the current language. */
export function tr<T extends object>(v: T): T {
  return new Proxy(v, {
    get(target, key) {
      const val = (target as any)[key];
      return typeof val === "string" ? t(val) : val;
    },
  });
}

/** Kept for components that already call it as a hook; the page reloads on a language change. */
export function useT(): (s: string) => string {
  return t;
}

export function useLang(): Lang {
  return lang;
}

export function setLang(next: Lang) {
  try {
    localStorage.setItem(KEY, next);
  } catch {}
  document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
  // a full reload keeps every string in one language, including server-rendered parts
  location.reload();
}

/** React hydration resets <html lang>; call this after mount. */
export function applyLang() {
  document.documentElement.lang = useLangRaw() === "zh" ? "zh-CN" : "en";
}
export function useLangRaw(): Lang {
  return lang;
}
