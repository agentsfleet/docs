export const ConnectFleet = () => {
  const prompt = "Connect me to agentsfleet in this app using https://agentsfleet.net/agents. Let me approve access and choose a fleet. Then ask it “What can you help me with?” and show me its reply.";
  const server = "https://mcp.agentsfleet.net/mcp";
  const [result, setResult] = useState({ message: "", manual: "" });
  const copy = async (value, message) => {
    try {
      await navigator.clipboard.writeText(value);
      setResult({ message, manual: "" });
    } catch {
      setResult({ message: "Select the text below and copy it.", manual: value });
    }
  };
  const copyIcon = (
    <svg aria-hidden="true" width="1.15em" height="1.15em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="8" y="8" width="13" height="13" rx="2" />
      <path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2" />
    </svg>
  );
  return (
    <section className="connect-fleet not-prose" aria-label="Connect your AI app">
      <div className="connect-main">
        <img src="/images/ai-apps.svg" alt="" width="76" height="34" />
        <div className="connect-message">
          <strong>Connect your AI app</strong>
          <span>Paste into Claude, ChatGPT or Grok Build.</span>
        </div>
        <button type="button" className="connect-prompt" onClick={() => copy(prompt, "Prompt copied. Paste it into your app.")}>
          {copyIcon}
          Copy setup prompt
        </button>
      </div>
      <div className="connect-options">
        <button type="button" className="connect-server" aria-label="Copy MCP server URL" onClick={() => copy(server, "Server URL copied.")}>
          <span>MCP server</span>
          <code>{server}</code>
          {copyIcon}
        </button>
        <a href="/ai-apps#set-up-an-app-by-hand">Manual setup <span aria-hidden="true">→</span></a>
      </div>
      <output>{result.message}</output>
      {result.manual && <div className="connect-fallback">{result.manual}</div>}
    </section>
  );
};
