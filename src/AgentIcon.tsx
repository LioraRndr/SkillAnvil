import { FolderOpen } from "lucide-react";
import { agentIconMap } from "./agentCatalog";

const MONO_AGENT_ICONS = new Set(["cline", "goose", "hermes", "kilo", "roo", "kimi", "cursor", "githubcopilot", "opencode", "pi", "grok", "aider", "warp", "devin", "ibm", "augment", "autohandcode", "forgecode", "commandcode", "sarvamcode", "zed", "posit", "atlassian"]);

export function AgentIcon({ icon, size = 16 }: { icon: string; size?: number }) {
  const src = Object.prototype.hasOwnProperty.call(agentIconMap, icon) ? agentIconMap[icon] : undefined;
  if (src) {
    return (
      <img
        src={src}
        alt=""
        className={`agent-icon ${MONO_AGENT_ICONS.has(icon) ? "agent-icon-mono" : ""}`}
        style={{ width: size, height: size }}
        width={size}
        height={size}
      />
    );
  }
  return <FolderOpen size={size} />;
}
