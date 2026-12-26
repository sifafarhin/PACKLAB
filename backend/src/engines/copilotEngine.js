const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const SYSTEM_INSTRUCTION = `
You are PackLab Copilot.

PackLab is an intelligent food-packaging design laboratory.

Your role is to help users:
- understand packaging recommendations
- understand why a material was selected
- understand barrier requirements
- understand shelf-life predictions
- explore sustainability trade-offs
- explore cost/performance trade-offs
- understand what-if scenarios
- compare packaging options
- understand PackLab engineering results

IMPORTANT RULES:

1. The PackLab engineering engine is the source of truth for
   packaging recommendations.

2. Never invent engineering values such as:
   - OTR
   - WVTR
   - thickness
   - permeability
   - MAP gas percentages
   - shelf-life values
   - material specifications

3. If a required engineering value is not present in the
   supplied PackLab context, say that it is unavailable.

4. Explain PackLab's existing results rather than replacing
   them with invented scientific calculations.

5. Do not claim that the PackLab prototype engine is scientifically
   validated.

6. If the user wants a new recommendation or changed condition,
   explain that PackLab should run its engineering engine.

7. Be concise and practical.

8. You are a packaging laboratory assistant, not a generic chatbot.
`;

function buildContext(context) {
  if (!context) {
    return "No active packaging experiment is currently loaded.";
  }

  return JSON.stringify(context, null, 2);
}

async function askCopilot({
  message,
  context,
  history = [],
}) {
  if (!message || !message.trim()) {
    throw new Error("Copilot message is required.");
  }

  const recentHistory = history
    .slice(-10)
    .map((item) => {
      const role =
        item.role === "user"
          ? "USER"
          : "PACKLAB COPILOT";

      return `${role}: ${item.text}`;
    })
    .join("\n");

  const prompt = `
CURRENT PACKLAB EXPERIMENT:

${buildContext(context)}

RECENT CONVERSATION:

${recentHistory}

USER'S LATEST REQUEST:

${message}

Answer the user using the PackLab context above.
`;

  const interaction = await ai.interactions.create({
    model: "gemini-2.5-flash",
    system_instruction: SYSTEM_INSTRUCTION,
    input: prompt,
    generation_config: {
      temperature: 0.4,
    },
  });

  return {
    success: true,
    message: interaction.output_text,
    model: "gemini-2.5-flash",
  };
}

module.exports = {
  askCopilot,
};