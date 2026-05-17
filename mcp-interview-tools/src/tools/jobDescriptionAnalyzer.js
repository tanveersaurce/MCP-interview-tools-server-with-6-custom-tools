import { z } from "zod"

export function registerJobDescriptionAnalyzerTool(server) {
    server.tool(
        "job_description_analyzer",
        "Analyzes job description and extracts key information like required skills, experience level, responsibilities and company expectations",
        {
            jobDescription: z.string().describe("The full job description text to analyze")
        },
        async ({ jobDescription }) => {

            const jdLower = jobDescription.toLowerCase()

            // Experience level detect karo
            let experienceLevel = "fresher"
            if (jdLower.includes("5+") || jdLower.includes("senior") || jdLower.includes("lead")) {
                experienceLevel = "senior"
            } else if (jdLower.includes("2+") || jdLower.includes("3+") || jdLower.includes("mid")) {
                experienceLevel = "mid-level"
            } else if (jdLower.includes("1+") || jdLower.includes("junior")) {
                experienceLevel = "junior"
            }

            // Required skills extract karo
            const allTechSkills = [
                "react", "node.js", "express", "mongodb", "javascript", "typescript",
                "python", "java", "sql", "git", "docker", "aws", "css", "html",
                "rest api", "graphql", "redis", "next.js", "vue", "angular",
                "mysql", "postgresql", "firebase", "tailwind", "bootstrap"
            ]
            const requiredSkills = allTechSkills.filter(skill => jdLower.includes(skill))

            // Job type detect karo
            let jobType = "full-time"
            if (jdLower.includes("part-time")) jobType = "part-time"
            else if (jdLower.includes("internship") || jdLower.includes("intern")) jobType = "internship"
            else if (jdLower.includes("contract")) jobType = "contract"
            else if (jdLower.includes("freelance")) jobType = "freelance"

            // Key responsibilities extract karo
            const responsibilities = []
            const lines = jobDescription.split("\n").map(l => l.trim()).filter(Boolean)
            let inResponsibilities = false

            for (const line of lines) {
                const lower = line.toLowerCase()
                if (lower.includes("responsibilit") || lower.includes("duties") || lower.includes("you will")) {
                    inResponsibilities = true
                    continue
                }
                if (lower.includes("requirement") || lower.includes("qualif") || lower.includes("skill")) {
                    inResponsibilities = false
                }
                if (inResponsibilities && line.length > 10) {
                    responsibilities.push(line)
                }
            }

            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify({
                            success: true,
                            data: {
                                experienceLevel,
                                jobType,
                                requiredSkills,
                                responsibilities,
                                summary: {
                                    totalSkillsRequired: requiredSkills.length,
                                    isEntryLevel: experienceLevel === "fresher" || experienceLevel === "junior",
                                    topSkills: requiredSkills.slice(0, 5)
                                }
                            }
                        }, null, 2)
                    }
                ]
            }
        }
    )
}