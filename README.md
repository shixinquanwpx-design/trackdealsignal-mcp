# TrackDealSignal Read-Only MCP Server

A zero-dependency, read-only **Model Context Protocol (MCP)** server for B2B SaaS auto-renewal benchmarks, written cancellation notice windows, deadline calculations, and plan sizing.

- **Remote Streamable HTTP Endpoint:** `https://www.trackdealsignal.com/api/mcp`
- **Server Card:** `https://www.trackdealsignal.com/.well-known/mcp/server-card.json`
- **OpenAPI 3.1 Spec:** `https://www.trackdealsignal.com/openapi.json`
- **Open Dataset (CC BY 4.0, CERN Zenodo v1.1.0):** `https://doi.org/10.5281/zenodo.25711518`
- **Website:** `https://www.trackdealsignal.com/`

## Read-Only Tools (4)

| Tool | Description |
| --- | --- |
| `get_benchmark_summary` | Returns aggregate written notice-window statistics (mean, median, `<=30d` / `31-60d` / `>60d` distribution) across 200+ B2B SaaS vendors. |
| `lookup_vendor_notice_window` | Looks up a vendor's standard written notice window, category, and renewal guide URL by name or slug. |
| `calculate_notice_cutoff` | Calculates the written cancellation notice cutoff date and 30-day internal audit start date given `renewal_date` and `notice_days`. |
| `recommend_renewal_plan` | Recommends Starter (`$0` / up to 5 contracts), Pro Team (`$39/mo` annual / `$49/mo` monthly), or enterprise alternatives based on contract count and budget. |

## Usage

### 1. Remote HTTP (Streamable HTTP JSON-RPC 2.0)

```bash
curl -s -X POST https://www.trackdealsignal.com/api/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

### 2. Local stdio Proxy (Node.js 18+)

```json
{
  "mcpServers": {
    "trackdealsignal": {
      "command": "node",
      "args": ["/path/to/research/mcp-server/server.mjs"]
    }
  }
}
```

## Security & License

- Strictly **read-only** (no write operations, no PII, no API keys required).
- Code license: **MIT**
- Benchmark dataset license: **CC BY 4.0** (cite `TrackDealSignal`, `https://doi.org/10.5281/zenodo.25711518`)

## Glama MCP Listing

Listed on [Glama MCP Servers](https://glama.ai/mcp/servers/shixinquanwpx-design/trackdealsignal-mcp) — browse the server's 4 read-only tools, check its quality score, or test it online with [MCP Inspector](https://glama.ai/mcp/inspector).

[![trackdealsignal-mcp MCP server](https://glama.ai/mcp/servers/shixinquanwpx-design/trackdealsignal-mcp/badge)](https://glama.ai/mcp/servers/shixinquanwpx-design/trackdealsignal-mcp)
