import React from 'react';
import { Award, Target, Heart, Shield } from 'lucide-react';
import aboutImage from 'figma:asset/e5c1123fc05c7a0d0e58ea0a940cee5dce6ae71e.png';

const values = [
  {
    icon: Award,
    title: 'Excelência',
    description: 'Buscamos sempre a melhor solução para nossos clientes',
  },
  {
    icon: Target,
    title: 'Comprometimento',
    description: 'Dedicação total ao sucesso do seu negócio',
  },
  {
    icon: Heart,
    title: 'Ética',
    description: 'Transparência e honestidade em todas as relações',
  },
  {
    icon: Shield,
    title: 'Segurança',
    description: 'Proteção total das informações dos nossos clientes',
  },
];

export function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src={aboutImage}
                alt="Serviços de Contabilidade Profissional"
                className="w-full h-auto"
              />
            </div>
            {/* Stats Card */}
            <div className="absolute -bottom-6 -right-6 bg-[#884b2c] p-6 rounded-xl shadow-xl hidden sm:block">
              <div className="text-white">
                <p className="text-4xl font-bold">12+</p>
                <p className="text-white/80">Anos de Experiência</p>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-8 order-1 lg:order-2">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Sobre a Richetti Contabilidade
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Há mais de 12 anos no mercado, a Richetti Contabilidade é referência em serviços contábeis, oferecendo soluções personalizadas para empresas de diversos segmentos.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Nossa missão é simplificar a gestão contábil e fiscal dos nossos clientes, permitindo que foquem no crescimento de seus negócios com total tranquilidade e segurança.
              </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                Somos especialistas na área tributária, buscamos sempre o melhor enquadramento tributário para nossos clientes, com objetivo de reduzir impostos. Venha nos conhecer!
              </p>
            </div>

            {/* Values */}
            <div className="grid sm:grid-cols-2 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#143b4f]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-[#143b4f]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{value.title}</h3>
                      <p className="text-sm text-gray-600">{value.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}