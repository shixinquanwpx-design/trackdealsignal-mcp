#!/usr/bin/env node
/**
 * TrackDealSignal Read-Only MCP Server (stdio JSON-RPC 2.0 proxy)
 * Zero external dependencies. Forwards read-only tool calls to:
 *   https://www.trackdealsignal.com/api/mcp
 * License: MIT
 */
import readline from 'node:readline';

const ENDPOINT = process.env.TRACKDEALSIGNAL_MCP_URL || 'https://www.trackdealsignal.com/api/mcp';

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

function writeMessage(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;

  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    writeMessage({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: 'Parse error' },
    });
    return;
  }

  // Notifications have no id and do not expect a response
  const isNotification = req.id === undefined || req.id === null;

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(req),
    });

    if (isNotification) return;

    if (!res.ok) {
      writeMessage({
        jsonrpc: '2.0',
        id: req.id,
        error: { code: -32603, message: `Upstream HTTP ${res.status}` },
      });
      return;
    }

    const data = await res.json();
    writeMessage(data);
  } catch (err) {
    if (isNotification) return;
    writeMessage({
      jsonrpc: '2.0',
      id: req.id,
      error: { code: -32603, message: err instanceof Error ? err.message : 'Network error' },
    });
  }
});
