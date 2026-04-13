import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.REACT_APP_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

export async function extractFields(text: string) {
  const res = await openai.chat.completions.create({
    model: "gpt-4.1",
    messages: [
      {
        role: "system",
        content: `
        Extract all relevant financial and personal fields.
        Return JSON:
        {
          "fields": [{ "label": "", "value": "" }]
        }
        `,
      },
      {
        role: "user",
        content: text,
      },
    ],
  });

  return res.choices[0].message.content;
}


export async function normalizeData(fields: any) {
  const res = await openai.chat.completions.create({
    model: "gpt-4.1",
    messages: [
      {
        role: "system",
        content: `
        Normalize the following fields into a clean JSON object.
        Example keys: name, income, creditScore, loanAmount.
        `,
      },
      {
        role: "user",
        content: JSON.stringify(fields),
      },
    ],
  });

  return res.choices[0].message.content;
}


export async function askAI(question: string, context: any) {
  const res = await openai.chat.completions.create({
    model: "gpt-4.1",
    messages: [
      {
        role: "system",
        content: "Answer based only on provided client data.",
      },
      {
        role: "user",
        content: `
        Context:
        ${JSON.stringify(context)}

        Question:
        ${question}
        `,
      },
    ],
  });

  return res.choices[0].message.content;
}