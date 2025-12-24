import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from './Button';
import { AppView } from '../types';

export const SuccessView: React.FC<{ onGoHome: () => void }> = ({ onGoHome }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-paper px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-10 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        
        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Sucesso!</h2>
        
        <p className="text-gray-600 mb-8 leading-relaxed">
          Seu roteiro foi enviado para a equipe <strong>Rota SIMA</strong>. 
          <br/><br/>
          Nossos roteiristas já receberam suas respostas e a análise da IA. Aguarde nosso contato via e-mail ou telefone em breve.
        </p>

        <Button onClick={onGoHome} variant="outline" className="w-full">
          Voltar ao Início
        </Button>
      </div>
    </div>
  );
};