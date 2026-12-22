const { scanContext, redactAndPatch } = require('../engine/contextguard');

const MCP_TOOLS = [
  {
    name: 'contextguard_scan',
    description: 'Run sub-millisecond (<1ms) 16-gate deterministic PII, HIPAA, API-key, and code-security audit in RAM.',
    inputSchema: {
      type: 'object',
      properties: { text: { type: 'string', description: 'Jira issue, Confluence doc, or code snippet to scan' } },
      required: ['text']
    }
  },
  {
    name: 'contextguard_redact',
    description: 'Deterministically redact leaked secrets, PII/HIPAA identifiers, and patch unsafe code sinks with post-audit verification.',
    inputSchema: {
      type: 'object',
      properties: { text: { type: 'string', description: 'Sensitive text to sanitize' } },
      required: ['text']
    }
  }
];

function handleMcpRpc(body) {
  const id = body?.id ?? 1;
  const method = body?.method;

  if (method === 'initialize') {
    return {
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: '2025-03-26',
        serverInfo: { name: 'museos-contextguard-mcp', version: '1.0.0' },
        capabilities: { tools: {} }
      }
    };
  }

  if (method === 'tools/list') {
    return { jsonrpc: '2.0', id, result: { tools: MCP_TOOLS } };
  }

  if (method === 'tools/call') {
    const toolName = body?.params?.name;
    const args = body?.params?.arguments || {};
    if (toolName === 'contextguard_scan') {
      const report = scanContext(args.text || '');
      return { jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: JSON.stringify(report) }] } };
    }
    if (toolName === 'contextguard_redact') {
      const result = redactAndPatch(args.text || '');
      return { jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: JSON.stringify(result) }] } };
    }
    return { jsonrpc: '2.0', id, error: { code: -32601, message: `Unknown tool: ${toolName}` } };
  }

  return { jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } };
}

exports.handleMcpRpc = handleMcpRpc;

exports.mcpHandler = async (req) => {
  try {
    const parsed = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const rpcResponse = handleMcpRpc(parsed);
    return {
      statusCode: 200,
      headers: { 'Content-Type': ['application/json'] },
      body: JSON.stringify(rpcResponse)
    };
  } catch (err) {
    return {
      statusCode: 400,
      headers: { 'Content-Type': ['application/json'] },
      body: JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: String(err.message || err) } })
    };
  }
};
