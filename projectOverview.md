Project Overview
Event Context
This project is being built for the World Wild Web: MCP Server Hack Night, hosted by Cloudflare and Fiberplane in San Francisco.
The goal of the hackathon is to build an AI-powered MCP server that runs on Cloudflare Workers using the mcp-lite framework.
Projects are judged on creativity, fun, and learning value, not just complexity.
All demos are shown live, with each team presenting what they built and learned in two minutes.
Core Requirements
The project must:
Use mcp-lite, a lightweight SDK for building MCP servers.
Be deployed on Cloudflare Workers.
Be accessible to AI clients (e.g., Windsurf, Claude Code, MCP Inspector).
Tech Stack
Runtime: Cloudflare Workers
Server Framework: mcp-lite
Language: JavaScript / TypeScript
Deployment: Wrangler CLI
Optional AI Integration: OpenAI API (for prompt optimization)
Client: Windsurf IDE (used for coding, testing, and consuming the MCP server)
Project Concept
Prompt Optimizer MCP – a small MCP server that:
Accepts a raw user prompt.
Sends it to the OpenAI API for optimization.
Returns an improved, clearer version ready for use in AI tools like Windsurf.
Example Workflow
User submits a raw prompt (e.g., “make me a website”).
MCP server refines it into a structured and detailed version.
Windsurf (or another AI IDE) consumes the optimized prompt.
Development Roadmap
Setup
Run pnpm create mcp-lite@latest
Choose the Cloudflare Worker template.
Authenticate Wrangler with pnpx wrangler login.
Local Development
Start local server: pnpm dev
Test with MCP Inspector or Windsurf.
Implement Core Logic
Create an endpoint /optimize that:
Receives prompt text.
Sends it to the OpenAI API for optimization.
Returns improved text.
Deploy
Run pnpm run deploy to push to Cloudflare Workers.
Demo
Connect Windsurf or MCP Inspector to the deployed endpoint.
Demonstrate how a raw prompt becomes a structured one.
Goal
Create a working AI utility server that showcases the interoperability of mcp-lite, Cloudflare Workers, and the OpenAI API, while remaining approachable and easy to demo.
