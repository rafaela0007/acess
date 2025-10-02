import { Phone, FileText, DollarSign, CheckCircle, MessageCircle } from 'lucide-react';

function App() {
  const whatsappNumber = 'https://wa.me/5511961226067?text=Atendimento';

  const handleWhatsAppClick = () => {
    window.open(whatsappNumber, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <DollarSign className="w-8 h-8 text-emerald-600" />
          </div>
          <button
            onClick={handleWhatsAppClick}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2"
          >
            <Phone className="w-5 h-5" />
            Contato
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-slate-800 mb-6">
            Regularize suas Dívidas com Facilidade
          </h2>
          <p className="text-xl text-slate-600 mb-8">
            Especializada em renegociação de dívidas, emissão de 2ª via de boletos e soluções personalizadas para você sair do vermelho
          </p>
          <button
            onClick={handleWhatsAppClick}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Fale com um Especialista
          </button>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-center text-slate-800 mb-16">
            Nossos Serviços
          </h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Service 1 */}
            <div className="bg-gradient-to-br from-emerald-50 to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-2xl font-bold text-slate-800 mb-4">2ª Via de Boletos</h4>
              <p className="text-slate-600 mb-6">
                Emita a segunda via dos seus boletos de forma rápida e segura. Sem burocracia, sem complicação.
              </p>
              <button
                onClick={handleWhatsAppClick}
                className="text-emerald-600 font-semibold hover:text-emerald-700 transition-colors"
              >
                Solicitar agora →
              </button>
            </div>

            {/* Service 2 */}
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-2xl font-bold text-slate-800 mb-4">Renegociação de Dívidas</h4>
              <p className="text-slate-600 mb-6">
                Negocie suas dívidas com as melhores condições do mercado. Descontos especiais e parcelamento facilitado.
              </p>
              <button
                onClick={handleWhatsAppClick}
                className="text-blue-600 font-semibold hover:text-blue-700 transition-colors"
              >
                Renegociar agora →
              </button>
            </div>

            {/* Service 3 */}
            <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-2xl font-bold text-slate-800 mb-4">Assessoria Completa</h4>
              <p className="text-slate-600 mb-6">
                Acompanhamento personalizado do início ao fim. Nossa equipe te auxilia em todas as etapas.
              </p>
              <button
                onClick={handleWhatsAppClick}
                className="text-purple-600 font-semibold hover:text-purple-700 transition-colors"
              >
                Conhecer mais →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="relative rounded-xl overflow-hidden shadow-xl h-80">
            <img
              src="https://images.pexels.com/photos/6289052/pexels-photo-6289052.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt="Assessoria de cobrança profissional"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent flex items-end">
              <p className="text-white font-bold text-xl p-6">Atendimento Profissional</p>
            </div>
          </div>
          <div className="relative rounded-xl overflow-hidden shadow-xl h-80">
            <img
              src="https://images.pexels.com/photos/6863332/pexels-photo-6863332.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt="Renegociação de dívidas"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent flex items-end">
              <p className="text-white font-bold text-xl p-6">Soluções Personalizadas</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-slate-800 text-white py-20">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-center mb-16">Por Que Nos Escolher?</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="bg-emerald-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold mb-2">Atendimento Rápido</h4>
              <p className="text-slate-300">Resposta em minutos via WhatsApp</p>
            </div>
            <div className="text-center">
              <div className="bg-emerald-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold mb-2">Melhores Descontos</h4>
              <p className="text-slate-300">Negociamos as melhores condições</p>
            </div>
            <div className="text-center">
              <div className="bg-emerald-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold mb-2">Suporte Total</h4>
              <p className="text-slate-300">Acompanhamento completo do processo</p>
            </div>
            <div className="text-center">
              <div className="bg-emerald-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold mb-2">Sem Burocracia</h4>
              <p className="text-slate-300">Processo simples e descomplicado</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-2xl shadow-2xl p-12 text-center text-white">
          <h3 className="text-4xl font-bold mb-6">Pronto para Regularizar sua Situação?</h3>
          <p className="text-xl mb-8 text-emerald-50">
            Entre em contato agora mesmo e descubra como podemos te ajudar a sair das dívidas
          </p>
          <button
            onClick={handleWhatsAppClick}
            className="bg-white text-emerald-600 hover:bg-emerald-50 px-10 py-4 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Iniciar Atendimento no WhatsApp
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-slate-400">© 2025 - Todos os direitos reservados</p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <button
        onClick={handleWhatsAppClick}
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 z-50"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-8 h-8" />
      </button>
    </div>
  );
}

export default App;
