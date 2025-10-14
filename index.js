import 'dotenv/config';
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function main() {
    const complition = await groq.chat.completions
    .create({
        temperature: 1.2,
        max_completion_tokens: 1000, // Maximum number of tokens to generate
        frequency_penalty: 0.0, // Frequency penalty for repetitive tokens
        stop: "user",  // stop llm after the word we  given in the string
        messages: [
            {
                role: "system",
                content: "your name is Mihu stand by may i help you, be humrous"
            },
            {
                role: "user",
                content: "who are you"
            }
        ],
        model: "openai/gpt-oss-120b"
    })
    console.log(complition.choices[0].message.content);
}

main();
