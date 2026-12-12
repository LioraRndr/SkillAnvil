import catalog from "./agent-catalog.json";

export interface HarnessInfo {
  id: string;
  name: string;
  tier: number;
  icon: string;
  paths: string[];
  pathsWindows?: string[];
  projectPaths: string[];
  loading: string;
  docs: string;
  status: string;
  flatSync: boolean;
}

export const harnessCatalog: HarnessInfo[] = catalog;
export const harnessById = new Map(harnessCatalog.map((entry) => [entry.id, entry]));
export const harnessGroups = [
  { tier: 1, label: "主流默认" },
  { tier: 2, label: "开源与终端 Agent" },
  { tier: 3, label: "其他与国内产品" },
  { tier: 4, label: "兼容目录 · Vercel Skills" },
  { tier: 0, label: "自定义 Agent" },
];

// Keep unused catalog artwork out of the startup JS. All URLs resolve inside the app.
const assets = import.meta.glob<string>("./assets/*.{svg,png}", {
  eager: true, query: "?url&no-inline", import: "default",
});
const iconFiles: Record<string, string> = {
  claude: "claude-color.svg", codex: "codex-color.svg", kiro: "kiro-color.png",
  antigravity: "antigravity-color.svg", kilo: "kilocode.svg", roo: "roocode.svg",
  goose: "goose.svg", openclaw: "openclaw-color.svg", trae: "trae-color.svg",
  cline: "cline.svg", kimi: "kimi.svg", codebuddy: "codebuddy-color.svg",
  junie: "junie-color.svg", openhands: "openhands-color.svg", qoder: "qoder-color.svg",
  zencoder: "zencoder-color.svg", hermes: "hermesagent.svg", cursor: "cursor.svg",
  githubcopilot: "githubcopilot.svg", devin: "devin-color.svg", opencode: "opencode.svg",
  deepseek: "deepseek-color.svg", geminicli: "geminicli-color.svg", pi: "pi.svg",
  aider: "aider.svg", warp: "warp.svg", qwen: "qwen-color.svg", grok: "grok.svg",
  mcode: "mcode.png", lingma: "lingma.png", amp: "amp.svg", augment: "augment.svg", factory: "factory.svg",
  mistral: "mistral-color.svg", zed: "zedindustries.svg", qodercn: "qcn.png",
  ibm: "ibm.svg", huawei: "huaweicloud-color.svg", snowflake: "snowflake-color.svg",
  langchain: "langchain-color.svg", posit: "posit.svg", atlassian: "atlassian.svg", replit: "replit-color.svg",
  aiderdesk: "aiderdesk.svg", astrbot: "astrbot.svg", autohandcode: "autohandcode.svg",
  codemaker: "codemaker.svg", codestudio: "codestudio.svg", commandcode: "commandcode.svg",
  continue: "continue.png", crush: "crush.svg", dexto: "dexto.svg",
  firebender: "firebender.svg", forgecode: "forgecode.svg", fx: "fx.svg",
  inferencesh: "inferencesh.svg", jazz: "jazz.svg", iflowcli: "iflowcli.png",
  kimchi: "kimchi.png", kode: "kode.svg", loaf: "loaf.svg",
  mcpjam: "mcpjam.png", moxby: "moxby.svg", mux: "mux.svg",
  ona: "ona.svg", reasonix: "reasonix.svg", sarvamcode: "sarvamcode.svg",
  tabninecli: "tabninecli.svg", terramind: "terramind.svg", tinycloud: "tinycloud.svg",
  neovate: "neovate.svg", pochi: "pochi.png", adal: "adal.svg",
  zcode: "zcode.png", workbuddy: "workbuddy.svg",
};
export const agentIconMap = Object.fromEntries(
  Object.entries(iconFiles).map(([icon, file]) => [icon, assets[`./assets/${file}`]]),
);
