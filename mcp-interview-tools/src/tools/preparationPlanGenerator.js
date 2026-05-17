import { z } from "zod"

export function registerPreparationPlanGeneratorTool(server) {
    server.tool(
        "preparation_plan_generator",
        "Generates a day-wise interview preparation plan based on candidate's skill gaps and job requirements",
        {
            missingSkills: z.array(z.string()).describe("List of skills that candidate is lacking"),
            experienceLevel: z.string().describe("Experience level required for the job - fresher, junior, mid-level, senior"),
            daysAvailable: z.number().describe("Number of days available for preparation")
        },
        async ({ missingSkills, experienceLevel, daysAvailable }) => {

            const skillResources = {
                "react": {
                    topics: ["Components & Props", "Hooks", "State Management", "React Router"],
                    resource: "react.dev official docs"
                },
                "node": {
                    topics: ["Event Loop", "Streams", "File System", "HTTP Module"],
                    resource: "nodejs.org official docs"
                },
                "mongodb": {
                    topics: ["CRUD Operations", "Aggregation", "Indexing", "Mongoose"],
                    resource: "mongodb.com/docs"
                },
                "javascript": {
                    topics: ["Closures", "Promises", "Event Loop", "Prototypes"],
                    resource: "javascript.info"
                },
                "typescript": {
                    topics: ["Types & Interfaces", "Generics", "Decorators", "Utility Types"],
                    resource: "typescriptlang.org/docs"
                },
                "docker": {
                    topics: ["Containers", "Images", "Docker Compose", "Networking"],
                    resource: "docs.docker.com"
                },
                "aws": {
                    topics: ["EC2", "S3", "Lambda", "RDS"],
                    resource: "aws.amazon.com/getting-started"
                },
                "sql": {
                    topics: ["Joins", "Indexes", "Transactions", "Stored Procedures"],
                    resource: "w3schools.com/sql"
                }
            }

            // Common plan jo hamesha hona chahiye
            const commonDays = [
                {
                    day: 1,
                    focus: "Company & Role Research",
                    tasks: [
                        "Company ka background research karo",
                        "Job description ache se padho aur notes banao",
                        "Glassdoor pe interview experience padho",
                        "LinkedIn pe interviewer ka profile dekho"
                    ]
                },
                {
                    day: daysAvailable,
                    focus: "Mock Interview & Revision",
                    tasks: [
                        "Ek full mock interview do",
                        "Saare notes revise karo",
                        "Common HR questions prepare karo",
                        "Documents ready rakho — resume, certificates"
                    ]
                }
            ]

            // Missing skills ke liye days banao
            const skillDays = []
            const availableDays = daysAvailable - 2 // pehla aur aakhri din fixed
            const daysPerSkill = Math.max(1, Math.floor(availableDays / Math.max(missingSkills.length, 1)))

            let currentDay = 2

            for (const skill of missingSkills) {
                if (currentDay >= daysAvailable) break

                const skillLower = skill.toLowerCase()
                const resource = Object.keys(skillResources).find(key => skillLower.includes(key))
                const skillInfo = resource ? skillResources[resource] : null

                skillDays.push({
                    day: currentDay,
                    focus: `${skill} — ${experienceLevel === "senior" ? "Advanced" : "Fundamentals"}`,
                    tasks: skillInfo
                        ? [
                            ...skillInfo.topics.map(topic => `${topic} padho aur practice karo`),
                            `Resource: ${skillInfo.resource}`,
                            "Ek small project ya code snippet banao"
                        ]
                        : [
                            `${skill} ke basics padho`,
                            "YouTube pe tutorials dekho",
                            "Practice problems solve karo"
                        ]
                })

                currentDay += daysPerSkill
            }

            // Saare days combine karo
            const fullPlan = [
                commonDays[0],
                ...skillDays,
                commonDays[1]
            ].sort((a, b) => a.day - b.day)

            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify({
                            success: true,
                            data: {
                                totalDays: daysAvailable,
                                experienceLevel,
                                skillsFocused: missingSkills,
                                plan: fullPlan
                            }
                        }, null, 2)
                    }
                ]
            }
        }
    )
}