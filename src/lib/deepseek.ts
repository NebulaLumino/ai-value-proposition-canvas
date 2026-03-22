import OpenAI from "openai";
const deepseek = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY });

export async function generateVPC(params: {
  customerSegment: string; jobs: string; pains: string; gains: string;
  productGains: string; painRelievers: string; gainCreators: string;
}): Promise<string> {
  const prompt = `You are an expert product strategist. Generate a complete Value Proposition Canvas for:

**Customer Segment:** ${params.customerSegment}
**Jobs to Be Done:** ${params.jobs}
**Pains:** ${params.pains}
**Gains:** ${params.gains}
**Your Product's Gains:** ${params.productGains}
**Pain Relievers:** ${params.painRelievers}
**Gain Creators:** ${params.gainCreators}

Generate a complete VPC with:
1. **Customer Profile** — jobs, pains (severity/size/frequency), gains (importance/likelihood)
2. **Value Map** — products/services, pain relievers, gain creators
3. **Fit Score** — 1-10 rating with rationale for each connection
4. **Desirability Score** — overall product-market fit from 1-10
5. **Fit Statement** — "For [customer] who want [job], our [product] helps them [gain] by [mechanism]"
6. **Gap Analysis** — which pains aren't relieved, which gains aren't created
7. **Next Steps** — validation experiments to confirm fit

Format as clean markdown with ## headers, tables where helpful, and bullet points.`;

  const response = await deepseek.chat.completions.create({
    model: "deepseek-chat", messages: [{ role: "user", content: prompt }],
    temperature: 0.7, max_tokens: 2500,
  });
  return response.choices[0].message.content ?? "No output generated.";
}
