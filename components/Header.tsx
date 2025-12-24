import React from 'react';
import { Map } from 'lucide-react';
import { AppView } from '../types';

interface HeaderProps {
  onNavigate: (view: AppView) => void;
  currentView: AppView;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, currentView }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-olive-dark shadow-md py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo - Click to go Home */}
        <button 
          onClick={() => onNavigate(AppView.HOME)}
          className="flex items-center space-x-2 text-white hover:opacity-90 transition-opacity"
        >
          <div className="bg-white p-2 rounded-full">
            <Map className="w-5 h-5 text-olive-dark" />
          </div>
          <div>
            <h1 className="text-xl font-serif font-bold tracking-wide">Rota SIMA</h1>
          </div>
        </button>

        {/* Nav */}
        <nav className="flex space-x-4">
          {currentView === AppView.HOME && (
            <button 
              onClick={() => onNavigate(AppView.REGISTER)}
              className="text-sm font-medium text-white bg-white/10 px-4 py-2 rounded-full hover:bg-white hover:text-olive-dark transition-all border border-white/20"
            >
              Área do Cliente
            </button>
          )}
          
          {currentView === AppView.ADMIN_DASHBOARD && (
             <button 
             onClick={() => onNavigate(AppView.HOME)}
             className="text-sm font-medium text-white/80 hover:text-white"
           >
             Sair
           </button>
          )}
        </nav>
      </div>
    </header>
  );
};