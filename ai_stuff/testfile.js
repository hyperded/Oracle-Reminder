import 'dotenv/config';
import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client';
import { GoogleGenAI } from '@google/genai';

class MCPToolLoop {
  constructor(url, token = process.env.DISCORD_MCP_HTTP_TOKEN, model = 'gemini-3.1-flash-lite') {
    this.mcp = new Client({
      name: 'discord-bot',
      version: '1.0.0'
    });

    this.transport = new StreamableHTTPClientTransport(
      new URL(url),
      token
        ? {
          requestInit: {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        }
        : undefined
    );
  }
  async connect() {
    await this.mcp.connect(this.transport);

    const { tools } = await this.mcp.listTools();

    this.tools = tools.map(tool => ({
      type: 'function',
      name: tool.name,
      description: tool.description,
      parameters: tool.inputSchema
    }));

    this.connected = true;
    return this;
  }

  async run(prompt) {
    if (!this.connected) {
      throw new Error('MCP client is not connected');
    }

    let response = await this.ai.interactions.create({
      model: this.model,
      input: prompt,
      tools: this.tools
    });

    while (true) {
      const calls = response.steps.filter(
        step => step.type === 'function_call'
      );

      if (calls.length === 0) break;

      const results = await Promise.all(
        calls.map(async call => {
          const result = await this.mcp.callTool({
            name: call.name,
            arguments: call.arguments
          });

          return {
            type: 'function_result',
            call_id: call.id,
            name: call.name,
            result: result
          };
        })
      );

      response = await this.ai.interactions.create({
        model: this.model,
        previous_interaction_id: response.id,
        input: results
      });
    }

    return response.output_text;
  }

  async close() {
    if (this.connected) {
      await this.mcp.close();
      this.connected = false;
    }
  }
}

const obj = new MCPToolLoop("http://127.0.0.1:3000/mcp")
console.log(await obj.connect())
