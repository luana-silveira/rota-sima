import React from 'react';
import { Compass, Clock, ShieldCheck } from 'lucide-react';

const FeatureCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
}> = ({ icon, title, description }) => (
  <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-b-4 border-olive-light group">
    <div className="w-14 h-14 bg-olive/10 rounded-full flex items-center justify-center text-olive-dark mb-6 group-hover:bg-olive-dark group-hover:text-white transition-colors duration-300">
      {icon}
    </div>
    <h3 className="text-xl font-serif font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed text-sm">
      {description}
    </p>
  </div>
);

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-paper relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-olive-light/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-olive/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-olive-dark font-semibold tracking-wider text-sm uppercase">Por que escolher o Rota SIMA?</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mt-2">
            Planejamento inteligente para<br />viagens inesquecíveis
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<Compass className="w-7 h-7" />}
            title="Roteiros Personalizados"
            description="Nossa IA analisa seu perfil para criar sugestões únicas que combinam com seu estilo, seja aventura ou relaxamento."
          />
          <FeatureCard 
            icon={<Clock className="w-7 h-7" />}
            title="Otimização de Tempo"
            description="Esqueça horas de pesquisa. Entregamos um plano completo em segundos, maximizando cada momento da sua viagem."
          />
          <FeatureCard 
            icon={<ShieldCheck className="w-7 h-7" />}
            title="Segurança e Confiança"
            description="Informações atualizadas e verificadas para que você viaje com tranquilidade, sabendo exatamente o que esperar."
          />
        </div>
      </div>
    </section>
  );
};