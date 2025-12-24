import React from 'react';
import { Button } from './Button';
import { Features } from './Features';
import { AppView } from '../types';
import { Sparkles, BrainCircuit, Users, FileCheck, Presentation, CreditCard, Gift } from 'lucide-react';

interface HomeViewProps {
  onNavigate: (view: AppView) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative bg-olive-dark text-white pt-32 pb-32 px-4 overflow-hidden min-h-[85vh] flex items-center justify-center">
        {/* Background Effects */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-olive-light/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="flex justify-center mb-8">
            <span className="inline-flex items-center py-1.5 px-5 rounded-full bg-white/10 border border-white/20 text-olive-light text-sm font-semibold tracking-widest uppercase backdrop-blur-md shadow-lg">
              <Sparkles className="w-4 h-4 mr-2" />
              Experiência Premium
            </span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-serif font-bold mb-8 leading-tight tracking-tight">
            Seu destino, <br/>
            <span className="text-olive-light">do seu jeito.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto font-light mb-12 leading-relaxed opacity-90">
            A Rota SIMA une a excelência de nossos roteiristas especializados com o poder analítico da <strong className="text-white font-medium">IA SIMA</strong>. 
            Nós entendemos quem você é para criar a viagem que você merece.
          </p>

          <div className="flex justify-center">
            <Button 
              onClick={() => onNavigate(AppView.REGISTER)}
              className="text-xl px-12 py-5 bg-olive-dark text-white border-2 border-olive-light/30 hover:bg-[#3E562C] hover:scale-105 shadow-[0_0_40px_rgba(79,109,56,0.6)] transition-all duration-300 rounded-xl uppercase tracking-wide font-bold"
            >
              Planeje sua viagem
            </Button>
          </div>

          <div className="mt-20 flex flex-col md:flex-row justify-center items-center gap-10 text-sm text-gray-400 font-medium tracking-wide">
             <div className="flex items-center gap-3 bg-black/20 px-6 py-3 rounded-full backdrop-blur-sm">
                <BrainCircuit className="w-6 h-6 text-olive-light" />
                <span>Questionário Inteligente SIMA</span>
             </div>
             <div className="hidden md:block w-16 h-[2px] bg-gradient-to-r from-gray-600 to-transparent" />
             <div className="flex items-center gap-3 bg-black/20 px-6 py-3 rounded-full backdrop-blur-sm">
                <Users className="w-6 h-6 text-olive-light" />
                <span>Curadoria Humana</span>
             </div>
          </div>
        </div>
      </section>

      {/* Process Steps Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Como Funciona</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Do primeiro clique até o embarque, cuidamos de cada detalhe do seu planejamento.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-gray-100 -z-10 transform translate-y-4"></div>

            {[
              { icon: FileCheck, title: "1. Cadastro", desc: "Você preenche seu perfil e responde à IA." },
              { icon: Users, title: "2. Produção", desc: "Nossa equipe cria a 1ª versão do roteiro." },
              { icon: Users, title: "3. Contato", desc: "Agendamos uma reunião com você." },
              { icon: Presentation, title: "4. Apresentação", desc: "Mostramos o plano inicial." },
              { icon: BrainCircuit, title: "5. Ajustes", desc: "Refinamento feito na reunião de alinhamento." },
              { icon: Gift, title: "6. Entrega", desc: "Pagamento e recebimento do roteiro final." }
            ].map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 bg-paper rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-olive-dark group-hover:text-white transition-all duration-300 relative z-10 border border-gray-100">
                  <step.icon className="w-8 h-8 text-olive-dark group-hover:text-white" />
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-olive-light text-white text-xs font-bold rounded-full flex items-center justify-center border-2 border-white">
                    {idx + 1}
                  </div>
                </div>
                <h3 className="font-serif font-bold text-gray-900 text-lg mb-2">{step.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed px-2">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explanation Section */}
      <section className="pb-20 bg-paper pt-20">
         <Features />
      </section>
    </div>
  );
};