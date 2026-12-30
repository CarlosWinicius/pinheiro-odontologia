import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Instagram, 
  MapPin, 
  Sparkles, 
  Star, 
  Award,
  ChevronRight,
  Menu,
  X,
  Stethoscope,
  Smile,
  Zap,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import "@n8n/chat/style.css";
import { createChat } from "@n8n/chat";

// Import assets to ensure Vite processes them correctly
import portrait1 from "@assets/_MAC8708_2_1768438613434.jpg";
import portraitSerious from "@assets/_MAC8713_2_1768438613436.jpg";
import closeUp from "@assets/_MAC8779_1768438640197.jpg";

const IMAGES = {
  portrait1,
  portraitSerious,
  closeUp,
};

const SERVICES = {
  dental: [
    "Avaliação",
    "Restauração de dente",
    "Clareamento dental",
    "Coroa dentária",
    "Prótese total (superior ou inferior)",
    "Prótese parcial removível provisória",
    "Prótese parcial removível com grampos (PPR Esquelética)",
    "Extração do siso"
  ],
  orofacial: [
    "Botox (3 regiões)",
    "Preenchimento labial",
    "MD Codes (ácido hialurônico)",
    "Bioestimulador Radiesse (rosto todo)",
    "Fios de PDO (6 fios lisos)",
    "Microagulhamento (linhas, melasma, acne)",
    "Peeling químico facial (rejuvenescimento/clareamento)"
  ]
};

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const handleBooking = () => {
    window.open("https://bit.ly/atendimentomeiryanne", "_blank");
  };

  useEffect(() => {
    // @ts-ignore - createChat types might be outdated or missing in the package
    createChat({
      webhookUrl: 'https://n8n.atendai.tech/webhook/d06e5a01-d307-4142-8f53-c8e03a1ad071/chat',
      mode: 'window',
      showWelcomeScreen: false,
      initialMessages: [
        'Olá! 👋',
        'Sou o assistente virtual da Dra. Meiryanne. Como posso ajudá-la(o) hoje?'
      ],
      i18n: {
        en: {
          title: 'Assistente Dra. Meiryanne',
          subtitle: 'Estamos aqui para ajudar você 24/7',
          footer: '',
          getStarted: 'Nova Conversa',
          inputPlaceholder: 'Digite sua mensagem...',
          closeButtonTooltip: 'Fechar',
        },
      },
    });
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      <div id="n8n-chat"></div>
      {/* Navigation */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
          scrolled 
            ? "bg-white/90 backdrop-blur-md shadow-sm border-border/40 py-3" 
            : "bg-transparent border-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className={`font-serif text-xl md:text-2xl font-bold tracking-tight transition-colors duration-300 ${scrolled ? 'text-primary' : 'text-foreground'}`}>
              Dra. Meiryanne Pinheiro
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#about" className="hover:text-primary transition-colors text-foreground/80">Sobre</a>
            <a href="#services" className="hover:text-primary transition-colors text-foreground/80">Serviços</a>
            <a href="#locations" className="hover:text-primary transition-colors text-foreground/80">Atendimento</a>
            <Button onClick={handleBooking} variant="default" className="rounded-full px-6 font-medium bg-primary text-primary-foreground hover:bg-primary/90">
              Agendar Consulta
            </Button>
          </div>

          <button className="md:hidden" onClick={() => setMobileMenuOpen(true)}>
            <Menu className="w-6 h-6 text-foreground" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-background flex flex-col items-center justify-center gap-8 md:hidden"
          >
            <button onClick={() => setMobileMenuOpen(false)} className="absolute top-6 right-6 p-2 rounded-full hover:bg-secondary/20">
              <X className="w-8 h-8 text-foreground" />
            </button>
            <nav className="flex flex-col items-center gap-6">
              <a onClick={() => setMobileMenuOpen(false)} href="#about" className="text-3xl font-serif text-foreground hover:text-primary transition-colors">Sobre</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#services" className="text-3xl font-serif text-foreground hover:text-primary transition-colors">Serviços</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#locations" className="text-3xl font-serif text-foreground hover:text-primary transition-colors">Atendimento</a>
            </nav>
            <Button onClick={handleBooking} size="lg" className="rounded-full mt-8 px-8 py-6 text-lg">
              Agendar Agora
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex items-center pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-[#F9F7F5] -z-20" />
        <div className="absolute top-[-10%] right-[-5%] w-[60%] h-[120%] bg-[#F0EBE6] rounded-l-[100px] -z-10 hidden lg:block transform rotate-[-2deg]" />
        
        <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center h-full">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8 order-2 lg:order-1 pt-10 lg:pt-0"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-secondary/50 text-primary text-xs tracking-widest uppercase font-semibold shadow-sm">
              <Sparkles className="w-3 h-3" />
              Estética & Harmonização
            </div>
            
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-foreground tracking-tight">
              Harmonização <br className="hidden sm:block"/>
              <span className="italic font-light text-primary relative inline-block">
                sem exageros
                <svg className="absolute w-full h-2 sm:h-3 -bottom-1 left-0 text-secondary/60 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-md leading-relaxed font-light mx-auto lg:mx-0">
              Realce sua beleza natural com procedimentos personalizados e seguros. 
              Especialista em transformar sorrisos e faces com a sutileza que você merece.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5 pt-4">
              <Button onClick={handleBooking} size="lg" className="w-full sm:w-auto h-14 px-10 rounded-full text-base bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all hover:-translate-y-1">
                Agendar Avaliação
              </Button>
              <div className="flex items-center gap-4 px-4 py-2 border-l-0 sm:border-l-2 border-primary/20">
                <div className="text-center sm:text-left">
                  <p className="font-serif font-bold text-foreground text-lg">Dra. Meiryanne</p>
                  <p className="text-muted-foreground text-[10px] sm:text-xs uppercase tracking-wider">CRO 13043</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "circOut" }}
            className="relative order-1 lg:order-2 flex justify-center lg:justify-end h-full items-center"
          >
            <div className="relative w-full max-w-md lg:max-w-[500px] aspect-[3/4] rounded-[2rem] overflow-hidden shadow-2xl ring-1 ring-white/50">
              <img 
                src={IMAGES.portrait1} 
                alt="Dra. Meiryanne Pinheiro" 
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-[1.5s] ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
            </div>
            
            {/* Floating Card */}
            <motion.div 
              initial={{ opacity: 0, y: 40, x: -20 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="absolute bottom-10 -left-4 md:-left-12 bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-xl border border-white/40 max-w-[260px] hidden md:block"
            >
              <div className="flex gap-1 text-[#D4AF37] mb-3">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="font-serif italic text-foreground text-lg leading-snug">
                "O segredo da beleza é ser você mesma, em sua melhor versão."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="philosophy" className="py-32 bg-white relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">Nossa Filosofia</h2>
            <Separator className="w-24 h-1 bg-primary mx-auto rounded-full opacity-30" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="group p-8 space-y-5 rounded-3xl bg-[#FAF9F6] border border-transparent hover:border-primary/10 hover:shadow-lg transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center text-primary mb-2 group-hover:scale-110 transition-transform duration-500">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-2xl group-hover:text-primary transition-colors">Naturalidade</h3>
              <p className="text-muted-foreground leading-relaxed font-light">
                Resultados que respeitam sua anatomia e preservam sua identidade. A beleza está na sutileza dos detalhes, não na transformação radical.
              </p>
            </motion.div>

            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="group p-8 space-y-5 rounded-3xl bg-[#FAF9F6] border border-transparent hover:border-primary/10 hover:shadow-lg transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center text-primary mb-2 group-hover:scale-110 transition-transform duration-500">
                <Award className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-2xl group-hover:text-primary transition-colors">Segurança</h3>
              <p className="text-muted-foreground leading-relaxed font-light">
                Procedimentos realizados com técnica apurada, materiais premium de referência mundial e total biossegurança para sua tranquilidade.
              </p>
            </motion.div>

            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="group p-8 space-y-5 rounded-3xl bg-[#FAF9F6] border border-transparent hover:border-primary/10 hover:shadow-lg transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center text-primary mb-2 group-hover:scale-110 transition-transform duration-500">
                <Star className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-2xl group-hover:text-primary transition-colors">Autoestima</h3>
              <p className="text-muted-foreground leading-relaxed font-light">
                Mais que estética, promovemos bem-estar e confiança. O objetivo é que você se olhe no espelho e se sinta bem na sua própria pele.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 sm:py-32 bg-[#F9F7F5]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20">
            <Badge variant="outline" className="mb-4 border-primary text-primary font-bold px-4 py-1 rounded-full uppercase tracking-[0.2em] text-[10px]">Especialidades</Badge>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-6">Tratamentos & Procedimentos</h2>
            <p className="text-muted-foreground text-base sm:text-lg font-light">Oferecemos soluções completas em saúde bucal e estética facial, sempre com foco na harmonia e naturalidade.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Dental Treatments */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-6 sm:p-10 md:p-12 rounded-[2rem] sm:rounded-[2.5rem] shadow-xl border border-white/50 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-secondary/20 rounded-bl-full -z-0 transition-transform group-hover:scale-110" />
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6 sm:mb-8">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#F5F2EF] flex items-center justify-center text-primary">
                    <Stethoscope className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl">Odontologia</h3>
                </div>
                <div className="space-y-3 sm:space-y-4">
                  {SERVICES.dental.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 group/item">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-primary/40 mt-1 shrink-0 group-hover/item:text-primary transition-colors" />
                      <span className="text-muted-foreground font-light text-base sm:text-lg leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Orofacial Harmonization */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-6 sm:p-10 md:p-12 rounded-[2rem] sm:rounded-[2.5rem] shadow-xl border border-white/50 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-primary/5 rounded-bl-full -z-0 transition-transform group-hover:scale-110" />
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6 sm:mb-8">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-secondary flex items-center justify-center text-primary">
                    <Smile className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl">Harmonização</h3>
                </div>
                <div className="space-y-3 sm:space-y-4">
                  {SERVICES.orofacial.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 group/item">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-primary/40 mt-1 shrink-0 group-hover/item:text-primary transition-colors" />
                      <span className="text-muted-foreground font-light text-base sm:text-lg leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Featured Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mt-12 sm:mt-20 relative rounded-[2rem] sm:rounded-[3rem] overflow-hidden h-64 sm:h-96 shadow-2xl"
          >
            <img src={IMAGES.closeUp} alt="Detail" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center p-4">
              <div className="bg-white/90 backdrop-blur px-6 sm:px-8 py-4 sm:py-6 rounded-2xl text-center max-w-sm">
                <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-primary mx-auto mb-2" />
                <p className="font-serif text-lg sm:text-xl italic">"Realçando o que há de melhor em você."</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 overflow-hidden bg-[#F5F2EF]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/50">
                <img 
                  src={IMAGES.portraitSerious} 
                  alt="Dra. Meiryanne Pinheiro" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-12 -left-12 w-64 h-64 bg-white/40 rounded-full blur-3xl -z-10" />
              <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 space-y-8"
            >
              <div>
                <span className="text-primary uppercase tracking-widest text-xs font-bold mb-2 block">Conheça a especialista</span>
                <h2 className="font-serif text-4xl md:text-5xl mb-6 text-foreground">Dra. Meiryanne Pinheiro</h2>
                <div className="space-y-6 text-lg text-muted-foreground leading-relaxed font-light">
                  <p>
                    Cirurgiã-Dentista formada, dedicada apaixonadamente à arte da Harmonização Orofacial. 
                    Com um olhar clínico apurado e artístico, busca sempre o equilíbrio perfeito entre 
                    a estética e a função.
                  </p>
                  <p>
                    Sua filosofia de trabalho é pautada no conceito <strong className="text-primary font-medium">"Menos é Mais"</strong>, evitando 
                    exageros e focando em resultados que realçam a beleza natural de cada paciente.
                    O objetivo não é transformar você em outra pessoa, mas sim revelar a sua 
                    melhor versão, com elegância e sofisticação.
                  </p>
                  <p>
                    Atua com excelência em Arcoverde, Caruaru e Camaragibe, levando autoestima 
                    e confiança através de procedimentos minimamente invasivos e personalizados.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button onClick={handleBooking} variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white transition-all px-10 py-6 rounded-none uppercase tracking-widest text-xs font-bold shadow-sm hover:shadow-md">
                  Agendar com a Doutora
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section id="locations" className="py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto mb-16"
          >
            <span className="text-primary uppercase tracking-widest text-xs font-bold mb-3 block">Onde encontrar</span>
            <h2 className="font-serif text-4xl md:text-5xl mb-6 text-foreground">Locais de Atendimento</h2>
            <p className="text-muted-foreground text-lg font-light">
              Encontre o consultório mais próximo de você. Atendimento exclusivo com hora marcada.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {["Arcoverde", "Caruaru", "Camaragibe"].map((city, idx) => (
              <motion.div
                key={city}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="group h-full p-8 rounded-[2rem] bg-white border border-border/40 hover:border-primary/30 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col items-center text-center cursor-pointer" onClick={handleBooking}>
                  <div className="w-20 h-20 rounded-full bg-[#F5F2EF] group-hover:bg-primary/10 flex items-center justify-center text-primary mb-6 transition-colors duration-500">
                    <MapPin className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-3xl text-foreground mb-2 group-hover:text-primary transition-colors">{city}</h3>
                  <p className="text-sm text-muted-foreground uppercase tracking-widest font-medium mb-8">Pernambuco</p>
                  <Button 
                    variant="link" 
                    className="mt-auto text-primary p-0 h-auto font-medium group-hover:underline decoration-1 underline-offset-4"
                  >
                    Verificar disponibilidade <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-[#2A2624] text-[#F9F7F5] relative overflow-hidden">
        {/* Abstract Texture Overlay */}
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto space-y-10"
          >
            <h2 className="font-serif text-5xl md:text-7xl text-[#F9F7F5] leading-none">
              Sua melhor versão <br/> <span className="text-primary italic">começa aqui</span>
            </h2>
            <p className="text-[#F9F7F5]/60 text-lg md:text-xl font-light max-w-2xl mx-auto">
              Agende sua consulta e descubra como a harmonização orofacial pode transformar sua autoestima com elegância e naturalidade.
            </p>
            <Button 
              onClick={handleBooking} 
              size="lg" 
              className="bg-[#F9F7F5] text-[#2A2624] hover:bg-white hover:scale-105 transition-all duration-300 rounded-full px-12 h-16 text-lg font-medium shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]"
            >
              Falar no WhatsApp
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1F1C1A] text-white/40 py-16 border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col items-center md:items-start gap-3">
              <span className="font-serif text-3xl text-white tracking-wide">Dra. Meiryanne</span>
              <div className="flex items-center gap-2 text-white/50 bg-white/5 px-4 py-2 rounded-full">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <p className="text-xs tracking-wider uppercase font-medium">Cirurgiã-Dentista • CRO-PE 13043</p>
              </div>
            </div>
            
            <div className="flex gap-8">
              <a 
                href="https://www.instagram.com/drameiryannepinheiro/" 
                target="_blank" 
                rel="noreferrer"
                className="group flex items-center gap-3 hover:text-white transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                  <Instagram className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium">@drameiryannepinheiro</span>
              </a>
            </div>
          </div>
          <div className="mt-16 text-center text-xs border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; {new Date().getFullYear()} Dra. Meiryanne Pinheiro. Todos os direitos reservados.</p>
            <p className="text-white/20">Harmonização Facial com Excelência</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
