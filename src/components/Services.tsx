import React from 'react';
import {
  FileText,
  Calculator,
  TrendingUp,
  Users,
  Building2,
  ClipboardCheck,
} from 'lucide-react';

const services = [
  {
    icon: FileText,
    title: 'Contabilidade Geral',
    description: 'Escrituração contábil completa, balancetes mensais e demonstrações financeiras.',
  },
  {
    icon: Calculator,
    title: 'Assessoria Fiscal',
    description: 'Planejamento tributário e apuração de impostos para reduzir custos legalmente.',
  },
  {
    icon: TrendingUp,
    title: 'Consultoria Empresarial',
    description: 'Análises e relatórios gerenciais para tomada de decisões estratégicas.',
  },
  {
    icon: Users,
    title: 'Departamento Pessoal',
    description: 'Folha de pagamento, admissões, demissões e obrigações trabalhistas.',
  },
  {
    icon: Building2,
    title: 'Abertura de Empresas',
    description: 'Constituição de empresas com agilidade e toda documentação necessária.',
  },
  {
    icon: ClipboardCheck,
    title: 'Compliance',
    description: 'Garantimos que sua empresa esteja em conformidade com todas as obrigações legais.',
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Nossos Serviços
          </h2>
          <p className="text-lg text-gray-600">
            Oferecemos soluções completas em contabilidade para empresas de todos os portes e segmentos
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-xl hover:border-[#884b2c]/30 transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-[#143b4f]/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#143b4f] transition-colors">
                  <Icon className="w-7 h-7 text-[#143b4f] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-[#143b4f] to-[#1e5266] rounded-2xl p-8 sm:p-12 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Precisa de um serviço específico?
          </h3>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Entre em contato conosco e descubra como podemos ajudar sua empresa a crescer com segurança e eficiência
          </p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-[#143b4f] px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
          >
            Solicitar Orçamento
          </button>
        </div>
      </div>
    </section>
  );
}