import { supabase } from "./supabaseClient";

export async function saveQuestionnaireAnswers(
  profileId: string,
  answers: Record<string, string>
): Promise<boolean> {
  const rows = Object.entries(answers).map(([question, answer]) => ({
    profile_id: profileId,
    question,
    answer,
  }));

  const { error } = await supabase
    .from("questionnaire_answers")
    .insert(rows);

  if (error) {
    console.error("❌ ERRO REAL DO SUPABASE AO SALVAR RESPOSTAS:", {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    });
    return false;
  }

  console.log("✅ Respostas salvas com sucesso:", rows);
  return true;
}
