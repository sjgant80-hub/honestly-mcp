#!/usr/bin/env node
// honestly-mcp · MCP stdio server wrapping honestly-sdk · MIT · AI-Native Solutions
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';

const server = new Server({ name: 'honestly-mcp', version: '1.0.0' }, { capabilities: { tools: {} } });

const TOOLS = [
  {
    name: 'honestly_ls_get',
    description: 'lsGet · from honestly-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { lsGet } = await import('@ai-native-solutions/honestly-sdk');
      return typeof lsGet === 'function' ? await lsGet(args) : { error: 'lsGet not callable' };
    }
  },
  {
    name: 'honestly_ls_set',
    description: 'lsSet · from honestly-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { lsSet } = await import('@ai-native-solutions/honestly-sdk');
      return typeof lsSet === 'function' ? await lsSet(args) : { error: 'lsSet not callable' };
    }
  },
  {
    name: 'honestly_go_view',
    description: 'goView · from honestly-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { goView } = await import('@ai-native-solutions/honestly-sdk');
      return typeof goView === 'function' ? await goView(args) : { error: 'goView not callable' };
    }
  },
  {
    name: 'honestly_set_example',
    description: 'setExample · from honestly-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { setExample } = await import('@ai-native-solutions/honestly-sdk');
      return typeof setExample === 'function' ? await setExample(args) : { error: 'setExample not callable' };
    }
  },
  {
    name: 'honestly_new_question',
    description: 'newQuestion · from honestly-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { newQuestion } = await import('@ai-native-solutions/honestly-sdk');
      return typeof newQuestion === 'function' ? await newQuestion(args) : { error: 'newQuestion not callable' };
    }
  },
  {
    name: 'honestly_mock_sources',
    description: 'mockSources · from honestly-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { mockSources } = await import('@ai-native-solutions/honestly-sdk');
      return typeof mockSources === 'function' ? await mockSources(args) : { error: 'mockSources not callable' };
    }
  }
];

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: TOOLS.map(({ handler, ...rest }) => rest)
}));

server.setRequestHandler(CallToolRequestSchema, async (req) => {
  const t = TOOLS.find(x => x.name === req.params.name);
  if (!t) throw new Error('unknown tool: ' + req.params.name);
  const result = await t.handler(req.params.arguments || {});
  return { content: [{ type: 'text', text: JSON.stringify(result) }] };
});

await server.connect(new StdioServerTransport());
console.error('honestly-mcp v1.0.0 · stdio ready');
