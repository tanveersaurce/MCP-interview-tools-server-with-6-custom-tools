import { z } from "zod"

export function registerResumeParserTool(server) {
    server.tool(
        "resume_parser",
        "Parses resume text and extracts structured information like skills, experience, education and projects",
        {
            resumeText: z.string().describe("The raw text content of the resume")
        },
        async ({ resumeText }) => {
            const sections = {
                skills: [],
                experience: [],
                education: [],
                projects: []
            }

            const lines = resumeText.split("\n").map(l => l.trim()).filter(Boolean)

            let currentSection = null

            for (const line of lines) {
                const lower = line.toLowerCase()

                if (lower.includes("skill")) currentSection = "skills"
                else if (lower.includes("experience") || lower.includes("work")) currentSection = "experience"
                else if (lower.includes("education")) currentSection = "education"
                else if (lower.includes("project")) currentSection = "projects"
                else if (currentSection) {
                    sections[currentSection].push(line)
                }
            }

            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify({
                            success: true,
                            data: sections
                        }, null, 2)
                    }
                ]
            }
        }
    )
}