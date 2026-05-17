import { z } from "zod"

export function registerMatchScoreCalculatorTool(server) {
    server.tool(
        "match_score_calculator",
        "Calculates a match score between candidate profile and job description based on skills, experience and education",
        {
            candidateSkills: z.array(z.string()).describe("List of skills from candidate resume"),
            candidateExperience: z.array(z.string()).describe("List of experience entries from candidate resume"),
            candidateEducation: z.array(z.string()).describe("List of education entries from candidate resume"),
            jobDescription: z.string().describe("The job description text")
        },
        async ({ candidateSkills, candidateExperience, candidateEducation, jobDescription }) => {

            const jdLower = jobDescription.toLowerCase()

            // Skills score — 50% weightage
            const skillMatches = candidateSkills.filter(skill =>
                jdLower.includes(skill.toLowerCase())
            ).length
            const skillScore = Math.min((skillMatches / Math.max(candidateSkills.length, 1)) * 50, 50)

            // Experience score — 30% weightage
            const expMatches = candidateExperience.filter(exp =>
                exp.split(" ").some(word => word.length > 3 && jdLower.includes(word.toLowerCase()))
            ).length
            const expScore = Math.min((expMatches / Math.max(candidateExperience.length, 1)) * 30, 30)

            // Education score — 20% weightage
            const eduKeywords = ["computer science", "engineering", "btech", "b.tech", "mtech", "mca", "bca"]
            const eduMatches = eduKeywords.filter(keyword =>
                candidateEducation.some(edu => edu.toLowerCase().includes(keyword))
            ).length
            const eduScore = Math.min(eduMatches * 10, 20)

            const totalScore = Math.round(skillScore + expScore + eduScore)

            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify({
                            success: true,
                            data: {
                                totalScore,
                                breakdown: {
                                    skillScore: Math.round(skillScore),
                                    experienceScore: Math.round(expScore),
                                    educationScore: Math.round(eduScore)
                                },
                                verdict: totalScore >= 70 ? "Strong Match" : totalScore >= 50 ? "Moderate Match" : "Weak Match"
                            }
                        }, null, 2)
                    }
                ]
            }
        }
    )
}