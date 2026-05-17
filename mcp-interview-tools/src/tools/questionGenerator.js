import { z } from "zod"

export function registerQuestionGeneratorTool(server) {
    server.tool(
        "question_generator",
        "Generates technical and behavioral interview questions based on candidate skills and job description",
        {
            skills: z.array(z.string()).describe("List of skills from candidate resume"),
            jobDescription: z.string().describe("The job description text"),
            questionType: z.enum(["technical", "behavioral", "both"]).describe("Type of questions to generate")
        },
        async ({ skills, jobDescription, questionType }) => {

            const technicalQuestions = {
                "react": [
                    "React mein Virtual DOM kya hota hai aur yeh kaise kaam karta hai?",
                    "useEffect aur useLayoutEffect mein kya fark hai?",
                    "React mein memo aur useMemo kab use karte hain?"
                ],
                "node": [
                    "Node.js mein Event Loop kaise kaam karta hai?",
                    "Streams aur Buffers mein kya fark hai?",
                    "Cluster module ka use kab karte hain?"
                ],
                "mongodb": [
                    "MongoDB mein Aggregation Pipeline kya hoti hai?",
                    "Indexing kab aur kyun use karte hain?",
                    "Mongoose mein populate kya karta hai?"
                ],
                "javascript": [
                    "Closure kya hota hai — example ke saath samjhao?",
                    "Promise aur async/await mein kya fark hai?",
                    "Event bubbling aur capturing kya hota hai?"
                ],
                "express": [
                    "Middleware kya hota hai Express mein?",
                    "Error handling middleware kaise likhte hain?",
                    "REST API best practices kya hain?"
                ]
            }

            const behavioralQuestions = [
                "Ek aisa project batao jisme tumhe bahut mushkil problem solve karni padi?",
                "Team mein conflict kaise handle karte ho?",
                "Deadline miss hone par kya approach loge?",
                "Naya technology seekhne ka tumhara process kya hai?",
                "Apni sabse badi weakness kya hai aur usse improve karne ke liye kya kar rahe ho?"
            ]

            const result = {
                technical: [],
                behavioral: []
            }

            // Skills ke basis pe technical questions nikalo
            if (questionType === "technical" || questionType === "both") {
                skills.forEach(skill => {
                    const skillLower = skill.toLowerCase()
                    Object.keys(technicalQuestions).forEach(key => {
                        if (skillLower.includes(key)) {
                            result.technical.push(...technicalQuestions[key])
                        }
                    })
                })

                // Duplicates remove karo
                result.technical = [...new Set(result.technical)]
            }

            if (questionType === "behavioral" || questionType === "both") {
                result.behavioral = behavioralQuestions
            }

            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify({
                            success: true,
                            data: result
                        }, null, 2)
                    }
                ]
            }
        }
    )
}