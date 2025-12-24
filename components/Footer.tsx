import React from 'react';
import { Map, Instagram, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Map className="w-6 h-6 text-olive-light" />
              <span className="text-xl font-serif font-bold">Rota SIMA</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Transformando sonhos em destinos. Planejamento inteligente para o viajante moderno.
            </p>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-4 text-olive-light">Navegação</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#hero" className="hover:text-white transition-colors">Início</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Vantagens</a></li>
              <li><a href="#planner" className="hover:text-white transition-colors">Planejador</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-4 text-olive-light">Contato</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center"><Mail className="w-4 h-4 mr-2"/> contato@rotasima.com</li>
              <li>Goiânia, GO - Brasil</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-4 text-olive-light">Social</h4>
            <div className="flex flex-col space-y-4">
              <a 
                href="https://instagram.com/rotasima__" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center group-hover:bg-olive transition-colors text-white">
                  <Instagram className="w-5 h-5" />
                </div>
                <span className="text-gray-400 group-hover:text-white transition-colors text-sm font-medium">@rotasima__</span>
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Rota SIMA. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};