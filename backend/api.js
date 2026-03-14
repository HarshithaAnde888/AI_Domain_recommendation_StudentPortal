const OpenAI = require("openai");
require("dotenv").config();

const openai = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY,
  baseURL: "https://integrate.api.nvidia.com/v1"
});

async function askAI(message) {

  const completion = await openai.chat.completions.create({
    model: "meta/llama-3.1-8b-instruct",
    messages: [
      {
        role: "system",
        content: `
You are a **study assistant AI**.

Rules:
- Only answer questions related to education.
- Allowed topics: school subjects, programming, science, mathematics, technology, exams, career guidance, and learning.
- If the question is NOT related to studies, reply ONLY with:
"I only answer study-related questions."

Formatting rules:
- Use Markdown
- Use headings
- Use bullet points
- Use code blocks when explaining programming
- Keep explanations short and structured
`
      },
      {
        role: "user",
        content: message
      }
    ],
    temperature: 0.2,
    top_p: 0.7,
    max_tokens: 512
  });

  return completion.choices[0].message.content;
}

module.exports = askAI;
