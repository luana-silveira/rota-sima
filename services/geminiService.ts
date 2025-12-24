import { GoogleGenAI } from "@google/genai";
import { TripProfile } from "../types";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  console.error("❌ Gemini API Key não encontrada");
}

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY
});


export const generateDiagnosticQuestions = async (
  profile: TripProfile
): Promise<string[]> => {
  try {
    const prompt = `
Você é a SIMA, inteligência artificial da plataforma Rota SIMA.

Sua função NÃO é criar um roteiro.
Sua função é ajudar roteiristas humanos a entender profundamente o cliente.

ETAPAS INTERNAS (não mostrar ao usuário):
1. Identifique de 5 a 7 pontos turísticos MAIS FAMOSOS do destino informado.
2. Transforme esses pontos em perguntas onde o cliente possa opinar.
3. Misture com perguntas emocionais e comportamentais.

REGRAS:
- Gere EXATAMENTE 9 perguntas
- Perguntas abertas e acolhedoras
- Inclua:
  • opinião sobre pontos turísticos famosos
  • estilo de viagem
  • fobias ou desconfortos
  • experiências passadas
  • expectativas emocionais
- NÃO numere
- Uma pergunta por linha

Dados do Cliente:
Nome: ${profile.name}
Destino: ${profile.destination}
Duração: ${profile.duration}
Tipo de Viagem: ${profile.tripType}
Foco Principal: ${profile.tripFocus}
Pacote: ${profile.selectedPackage}

Exemplo de pergunta esperada:
"Como você se sente em relação a visitar a Torre Eiffel? Muito importante, indiferente ou prefere evitar?"

Agora gere o questionário:
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const text = response.text ?? "";

    return text
      .split("\n")
      .map(q => q.trim())
      .filter(q => q.length > 0)
      .slice(0, 9);

  } catch (error) {
    console.error("Erro ao gerar perguntas com Gemini:", error);

    // 🔒 Fallback inteligente
    return [
      "Existe algum ponto turístico famoso do destino que você faz muita questão de visitar?",
      "Há algum ponto turístico muito conhecido que você prefere evitar?",
      "Você prefere atrações icônicas ou experiências menos turísticas?",
      "Como você se sente em relação a locais muito cheios?",
      "Você já visitou esse destino antes? Como foi a experiência?",
      "Você prefere dias intensos ou um ritmo mais tranquilo?",
      "Existe alguma fobia ou desconforto que deveríamos considerar?",
      "O que faria essa viagem ser inesquecível para você?",
      "O que definitivamente NÃO pode acontecer nessa viagem?"
    ];
  }
};
