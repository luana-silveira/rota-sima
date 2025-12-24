import React, { useState } from 'react';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { RegisterView } from './components/RegisterView';
import { SuccessView } from './components/SuccessView';
import { AdminPanel } from './components/AdminPanel';
import { Footer } from './components/Footer';
import { DiagnosticQuestionnaire } from './components/DiagnosticQuestionnaire';

import { AppView, TripProfile } from './types';
import { supabase } from './services/supabaseClient';
import { saveQuestionnaireAnswers } from './services/answersService';

/* =====================================================
   🔒 Credenciais da equipe (fase de testes)
   ===================================================== */
export const ADMIN_EMAIL = "contatorotasima@gmail.com";
export const ADMIN_PASSWORD = "172816lkpl";

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);
  const [currentRegistration, setCurrentRegistration] =
    useState<Partial<TripProfile> | null>(null);

  const handleNavigate = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  // 👉 chamado ao finalizar o cadastro (RegisterView)
  const handleRegistrationNext = (profileData: Partial<TripProfile>) => {
    setCurrentRegistration(profileData);
    handleNavigate(AppView.QUESTIONNAIRE);
  };

  // 👉 chamado ao enviar o questionário
  const handleQuestionnaireSubmit = async (
    answers: Record<string, string>
  ) => {
    if (!currentRegistration) return;

    // 1️⃣ salvar perfil no Supabase (campo por campo)
    const { data, error } = await supabase
      .from('profiles')
      .insert([
        {
          name: currentRegistration.name,
          email: currentRegistration.email,
          phone: currentRegistration.phone,
          destination: currentRegistration.destination,
          duration: currentRegistration.duration,
          tripType: currentRegistration.tripType,
          tripFocus: currentRegistration.tripFocus,
          selectedPackage: currentRegistration.selectedPackage,
          status: 'PENDING',
        },
      ])
      .select('id')
      .single();

    if (error) {
      console.error('❌ Erro ao salvar perfil no Supabase:', error);
      alert('Erro ao salvar seus dados. Tente novamente.');
      return;
    }

    const profileId = data.id;

    // 2️⃣ salvar respostas do questionário
    const success = await saveQuestionnaireAnswers(profileId, answers);

    if (!success) {
      alert('Erro ao salvar respostas. Tente novamente.');
      return;
    }

    // 3️⃣ finalizar fluxo
    setCurrentRegistration(null);
    handleNavigate(AppView.SUCCESS);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-paper">
      <Header onNavigate={handleNavigate} currentView={currentView} />

      <main className="flex-grow">
        {currentView === AppView.HOME && (
          <HomeView onNavigate={handleNavigate} />
        )}

        {currentView === AppView.REGISTER && (
          <RegisterView
            onNext={handleRegistrationNext}
            onAdminLogin={() => handleNavigate(AppView.ADMIN_LOGIN)}
          />
        )}

        {/* 🔒 Agora NÃO há redirecionamento automático */}
        {currentView === AppView.ADMIN_LOGIN && (
          <AdminPanel />
        )}

        {currentView === AppView.QUESTIONNAIRE &&
          currentRegistration && (
            <DiagnosticQuestionnaire
              profile={currentRegistration as TripProfile}
              onSubmit={handleQuestionnaireSubmit}
            />
          )}

        {currentView === AppView.SUCCESS && (
          <SuccessView
            onGoHome={() => handleNavigate(AppView.HOME)}
          />
        )}
      </main>

      {currentView !== AppView.QUESTIONNAIRE &&
        currentView !== AppView.ADMIN_DASHBOARD && <Footer />}
    </div>
  );
}
