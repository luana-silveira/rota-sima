import React, { useEffect, useState } from "react";
import { generateDiagnosticQuestions } from "../services/geminiService";
import { TripProfile } from "../types";
import { Button } from "./Button";

interface DiagnosticQuestionnaireProps {
  profile: TripProfile;
  onSubmit: (answers: Record<string, string>) => void;
}

export const DiagnosticQuestionnaire: React.FC<DiagnosticQuestionnaireProps> = ({
  profile,
  onSubmit,
}) => {
  const [questions, setQuestions] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadQuestions = async () => {
      setLoading(true);
      const result = await generateDiagnosticQuestions(profile);
      setQuestions(result);
      setLoading(false);
    };

    loadQuestions();
  }, [profile]);

  const handleChange = (question: string, value: string) => {
    setAnswers(prev => ({ ...prev, [question]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(answers);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        A SIMA está preparando suas perguntas...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper px-4 pt-24 pb-12 flex justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-8 space-y-6"
      >
        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900">
            Vamos personalizar sua viagem
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Suas respostas ajudam nossa equipe a criar um roteiro realmente sob
            medida.
          </p>
        </div>

        {questions.map((question) => (
          <div key={question} className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              {question}
            </label>
            <textarea
              required
              rows={3}
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-olive outline-none"
              placeholder="Escreva sua resposta aqui..."
              onChange={(e) => handleChange(question, e.target.value)}
            />
          </div>
        ))}

        <div className="pt-4">
          <Button type="submit" className="w-full bg-olive-dark hover:bg-olive">
            Enviar respostas para a SIMA
          </Button>
        </div>
      </form>
    </div>
  );
};
