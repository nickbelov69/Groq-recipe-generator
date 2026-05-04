import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import Groq from 'groq-sdk'

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
})

console.log("🚀 Groq server started")

app.post('/recipe', async (req, res) => {
    try {
        const { ingredients } = req.body

        if (!ingredients?.length) {
            return res.status(400).json({ error: "No ingredients provided" })
        }

        const completion = await groq.chat.completions.create({
            model: "llama-3.1-8b-instant",
            messages: [
                {
                    role: "system",
                    content: "You are a chef assistant. Respond in markdown."
                },
                {
                    role: "user",
                    content: `Create a recipe using: ${ingredients.join(", ")}`
                }
            ]
        })

        res.json({
            recipe: completion.choices[0].message.content
        })

    } catch (err) {
        console.error("🔥 ERROR:", err)
        res.status(500).json({ error: err.message })
    }
})

app.listen(3001, () => {
    console.log("Server running on http://localhost:3001")
})