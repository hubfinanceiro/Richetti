import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import heroImage from 'figma:asset/3edb07fa6c418934033407204b15a5a990c63a58.png';

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Soluções Contábeis de{' '}
                <span className="text-[#884b2c]">Excelência</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-600">
                Cuidamos da contabilidade da sua empresa para você focar no que realmente importa: o crescimento do seu negócio.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-[#143b4f] flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Atendimento personalizado e humanizado</span>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-[#143b4f] flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Tecnologia de ponta para gestão eficiente</span>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-[#143b4f] flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Mais de 12 anos de experiência no mercado</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToContact}
                className="bg-[#143b4f] text-white px-8 py-4 rounded-lg hover:bg-[#1e5266] transition-colors flex items-center justify-center space-x-2 group"
              >
                <span>Fale Conosco</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-[#143b4f] text-[#143b4f] px-8 py-4 rounded-lg hover:bg-[#143b4f] hover:text-white transition-all"
              >
                Nossos Serviços
              </button>
            </div>
          </div>

          {/* Right Column - Image/Illustration */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={heroImage}
                alt="Equipe de contabilidade"
                className="w-full h-auto"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl hidden lg:block">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-[#884b2c]/10 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-[#884b2c]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">100+</p>
                  <p className="text-sm text-gray-600">Clientes Satisfeitos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}