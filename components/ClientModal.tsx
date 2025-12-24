import React from "react";
import { X } from "lucide-react";
import { TripProfile, TripStatus, QuestionnaireAnswer } from "../types";

interface ClientModalProps {
  client: TripProfile & {
    questionnaireAnswers?: QuestionnaireAnswer[];
  };
  onClose: () => void;
}

export const ClientModal: React.FC<ClientModalProps> = ({ client, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl p-8 relative max-h-[90vh] overflow-y-auto">

        {/* Fechar */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-serif font-bold text-gray-900">
            {client.name}
          </h2>
          <p className="text-sm text-gray-500">
            {client.destination} • {client.duration}
          </p>
        </div>

        {/* Dados principais */}
        <div className="grid grid-cols-2 gap-4 text-sm mb-6">
          <p><strong>Email:</strong> {client.email}</p>
          <p><strong>Telefone:</strong> {client.phone}</p>
          <p><strong>Pacote:</strong> {client.selectedPackage}</p>
          <p><strong>Status:</strong> {client.status}</p>
        </div>

        <hr className="my-6" />

        {/* Questionário */}
        <h3 className="text-xl font-serif font-bold mb-4">
          Respostas do Questionário SIMA
        </h3>

        {client.questionnaireAnswers &&
        client.questionnaireAnswers.length > 0 ? (
          <div className="space-y-6">
            {client.questionnaireAnswers.map((item, index) => (
              <div
                key={index}
                className="p-4 bg-gray-50 rounded-xl border border-gray-200"
              >
                <p className="font-semibold text-olive-dark mb-2">
                  {item.question}
                </p>
                <p className="text-gray-700 whitespace-pre-line">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 italic">
            Nenhuma resposta registrada.
          </p>
        )}
      </div>
    </div>
  );
};
