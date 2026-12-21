const Resolver = require('@forge/resolver').default;
const api = require('@forge/api').default;
const { route } = require('@forge/api');
const { scanContext, redactAndPatch } = require('../engine/contextguard');

const resolver = new Resolver();

function extractPlainTextFromAdf(node) {
  if (!node) return '';
  if (typeof node === 'string') return node;
  if (node.text) return node.text;
  if (Array.isArray(node.content)) {
    return node.content.map(extractPlainTextFromAdf).join(' ');
  }
  return '';
}

resolver.define('scanCurrentIssue', async ({ context }) => {
  const issueKey = context?.extension?.issue?.key;
  if (!issueKey) {
    return { status: 'PASS', findingsCount: 0, findings: [], latencyMs: 0, externalBytesWritten: 0, note: 'No issue context' };
  }

  const res = await api.asApp().requestJira(route`/rest/api/3/issue/${issueKey}?fields=summary,description,comment`);
  const data = await res.json();
  const summary = data?.fields?.summary || '';
  const description = extractPlainTextFromAdf(data?.fields?.description);
  const comments = (data?.fields?.comment?.comments || [])
    .map((c) => extractPlainTextFromAdf(c.body))
    .join('\n');

  const combined = `${summary}\n${description}\n${comments}`;
  return {
    issueKey,
    ...scanContext(combined)
  };
});

resolver.define('redactCurrentIssue', async ({ context }) => {
  const issueKey = context?.extension?.issue?.key;
  if (!issueKey) {
    return { ok: false, error: 'Missing issueKey' };
  }

  const res = await api.asApp().requestJira(route`/rest/api/3/issue/${issueKey}?fields=description`);
  const data = await res.json();
  const rawDesc = extractPlainTextFromAdf(data?.fields?.description);
  const patchResult = redactAndPatch(rawDesc);

  if (patchResult.appliedGates.length > 0) {
    const adfPayload = {
      fields: {
        description: {
          type: 'doc',
          version: 1,
          content: [
            {
              type: 'paragraph',
              content: [{ type: 'text', text: patchResult.sanitizedText }]
            }
          ]
        }
      }
    };
    await api.asApp().requestJira(route`/rest/api/3/issue/${issueKey}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(adfPayload)
    });
  }

  return {
    ok: true,
    issueKey,
    ...patchResult
  };
});

exports.handler = resolver.getDefinitions();
