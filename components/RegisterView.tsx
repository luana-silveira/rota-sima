import React, { useState } from 'react';
import { Button } from './Button';
import { TripProfile, TripStatus } from '../types';
import { User, Briefcase, ChevronRight, Star, Clock, Check } from 'lucide-react';
import { supabase } from '../services/supabaseClient';
import { ADMIN_EMAIL, ADMIN_PASSWORD } from '../App';

interface RegisterViewProps {
  onNext: (profile: Partial<TripProfile>) => void;
  onAdminLogin: () => void;
}

export const RegisterView: React.FC<RegisterViewProps> = ({ onNext, onAdminLogin }) => {
  const [userType, setUserType] = useState<'CLIENT' | 'TEAM'>('CLIENT');

  // 👉 dados do cliente
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    duration: '',
    tripType: 'Lazer',
    tripFocus: 'Relaxamento',
    selectedPackage: 'Completo'
  });

  // 👉 dados do admin
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const saveProfileToSupabase = async () => {
    const { error } = await supabase
      .from('profiles')
      .insert([
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          destination: formData.destination,
          duration: formData.duration,
          tripType: formData.tripType,
          tripFocus: formData.tripFocus,
          selectedPackage: formData.selectedPackage,
          status: TripStatus.PENDING
        }
      ]);

    if (error) {
      console.error('Erro ao salvar no Supabase:', error);
      alert('Erro ao enviar seus dados. Tente novamente.');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 🔒 LOGIN DA EQUIPE
    if (userType === 'TEAM') {
      if (
        adminEmail === ADMIN_EMAIL &&
        adminPassword === ADMIN_PASSWORD
      ) {
        onAdminLogin();
      } else {
        alert('Acesso restrito. Credenciais inválidas.');
      }
      return;
    }

    // 👤 FLUXO DO CLIENTE
    const success = await saveProfileToSupabase();

    if (success) {
      onNext({
        ...formData,
        status: TripStatus.PENDING,
        id: Date.now().toString()
      });
    }
  };

  const pricingPackages = [
    { name: "Essencial", days: "3 dias", price: "R$ 120,00" },
    { name: "Completo", days: "5 a 7 dias", price: "R$ 180,00", featured: true },
    { name: "Premium", days: "7 a 10 dias", price: "R$ 250,00" },
    { name: "Personalizado", days: "+10 dias", price: "A combinar" }
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 flex items-center justify-center bg-paper">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">

        <div className="w-full md:w-3/5">
          <div className="flex border-b">
            <button
              onClick={() => setUserType('CLIENT')}
              className={`flex-1 py-4 ${userType === 'CLIENT'
                ? 'border-b-2 border-olive-dark text-olive-dark'
                : 'text-gray-400'}`}
            >
              <User className="inline w-4 h-4 mr-2" /> Sou Viajante
            </button>

            <button
              onClick={() => setUserType('TEAM')}
              className={`flex-1 py-4 ${userType === 'TEAM'
                ? 'border-b-2 border-olive-dark text-olive-dark'
                : 'text-gray-400'}`}
            >
              <Briefcase className="inline w-4 h-4 mr-2" /> Sou da Equipe
            </button>
          </div>

          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* 👤 CLIENTE */}
              {userType === 'CLIENT' ? (
                <>
                  <input name="name" required placeholder="Nome completo" onChange={handleChange} className="input" />
                  <div className="grid grid-cols-2 gap-4">
                    <input name="email" type="email" required placeholder="Email" onChange={handleChange} className="input" />
                    <input name="phone" required placeholder="WhatsApp" onChange={handleChange} className="input" />
                  </div>

                  <input name="destination" required placeholder="Destino" onChange={handleChange} className="input" />
                  <input name="duration" required placeholder="Duração da viagem" onChange={handleChange} className="input" />

                  <select name="tripType" onChange={handleChange} className="input">
                    <option>Lazer</option>
                    <option>Trabalho</option>
                    <option>Aventura</option>
                    <option>Família</option>
                    <option>Lua de Mel</option>
                  </select>

                  <select name="tripFocus" onChange={handleChange} className="input">
                    <option>Relaxamento</option>
                    <option>Gastronomia</option>
                    <option>Compras</option>
                    <option>Natureza</option>
                    <option>História</option>
                  </select>

                  {/* PACOTES */}
                  <div className="pt-4 border-t">
                    <label className="text-xs font-bold uppercase mb-2 block">
                      Escolha seu pacote
                    </label>
                    <div className="flex flex-col gap-3">
                      {pricingPackages.map(pkg => (
                        <label
                          key={pkg.name}
                          className={`p-4 border-2 rounded-xl cursor-pointer flex justify-between items-center ${
                            formData.selectedPackage === pkg.name
                              ? "border-olive bg-olive/10"
                              : "border-gray-200 hover:border-olive"
                          }`}
                        >
                          <input
                            type="radio"
                            name="selectedPackage"
                            value={pkg.name}
                            checked={formData.selectedPackage === pkg.name}
                            onChange={handleChange}
                            className="hidden"
                          />
                          <span className="font-semibold">{pkg.name} — {pkg.days}</span>
                          <span className="font-serif">{pkg.price}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <Button type="submit" className="w-full bg-olive-dark hover:bg-olive">
                    Ir para Questionário SIMA <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </>
              ) : (
                /* 🔒 EQUIPE */
                <>
                  <input
                    type="email"
                    placeholder="Email corporativo"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    className="input"
                    required
                  />
                  <input
                    type="password"
                    placeholder="Senha"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    className="input"
                    required
                  />
                  <Button type="submit">Entrar no Painel</Button>
                </>
              )}

            </form>
          </div>
        </div>

        {/* SIDE INFO */}
        <div className="hidden md:flex md:w-2/5 bg-olive-dark text-white p-8 flex-col justify-between">
          <h3 className="font-serif text-2xl font-bold">Por que Rota SIMA?</h3>
          <ul className="space-y-4 text-sm">
            <li><Star className="inline w-4 h-4 mr-2" /> Expertise humana + IA</li>
            <li><Clock className="inline w-4 h-4 mr-2" /> Economia de tempo</li>
            <li><Check className="inline w-4 h-4 mr-2" /> Revisão antes do pagamento</li>
          </ul>
        </div>

      </div>
    </div>
  );
};
