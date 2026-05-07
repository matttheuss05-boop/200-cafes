import { useState } from "react";
import { 
  Plus, 
  Smile, 
  Zap, 
  Clock, 
  Check, 
  ChevronDown, 
  ShieldCheck, 
  Instagram, 
  Heart, 
  MessageCircle, 
  Send,
  Bookmark
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// --- Components ---

const FadeInWhenVisible = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

const Button = ({ children, className = "", onClick }: { children: React.ReactNode, className?: string, onClick?: () => void }) => (
  <motion.button 
    onClick={onClick}
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    animate={{ 
      boxShadow: ["0px 0px 0px rgba(46, 196, 81, 0)", "0px 0px 20px rgba(46, 196, 81, 0.4)", "0px 0px 0px rgba(46, 196, 81, 0)"] 
    }}
    transition={{ 
      duration: 2, 
      repeat: Infinity,
      ease: "easeInOut"
    }}
    className={`w-full py-4 rounded-xl font-black text-white text-xl shadow-lg cursor-pointer ${className}`}
  >
    {children}
  </motion.button>
);

const FeatureItem = ({ icon: Icon, title, subtitle, index }: { icon: any, title: string, subtitle: string, index: number }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="flex items-center gap-4 bg-site-bg/50 p-4 rounded-2xl border border-gray-100 shadow-sm"
  >
    <div className="w-12 h-12 flex items-center justify-center bg-forest text-site-bg rounded-xl shrink-0">
      <Icon size={24} />
    </div>
    <div>
      <h3 className="font-bold text-forest text-sm uppercase leading-tight font-sans">{title}</h3>
      <p className="text-[10px] text-gray-500 uppercase font-medium">{subtitle}</p>
    </div>
  </motion.div>
);

const RecipeCard = ({ img, title, time, calories, index }: { img: string, title: string, time?: string, calories?: string, index: number }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 relative group"
  >
    {calories && (
      <div className="absolute top-2 right-2 bg-forest/90 text-white text-[10px] px-2 py-1 rounded-full font-bold z-10">
        {calories}
      </div>
    )}
    <div className="aspect-[4/3] overflow-hidden">
      <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
    </div>
    <div className="p-4 text-center">
      <h4 className="font-extrabold text-forest text-xs uppercase mb-2 h-8 flex items-center justify-center leading-tight">
        {title}
      </h4>
      <div className="flex items-center justify-center gap-1 text-gray-500">
        <Clock size={12} strokeWidth={3} />
        <span className="text-[10px] font-bold uppercase">{time}</span>
      </div>
    </div>
  </motion.div>
);

const BonusCard = ({ img, number, title, originalPrice, freeText, index }: { img: string, number: number, title: string, originalPrice: string, freeText: string, index: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 relative group mb-4"
  >
    <div className="absolute top-0 left-0 bg-brand-yellow text-forest text-[8px] px-3 py-1 rounded-br-lg font-black uppercase z-10">
      BÔNUS #{number}
    </div>
    <div className="aspect-video overflow-hidden">
      <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
    </div>
    <div className="p-4 text-center">
      <h4 className="font-black text-forest text-xs uppercase mb-1 leading-tight">
        {title}
      </h4>
      <p className="text-[9px] font-bold text-gray-400 uppercase">
        VALOR: <span className="line-through text-red-400">{originalPrice}</span> | <span className="text-forest">HOJE: {freeText}</span>
      </p>
    </div>
  </motion.div>
);

const AccordionItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 last:border-none">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-4 flex items-center justify-between text-left group"
      >
        <span className="font-bold text-forest text-sm uppercase pr-4 group-hover:text-brand-green transition-colors">{question}</span>
        <ChevronDown size={20} className={`text-forest transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-sm text-gray-600 pb-4 leading-relaxed italic">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const scrollToCheckout = () => {
    document.getElementById("checkout")?.scrollIntoView({ behavior: "smooth" });
    // Track initiation of checkout
    if (typeof (window as any).fbq === 'function') {
      (window as any).fbq('track', 'InitiateCheckout');
    }
  };

  const handlePurchase = () => {
    // Redirecionamento para o checkout real
    window.location.href = "https://pay.cakto.com.br/vxco6d4_877417";
    if (typeof (window as any).fbq === 'function') {
      (window as any).fbq('track', 'InitiateCheckout');
    }
  };

  return (
    <div className="min-h-screen bg-site-bg flex justify-center selection:bg-brand-green selection:text-white">
      {/* Mobile-style container width restriction as per screenshot */}
      <main className="w-full sm:max-w-md shadow-2xl relative bg-white overflow-x-hidden">
        
        {/* Section 1: Hero */}
        <section className="bg-forest px-6 sm:px-8 py-10 sm:py-12 text-center rounded-b-[40px] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent)] pointer-events-none"></div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block bg-white/10 px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm border border-white/20"
          >
            <span className="text-white text-[10px] font-black uppercase tracking-widest italic">Vídeo Aulas Exclusivas</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white font-black text-2xl sm:text-3xl leading-none mb-4 italic uppercase tracking-tighter"
          >
            200 Cafés da Manhã <br />
            <span className="text-brand-yellow font-black">(Antipochete)</span> <br />
            Receitas em Vídeos
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white/80 text-xs font-semibold px-4 mb-8 leading-relaxed"
          >
            Desinche até <span className="text-brand-yellow font-black">10cm de barriga em 7 dias</span> com as receitas mais deliciosas do Brasil.
          </motion.p>

          {/* Hero Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-8 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10"
          >
            <img 
              src="https://i.postimg.cc/xCWYsv9q/7-6.webp" 
              alt="200 Cafés da Manhã Antipochete" 
              className="w-full h-auto object-cover" 
            />
          </motion.div>

          <Button onClick={scrollToCheckout} className="bg-brand-green uppercase italic text-lg tracking-tight px-8 py-5">
            Quero as receitas!
          </Button>
        </section>

        {/* Section 2: What you will receive */}
        <section className="px-6 sm:px-8 py-12 bg-site-bg">
          <FadeInWhenVisible>
            <h2 className="text-center font-black text-forest text-xl uppercase mb-8 tracking-tighter italic">
              O que você vai receber:
            </h2>
          </FadeInWhenVisible>

          <div className="space-y-3 mb-10">
            {[
              { icon: Plus, title: "Receitas de até 350 calorias", subtitle: "Ideal para déficit calórico" },
              { icon: Smile, title: "Controle do cortisol e insulina", subtitle: "Xô estresse e fome emocional" },
              { icon: Zap, title: "Proteínas e vitaminas essenciais", subtitle: "Energia o dia todo" },
              { icon: Clock, title: "Prontas em 10-15 minutos", subtitle: "Praticidade absoluta" },
              { icon: Check, title: "Passo a passo em vídeo aulas", subtitle: "Não tem como errar" }
            ].map((feature, i) => (
              <FeatureItem key={i} index={i} {...feature} />
            ))}
          </div>

          <FadeInWhenVisible delay={0.3}>
            <Button onClick={scrollToCheckout} className="bg-brand-green uppercase italic text-lg tracking-tight px-8 py-5">
              Quero meu acesso!
            </Button>
          </FadeInWhenVisible>
        </section>

        {/* Section 3: Specialist Intro */}
        <section className="bg-forest px-6 sm:px-8 py-12 text-center rounded-t-[40px] -mt-6 z-10 relative">
          <FadeInWhenVisible>
            <div className="w-[85%] mx-auto mb-8 relative rounded-2xl overflow-hidden aspect-[4/3] border-4 border-white/10 shadow-2xl bg-white/5">
              <img 
                src="https://i.postimg.cc/MZV86jW7/modelo-reduzida-768x512.webp" 
                alt="Nutricionista Maria Aguiar" 
                className="w-full h-full object-cover" 
              />
              <div className="absolute bottom-[-1px] right-0 bg-brand-yellow text-forest text-[10px] px-3 py-1 font-black uppercase rounded-tl-lg shadow-lg">
                Nutri Top 1
              </div>
            </div>

            <h2 className="text-white font-black text-xl uppercase leading-tight italic tracking-tighter mb-4">
              Feito pela Nutricionista <br />
              <span className="text-brand-yellow">Maria Aguiar</span>
            </h2>

            <p className="text-white/80 text-[10px] font-bold uppercase leading-relaxed max-w-[280px] mx-auto italic">
              Especialista em nutrição funcional, Maria desenvolveu o método Antipochete para ajudar mulheres a recuperarem a autoestima através da primeira refeição do dia.
            </p>
          </FadeInWhenVisible>
        </section>

        {/* Section 4: You will learn */}
        <section className="px-6 sm:px-8 py-12 bg-site-bg text-gray-500">
          <FadeInWhenVisible>
            <h2 className="text-center font-black text-forest text-xl uppercase mb-10 tracking-tighter italic">
              Você vai aprender:
            </h2>
          </FadeInWhenVisible>

          <div className="space-y-6">
            {[
              { calories: "195 CALORIAS", img: "https://i.postimg.cc/WpMQLL8v/530db24e-a46c-49f4-85b7-39a9aa50b6e2-xl.webp", title: "Café de Frigideira com Ovos e Frios", time: "10 MINUTOS" },
              { calories: "207 CALORIAS", img: "https://i.postimg.cc/BvLVmdbg/BAIXA-2.webp", title: "Pizza Rápida de Frigideira", time: "3 INGREDIENTES" },
              { calories: "183 CALORIAS", img: "https://i.postimg.cc/JhfdvPHf/fec84e0a9389fdc006a7dde8e0b3fee1-1.webp", title: "Panqueca Fit de Banana", time: "7 MINUTOS" },
              { calories: "125 CALORIAS", img: "https://i.postimg.cc/V6XH8nj1/SSP-2014-Ometele-de-frios-com-cebolinha-e-salsa-1-768x549.webp", title: "Omelete de Frios Tostada", time: "9 MINUTOS" },
              { calories: "120 CALORIAS", img: "https://i.postimg.cc/76SQk0gz/salada-de-frutas-no-pote-com-creme-de-leite-ninho-0-1-768x576.webp", title: "Salada de Frutas Digestivas", time: "6 FRUTAS" }
            ].map((recipe, i) => (
              <RecipeCard key={i} index={i} {...recipe} />
            ))}
          </div>

          <div className="text-center mt-12">
            <FadeInWhenVisible>
              <h3 className="font-black text-forest text-2xl uppercase italic mb-6 tracking-tighter">+ 200 OPÇÕES!</h3>
              <Button onClick={scrollToCheckout} className="bg-brand-green uppercase italic text-lg tracking-tight px-8 py-5">
                Quero todas as receitas!
              </Button>
            </FadeInWhenVisible>
          </div>
        </section>

        {/* Section 5: Bonuses */}
        <section className="px-6 sm:px-8 py-12 bg-site-bg">
          <FadeInWhenVisible>
            <div className="bg-white/50 border border-brand-yellow/30 p-4 rounded-3xl mb-10">
              <h2 className="text-center font-black text-forest text-xl uppercase italic tracking-tighter mb-2 leading-none">
                Bônus Exclusivos
              </h2>
              <p className="text-center font-black text-forest text-base uppercase italic tracking-tighter">(Só Hoje)</p>
            </div>
          </FadeInWhenVisible>

          <div className="space-y-4">
            {[
              { number: 1, title: "200 Sobremesas Zero Açúcar", originalPrice: "R$29,00", freeText: "GRÁTIS", img: "https://i.postimg.cc/prXQ6FC0/maxresdefault-768x432.webp" },
              { number: 2, title: "30 Marmitas Fit P/ Congelar", originalPrice: "R$15,00", freeText: "GRÁTIS", img: "https://i.postimg.cc/L56kb1v9/maxresdefault-1-768x432.webp" },
              { number: 3, title: "60 Sucos Detox", originalPrice: "R$20,00", freeText: "GRÁTIS", img: "https://i.postimg.cc/Zn7Pt5Dq/receita-de-suco-detox-768x509.webp" }
            ].map((bonus, i) => (
              <BonusCard key={i} index={i} {...bonus} />
            ))}
          </div>
        </section>

        {/* Section 6: Testimonials */}
        <section className="px-6 sm:px-8 py-12 bg-white">
          <FadeInWhenVisible>
            <h2 className="text-center font-black text-forest text-xl uppercase mb-8 tracking-tighter italic">Quem já adquiriu recomenda:</h2>
            
            <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-100">
              <img 
                src="https://i.postimg.cc/1RCDz4Jr/01-1-e1753280607389.webp" 
                alt="Depoimentos Instagram" 
                className="w-full h-auto" 
              />
            </div>
          </FadeInWhenVisible>
        </section>

        {/* Section 7: Pricing / Checkout */}
        <section id="checkout" className="px-6 sm:px-8 py-16 bg-site-bg">
          <FadeInWhenVisible>
            <div className="bg-forest rounded-[50px] p-8 text-center text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent)] pointer-events-none"></div>
              
              <div className="mb-8 transform rotate-[-2deg]">
                <img src="https://i.postimg.cc/8P7MfD0x/CAFE-REDUZIDO-e1748267965918-768x717.png" alt="Mockup App" className="w-full max-w-[280px] mx-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]" />
              </div>

              <h3 className="font-black text-2xl uppercase tracking-tighter italic mb-2">200 Cafés da Manhã</h3>
              <h3 className="font-black text-2xl uppercase tracking-tighter italic mb-2 text-brand-yellow">(Antipochete)®</h3>
              <p className="text-[10px] font-semibold text-white/60 mb-6 uppercase tracking-widest tracking-tighter">o método número 1 do brasil</p>

              <div className="space-y-1 mb-8">
                <p className="text-lg font-bold text-white/50 line-through tracking-wider">De R$129,00</p>
                <p className="text-sm font-black uppercase tracking-tight text-white/80">Por apenas</p>
                <p className="text-5xl font-black text-brand-yellow drop-shadow-sm tracking-tighter italic">R$29,90</p>
                <p className="text-[10px] font-bold text-white/50 uppercase">À vista ou em até 3x</p>
              </div>

              <Button onClick={handlePurchase} className="bg-brand-green py-6 text-2xl px-4 italic tracking-tight mb-6">
                COMPRAR AGORA!
              </Button>

              <div className="flex items-center justify-center gap-2 text-white/60 font-bold uppercase text-[9px]">
                <ShieldCheck size={14} className="text-brand-green" />
                <span>Compra 100% segura</span>
              </div>
            </div>
          </FadeInWhenVisible>
        </section>

        {/* Section 8: Guarantee */}
        <section className="px-6 sm:px-8 py-12 bg-site-bg">
          <FadeInWhenVisible>
            <div className="bg-white border-2 border-forest rounded-3xl p-8 text-center relative overflow-hidden">
              <div className="absolute top-[-20px] left-1/2 -translate-x-1/2 w-16 h-16 bg-brand-yellow rounded-full flex items-center justify-center border-4 border-site-bg">
                <ShieldCheck size={32} className="text-forest" />
              </div>
              
              <h2 className="mt-6 font-black text-forest text-xl uppercase mb-4 italic tracking-tighter">7 dias de garantia incondicional</h2>
              <p className="text-[9px] text-gray-500 font-bold uppercase leading-relaxed tracking-tight italic">
                Teste o método por uma semana completa. Se não tiver resultados ou não gostar das receitas, basta um e-mail para receber 100% do seu dinheiro de volta. Sem perguntas!
              </p>
            </div>
          </FadeInWhenVisible>
        </section>

        {/* Section 9: FAQ */}
        <section className="px-6 sm:px-10 py-12 bg-white rounded-t-[40px]">
          <FadeInWhenVisible>
            <h2 className="text-center font-black text-forest text-xl uppercase mb-10 tracking-tighter italic underline decoration-brand-yellow underline-offset-8">Dúvidas Frequentes</h2>

            <div className="space-y-2 text-gray-500">
              <AccordionItem 
                question="As receitas têm mesmo sabor de verdade?" 
                answer="Com certeza! Maria priorizou ingredientes naturais que garantem um sabor incrível, fugindo daquelas 'comidas de dieta' sem graça."
              />
              <AccordionItem 
                question="São receitas saudáveis?" 
                answer="Sim, todas foram balanceadas por nutricionista para garantir déficit calórico e nutrição máxima ao mesmo tempo."
              />
              <AccordionItem 
                question="Preciso saber cozinhar para aproveitar?" 
                answer="Não! Os vídeos são extremamente didáticos e as receitas foram pensadas para quem tem zero experiência na cozinha."
              />
              <AccordionItem 
                question="As receitas são fáceis de fazer?" 
                answer="Sim, a maioria leva menos de 15 minutos e usa ingredientes que você já tem na sua geladeira."
              />
            </div>
          </FadeInWhenVisible>
        </section>

        {/* Section 10: Footer */}
        <footer className="px-6 sm:px-10 py-12 bg-site-bg text-center">
            <div className="flex justify-center gap-6 mb-6">
                <a href="#" className="text-[10px] font-black text-forest/70 uppercase tracking-tighter">Políticas de Privacidade</a>
                <a href="#" className="text-[10px] font-black text-forest/70 uppercase tracking-tighter">Termos de Uso</a>
            </div>
            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-2">© 2024 Antipochete - Todos os Direitos Reservados</p>
            <p className="text-[8px] font-bold text-gray-400 uppercase tracking-tighter max-w-[240px] mx-auto">Este site não é afiliado ao Facebook ou Google.</p>
        </footer>

      </main>
    </div>
  );
}
