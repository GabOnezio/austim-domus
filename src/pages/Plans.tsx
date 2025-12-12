import React, { useState } from 'react';
import { Check, Star } from '@/components/Icons';

interface Plan {
  id: string;
  name: string;
  description: string;
  price: number;
  features: string[];
  highlight?: boolean;
}

export const Plans: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans: Plan[] = [
    {
      id: 'basic',
      name: 'Básico',
      description: 'Para iniciantes e avaliações ocasionais',
      price: 49,
      features: [
        'Até 5 avaliações por mês',
        'Método comparativo',
        'Suporte por email',
        'Exportação básica',
        'Acesso web e mobile'
      ]
    },
    {
      id: 'pro',
      name: 'Profissional',
      description: 'Para avaliadores profissionais',
      price: 99,
      features: [
        'Avaliações ilimitadas',
        'Todos os métodos avaliativos',
        'Suporte prioritário',
        'Exportação completa (PDF, Excel)',
        'Análise de mercado com IA',
        'Múltiplos cenários por imóvel',
        'Histórico completo'
      ],
      highlight: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'Para empresas e equipes',
      price: 199,
      features: [
        'Tudo do plano Profissional',
        'Múltiplos usuários',
        'Gestão de equipe',
        'API de integração',
        'Suporte dedicado',
        'Treinamento personalizado',
        'SLA garantido'
      ]
    }
  ];

  const handleSelectPlan = (planId: string) => {
    // Implementar integração com Stripe
    console.log(`Selecionado plano: ${planId}`);
    alert('Funcionalidade de pagamento em desenvolvimento. Em breve!');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Planos e Preços
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Escolha o plano ideal para suas necessidades de avaliação
        </p>
        
        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className={`text-lg ${billingCycle === 'monthly' ? 'text-gray-900 font-semibold' : 'text-gray-500'}`}>
            Mensal
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
            className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary-600 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
          <span className={`text-lg ${billingCycle === 'yearly' ? 'text-gray-900 font-semibold' : 'text-gray-500'}`}>
            Anual
            <span className="ml-2 text-sm text-green-600 font-medium">-20%</span>
          </span>
        </div>
      </div>

      {/* Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan) => {
          const discountedPrice = billingCycle === 'yearly' ? plan.price * 0.8 : plan.price;
          
          return (
            <div
              key={plan.id}
              className={`relative bg-white rounded-2xl shadow-lg border-2 transition-all duration-300 ${
                plan.highlight
                  ? 'border-primary-500 shadow-xl scale-105'
                  : 'border-gray-200 hover:border-primary-300'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 px-4 py-1 bg-primary-600 text-white text-sm font-semibold rounded-full">
                    <Star className="w-4 h-4" />
                    Mais Popular
                  </span>
                </div>
              )}
              
              <div className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-6">{plan.description}</p>
                  
                  <div className="mb-6">
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-4xl font-bold text-gray-900">
                        R$ {discountedPrice.toFixed(0)}
                      </span>
                      <span className="text-gray-500">
                        /{billingCycle === 'monthly' ? 'mês' : 'ano'}
                      </span>
                    </div>
                    {billingCycle === 'yearly' && (
                      <p className="text-sm text-green-600 mt-1">
                        Economia de R$ {(plan.price * 2.4).toFixed(0)} por ano
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <button
                  onClick={() => handleSelectPlan(plan.id)}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors duration-200 ${
                    plan.highlight
                      ? 'bg-primary-600 text-white hover:bg-primary-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Escolher Plano
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto mt-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          Perguntas Frequentes
        </h2>
        
        <div className="space-y-6">
          {[
            {
              question: 'Posso mudar de plano a qualquer momento?',
              answer: 'Sim, você pode fazer upgrade ou downgrade do seu plano a qualquer momento. As alterações são aplicadas imediatamente.'
            },
            {
              question: 'Há um período de teste gratuito?',
              answer: 'Sim, oferecemos 7 dias de teste gratuito para todos os planos. Você pode cancelar a qualquer momento durante o período de teste.'
            },
            {
              question: 'Como funciona a cobrança no plano anual?',
              answer: 'No plano anual você paga 12 meses com desconto de 20% à vista. É a melhor opção para economizar.'
            },
            {
              question: 'Posso cancelar minha assinatura?',
              answer: 'Sim, você pode cancelar sua assinatura a qualquer momento. O acesso continua até o final do período pago.'
            }
          ].map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.question}</h3>
              <p className="text-gray-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-600 rounded-2xl p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">
          Pronto para começar?
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Junte-se a milhares de avaliadores profissionais
        </p>
        <button
          onClick={() => handleSelectPlan('pro')}
          className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
        >
          Começar Avaliação Grátis
        </button>
      </div>
    </div>
  );
};
