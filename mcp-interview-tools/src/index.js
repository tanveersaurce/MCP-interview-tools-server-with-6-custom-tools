import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js"
import { registerResumeParserTool } from "./tools/resumeParser.js"
import { registerSkillGapAnalyzerTool } from "./tools/skillGapAnalyzer.js"
import { registerMatchScoreCalculatorTool } from "./tools/matchScoreCalculator.js"
import { registerQuestionGeneratorTool } from "./tools/questionGenerator.js"
import { registerJobDescriptionAnalyzerTool } from "./tools/jobDescriptionAnalyzer.js"
import { registerPreparationPlanGeneratorTool } from "./tools/preparationPlanGenerator.js"

const server = new McpServer({
    name: "mcp-interview-tools",
    version: "1.0.0"
})

registerResumeParserTool(server)
registerSkillGapAnalyzerTool(server)
registerMatchScoreCalculatorTool(server)
registerQuestionGeneratorTool(server)
registerJobDescriptionAnalyzerTool(server)
registerPreparationPlanGeneratorTool(server)

const transport = new StdioServerTransport()
await server.connect(transport)

console.error("MCP Interview Tools Server started!")