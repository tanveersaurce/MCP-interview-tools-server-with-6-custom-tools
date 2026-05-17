import { z } from "zod"

export function registerSkillGapAnalyzerTool(server) {
    server.tool(
        "skill_gap_analyzer",
        "Analyzes the gap between candidate's skills from resume and required skills from job description",
        {
            candidateSkills: z.array(z.string()).describe("List of skills extracted from candidate's resume"),
            jobDescription: z.string().describe("The job description text to extract required skills from")
        },
        async ({ candidateSkills, jobDescription }) => {

            const commonTechSkills = [
                "react", "node", "express", "mongodb", "javascript", "typescript",
                "python", "java", "sql", "git", "docker", "aws", "css", "html",
                "rest api", "graphql", "redis", "next.js", "vue", "angular"
            ]

            // JD se required skills nikalo
            const jdLower = jobDescription.toLowerCase()
            const requiredSkills = commonTechSkills.filter(skill => jdLower.includes(skill))

            // Candidate ke skills lowercase
            const candidateLower = candidateSkills.map(s => s.toLowerCase())

            // Gap find karo
            const missingSkills = requiredSkills.filter(skill =>
                !candidateLower.some(cs => cs.includes(skill))
            )

            const matchingSkills = requiredSkills.filter(skill =>
                candidateLower.some(cs => cs.includes(skill))
            )

            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify({
                            success: true,
                            data: {
                                requiredSkills,
                                matchingSkills,
                                missingSkills,
                                matchPercentage: requiredSkills.length > 0
                                    ? Math.round((matchingSkills.length / requiredSkills.length) * 100)
                                    : 0
                            }
                        }, null, 2)
                    }
                ]
            }
        }
    )
}