const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY,
  baseURL: "https://integrate.api.nvidia.com/v1"
});

async function aiRecommend(studentData, domains) {

  const prompt = `
Student Profile:
Branch: ${studentData.branch}
Interests: ${studentData.interests.join(", ")}
Known Skills: ${studentData.knownCourses.join(", ")}

Available Domains:
${domains.map(d => `
Domain: ${d.name}
Description: ${d.description}
Skills: ${d.skills.join(", ")}
`).join("\n")}

Recommend the top 3 most suitable domains for the student.
Return only domain names.
`;

  const completion = await openai.chat.completions.create({
    model: "meta/llama-3.1-8b-instruct",
    messages: [
      { role: "system", content: "You are a career recommendation AI." },
      { role: "user", content: prompt }
    ],
    temperature: 0.3,
    max_tokens: 200
  });

  return completion.choices[0].message.content;
}

module.exports = aiRecommend;
