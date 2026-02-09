import { McpExportBridge } from "./bridge.js";
import { WSClient } from "./ws.js";

function tool(functionChain: string) {
  return `mcp:tool.${functionChain}` as `mcp:tool.${string}`;
}

class Tools extends McpExportBridge {
  constructor(ws: WSClient) {
    super(ws, tool);
  }
}

export { Tools };