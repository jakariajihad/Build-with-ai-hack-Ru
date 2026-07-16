import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
import path from "path";

// Load environment variables supporting current working directory and parent folders
dotenv.config();
dotenv.config({ path: path.resolve(process.cwd(), "../.env") });

export async function analyzeStartupIdea(title, description) {
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set. Please define it in your .env file.");
  }
  
  const genAI = new GoogleGenerativeAI(apiKey);
  
  // Using gemini-3.5-flash which is supported in this environment
  const model = genAI.getGenerativeModel({
    model: "gemini-3.5-flash",
    generationConfig: {
      responseMimeType: "application/json",
    }
  });

  const prompt = `You are AegisMind, an AI Innovation Analyst, Startup Strategist, Patent Drafting Assistant, and Software Architect.

Analyze the following startup idea:
Title: "${title}"
Description: "${description}"

Generate:
1. Idea Summary
2. AI Estimated Uniqueness Score (0–100) with reasoning
3. Market Validation
4. Strengths
5. Weaknesses
6. Three Competitors with differentiation (Each competitor must have a name, type (Direct or Indirect), description, differentiation, and key advantages)
7. Preliminary Patent Abstract (A highly technical, concise summary of the novel system method, mechanisms, and utility)
8. Three Professional Patent Claims (Must be formal, legally compliant patent claims, e.g. "A method comprising...", "An interconnected computing layer utilizing cryptographic validation...", "A non-transitory system orchestrated by...")
9. Recommended Tech Stack (Must outline Frontend, Backend, Database, Cloud, Authentication, AI Integration, API Design, and Security suggestions)
10. Five-step MVP Architecture (Must trace data flow sequentially from UI to processing layer to storage/ledger)
11. Innovation Verdict (A professional summary verdict on innovation capability and next steps)

Return ONLY valid JSON matching this exact structure:
{
  "ideaSummary": "string",
  "uniquenessScore": 85,
  "uniquenessReasoning": "string",
  "innovationHighlights": ["string", "string", "string"],
  "noveltyAnalysis": "string",
  "differentiationSummary": "string",
  "marketValidation": "string",
  "strengths": ["string", "string", "string"],
  "weaknesses": ["string", "string", "string"],
  "competitors": [
    {
      "name": "string",
      "type": "Direct" or "Indirect",
      "description": "string",
      "differentiation": "string",
      "advantages": ["string", "string"]
    }
  ],
  "patentAbstract": "string",
  "patentClaims": [
    "Claim 1: ...",
    "Claim 2: ...",
    "Claim 3: ..."
  ],
  "techStack": {
    "frontend": ["string"],
    "backend": ["string"],
    "database": ["string"],
    "cloud": ["string"],
    "authentication": ["string"],
    "aiIntegration": ["string"],
    "apiDesign": ["string"],
    "security": ["string"]
  },
  "mvpArchitecture": [
    {
      "step": 1,
      "title": "string",
      "description": "string"
    }
  ],
  "innovationVerdict": "string"
}

Return ONLY valid JSON.
Do not include markdown codeblock tags (like \`\`\`json) or any explanations outside the JSON object. Just return the JSON object directly.`;

  const result = await model.generateContent(prompt);
  const responseText = result.response.text();
  
  // Clean text from any possible markdown wrapping if the model ignored responseMimeType instructions
  let cleanedText = responseText.trim();
  if (cleanedText.startsWith("```json")) {
    cleanedText = cleanedText.substring(7);
  }
  if (cleanedText.endsWith("```")) {
    cleanedText = cleanedText.substring(0, cleanedText.length - 3);
  }
  cleanedText = cleanedText.trim();

  try {
    return JSON.parse(cleanedText);
  } catch (error) {
    console.error("Failed to parse JSON response from Gemini API:", cleanedText);
    throw new Error("Invalid response format received from Gemini AI. Please try again.");
  }
}
