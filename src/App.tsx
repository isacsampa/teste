// @ts-nocheck
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Heart, 
  Settings, 
  Calendar, 
  Image as ImageIcon, 
  BookOpen, 
  MessageSquare,
  Sparkles,
  ChevronUp,
  Plus,
  Trash2
} from "lucide-react";

import { AppConfig, TimelineEvent, MemoryPhoto } from "./types";
import Countdown from "./components/Countdown";
import Timeline from "./components/Timeline";
import Gallery from "./components/Gallery";
import Letter from "./components/Letter";
import MusicPlayer from "./components/MusicPlayer";
import ConfigModal from "./components/ConfigModal";

// Default application values matching user prompts and reference mockups
const DEFAULT_CONFIG: AppConfig = {
  partnerAName: "Você",
  partnerBName: "Meu Amor",
  startDate: "2024-05-27", // May 27th, 2024 (Counts to precisely 2 years as of May 27, 2026!)
  songTitle: "Nossa Canção",
  songArtist: "Dois Anos de Nós",
  songUrl: "https://docs.google.com/uc?export=download&id=12iVi3wL_rXZM_qvuRC9TgeESBdJsRDjo",
  letterText: `Dizem que o tempo voa quando estamos nos divertindo, mas com você, o tempo parece pausar o suficiente para eu memorizar o seu belo sorriso.\n\nObrigado por dois anos incríveis de paciência, risadas espontâneas e apoio incondicional. Você é minha paz no meio do caos, meu olá favorito e minha despedida mais difícil. Um brinde a todas as memórias doces que já construímos lado a lado, e às infinitas que ainda nos aguardam nesta linda história de amor.`,
  letterSignature: "Para Todo Sempre Seu.",
};

const DEFAULT_EVENTS: TimelineEvent[] = [
  {
    id: "event-1",
    date: "14 de Outubro de 2022",
    title: "O Dia em que nos Conhecemos",
    description: "Café derramado, olhares cruzados e uma daquelas conversas leves que parecem não ter fim. Foi ali que tudo começou de forma inesperada.",
    icon: "cafe",
    tag: "O PRIMEIRO OLHAR"
  },
  {
    id: "event-2",
    date: "14 de Fevereiro de 2023",
    title: "Nossa Primeira Viagem Juntos",
    description: "Nos perdendo por ruas desconhecidas, rindo das direções erradas e nos descobrindo ainda mais cúmplices no calor de uma cidade nova.",
    icon: "flight",
    tag: "A AVENTURA"
  },
  {
    id: "event-3",
    date: "12 de Junho de 2023",
    title: "O Pedido de Namoro Oficial",
    description: "Uma noite estrelada, corações sincronizados e a resposta mais linda que eu poderia ouvir: o início oficial de um compromisso eterno.",
    icon: "heart",
    tag: "O 'SIM' OFICIAL"
  },
  {
    id: "event-4",
    date: "27 de Maio de 2024",
    title: "Nosso Primeiro Ano de Parceria",
    description: "Um ano inteiro provando que a felicidade mora nos pequenos momentos diários: cozinhar juntos, planejar sonhos e dormir abraçados.",
    icon: "gift",
    tag: "365 DIAS DE CUIDADO"
  },
  {
    id: "event-5",
    date: "27 de Maio de 2026 (Hoje!)",
    title: "Celebrando Dois Anos de História",
    description: "Hoje comemoramos o marco da nossa linda jornada de descobrimentos, carinho inesgotável e superação mútua. Te amo mais hoje do que ontem.",
    icon: "calendar",
    tag: "NOSSO ANIVERSÁRIO"
  }
];

const DEFAULT_PHOTOS: MemoryPhoto[] = [
  {
    id: "photo-1",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6DVRnmHTCOZt0guEn8aOR6xrlf5-_6vzNiftlaiJIANZ4JRPMFTEfvRJsoDyB75aQ8MRI7cEPPHjVNUClw9nygInuyfnVC1MV_PHcTlTpj1UyZ1TzuACff5TFI6799C9AKCmj6oT-TixoIdWj8arSzig6QOapG5JMD0pD5QSTTyETu0EuDBTBGphi97CaHCfxzW5Sl_ze0B20gYGlqjRgPQQ1NeBiPXtrHoRVJPXXc72PA2T4JTWR68tk6eO4SO3WeF4G7xx34HY",
    title: "Muitas Risadas Juntos",
    description: "A leveza de um riso provocado sem querer na calmaria da tarde.",
    tag: "Verão '23"
  },
  {
    id: "photo-2",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkE7JsgT76yEfVkxCjeow73zUwczKUS0lW20rwaTGBSyT4ip3xxHtVWxxUqVU2YtNiQb351eMAkVTDZzBGpkrcJpww2ejy1_pURMdy9P7F4EMbQWWdFScpnJg3QHqW_XY-wCb9MjdaG3ROUNJaqHhcJ4dK2zHcbV2P24YWGtSDQr6o-X5frPqU99cmTO_wMDlpf9wRCorm6u-VS_Xr0genjeYP7XZankQNXj-PTi_-Cs4o3VUaCWeghAYRS2TaMQ22F3OIQsS7ZA8",
    title: "Segurança de Estar Perto",
    description: "A ternura que reside no pulsar de duas mãos entrelaçadas.",
    tag: "Sempre"
  },
  {
    id: "photo-3",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_AFSRXXNA1wN39La2rg3zKlFNFcmmKlbr8uCIpihC0efZMV3hPbQZTNCBIkTG5eg5QIVjklPc30W0ZIsSTz0JCs6v7ewD6XtZqpXADZJgvlltNeONQkmTwhdr0pLcs4e0-imDkRyepJl6UjT8aSUe1PP-FggbGECb2ygKkgXZ-EU56UN6boc6DcUziNmILelcdhqFL-PlHiSdtAOvOyHbuyIntxI5jLtdJwoTwJfq07vuzFBEcK_-KGqevY3RPJ2hhen3365MAC0",
    title: "Caminhadas ao Entardecer",
    description: "A luz âmbar nos acompanhando sob a brisa fresca da cidade.",
    tag: "Passeios"
  }
];

interface LoveMessage {
  id: string;
  author: string;
  text: string;
  timestamp: string;
}

export default function App() {
  const [config, setConfig] = useState<AppConfig>(DEFAULT_CONFIG);
  const [messages, setMessages] = useState<LoveMessage[]>([]);
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // New Note state
  const [newNoteAuthor, setNewNoteAuthor] = useState("");
  const [newNoteText, setNewNoteText] = useState("");

  // Load state from localStorage on startup
  useEffect(() => {
    try {
      const savedConfig = localStorage.getItem("dois_anos_nativ_config");
      if (savedConfig) {
        const parsedConfig = JSON.parse(savedConfig) as AppConfig;
        parsedConfig.songUrl = DEFAULT_CONFIG.songUrl;
        setConfig(parsedConfig);
      }
      
      const savedMessages = localStorage.getItem("dois_anos_nativ_messages");
      if (savedMessages) {
        setMessages(JSON.parse(savedMessages));
      } else {
        // Initial setup default love messages
        const defaults: LoveMessage[] = [
          {
            id: "msg-1",
            author: "Você",
            text: "Dois anos se passaram num piscar de olhos. Sou tão feliz com a gente!",
            timestamp: "27/05/2026, 10:00"
          },
          {
            id: "msg-2",
            author: "Meu Amor",
            text: "O melhor abraço do mundo é o seu. Feliz aniversário para nós!",
            timestamp: "27/05/2026, 10:15"
          }
        ];
        setMessages(defaults);
        localStorage.setItem("dois_anos_nativ_messages", JSON.stringify(defaults));
      }
    } catch (e) {
      console.error(e);
    }

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Save Config handler
  const handleSaveConfig = (newConfig: AppConfig) => {
    setConfig(newConfig);
    localStorage.setItem("dois_anos_nativ_config", JSON.stringify(newConfig));
  };

  // Reset Config handler
  const handleResetConfig = () => {
    if (window.confirm("Deseja restaurar as configurações originais?")) {
      setConfig(DEFAULT_CONFIG);
      localStorage.setItem("dois_anos_nativ_config", JSON.stringify(DEFAULT_CONFIG));
    }
  };

  // Love wall note handlers
  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteAuthor.trim() || !newNoteText.trim()) return;

    const formattedTime = new Date().toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });

    const newMessage: LoveMessage = {
      id: `msg-${Date.now()}`,
      author: newNoteAuthor.trim(),
      text: newNoteText.trim(),
      timestamp: formattedTime
    };

    const updated = [newMessage, ...messages];
    setMessages(updated);
    localStorage.setItem("dois_anos_nativ_messages", JSON.stringify(updated));
    
    // reset form fields
    setNewNoteAuthor("");
    setNewNoteText("");
  };

  const handleDeleteNote = (id: string) => {
    const updated = messages.filter((msg) => msg.id !== id);
    setMessages(updated);
    localStorage.setItem("dois_anos_nativ_messages", JSON.stringify(updated));
  };

  const scrollToSection = (id: string) => {
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-[#FFF9F9] min-h-screen text-gray-800 transition-colors duration-500 pb-36 font-sans">
      
      {/* Decorative Hearts floating on the screen corners */}
      <div className="fixed top-24 left-6 text-rose-blush/30 pointer-events-none hover:scale-110 transition-transform hidden xl:block select-none">
        <Heart className="w-14 h-14 fill-current animate-float" />
      </div>
      <div className="fixed bottom-36 left-8 text-rose-blush/30 pointer-events-none hover:scale-110 transition-transform hidden xl:block select-none" style={{ animationDelay: "2s" }}>
        <Heart className="w-10 h-10 fill-current animate-pulse-slow" />
      </div>
      <div className="fixed top-48 right-12 text-rose-blush/30 pointer-events-none hover:scale-110 transition-transform hidden xl:block select-none" style={{ animationDelay: "1s" }}>
        <Heart className="w-12 h-12 fill-current animate-float" />
      </div>

      {/* Floating navigation header */}
      <header className="sticky top-0 bg-[#FFF9F9]/80 backdrop-blur-md z-99 flex items-center justify-between px-6 py-4 max-w-6xl mx-auto border-b border-rose-blush/30">
        <div className="flex items-center gap-1.5 cursor-pointer" onClick={scrollToTop}>
          <span className="font-serif text-xl sm:text-2xl font-bold text-burgundy tracking-tight hover:opacity-85 transition-opacity">
            Dois Anos de Nós
          </span>
          <Heart className="w-4 h-4 fill-burgundy text-burgundy animate-pulse" />
        </div>

        {/* Action controls & Nav links */}
        <div className="flex items-center gap-4 sm:gap-6">
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold tracking-wide text-gray-500 uppercase">
            <button onClick={() => scrollToSection("countdown")} className="hover:text-burgundy transition-colors uppercase">Contador</button>
            <button onClick={() => scrollToSection("timeline")} className="hover:text-burgundy transition-colors uppercase">Jornada</button>
            <button onClick={() => scrollToSection("gallery")} className="hover:text-burgundy transition-colors uppercase">Memórias</button>
            <button onClick={() => scrollToSection("letter")} className="hover:text-burgundy transition-colors uppercase">Carta</button>
            <button onClick={() => scrollToSection("lovewall")} className="hover:text-burgundy transition-colors uppercase">Mural</button>
          </nav>
          
          <button 
            onClick={() => setIsConfigOpen(true)}
            className="p-2 sm:p-2.5 bg-cozy-pink text-burgundy border border-rose-blush/60 rounded-full hover:bg-rose-blush transition-all duration-300 active:scale-95 flex items-center justify-center gap-1.5 shadow-xs"
            title="Personalizar espaço"
          >
            <Settings className="w-4.5 h-4.5" />
            <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider">Personalizar</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-5 sm:px-6 mt-6 sm:mt-12 space-y-16 sm:space-y-24">
        
        {/* HERO BANNER SECTION */}
        <section id="countdown" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-4 sm:pt-6">
          
          <div className="lg:col-span-6 flex flex-col items-start gap-4 sm:gap-6 text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-burgundy/10 text-burgundy rounded-full text-xs font-bold uppercase tracking-widest leading-none">
              <Sparkles className="w-3.5 h-3.5" />
              Nossa Data Especial: {new Date(config.startDate + "T00:00:00").toLocaleDateString("pt-BR", { day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-burgundy tracking-tight leading-tight select-none">
              Dois Anos de Nós
            </h1>
            
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-sans max-w-lg">
              Comemore com carinho cada sorriso, cada abraço acolhedor e cada pedaço de felicidade que construímos juntos nesta nossa linda e romântica jornada de dois anos de carinho mútuo.
            </p>

            {/* Countdown widget */}
            <div className="w-full pt-2">
              <Countdown startDateStr={config.startDate} />
            </div>
          </div>

          {/* Majestic Hero Cover Photo */}
          <div className="lg:col-span-6 order-1 lg:order-2 w-full relative">
            <div className="absolute -inset-2 bg-gradient-to-r from-rose-blush/20 to-burgundy/5 rounded-[28px] blur-2xl -z-10 animate-pulse-slow"></div>
            <div className="rounded-[24px] overflow-hidden bg-cream border border-rose-blush/30 tinted-shadow-lg p-3 group transition-transform duration-500 hover:scale-[1.01]">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUVrc3x2fAMAvyo1SXufYYkyD-1D0wfPIvlGmlHnwpPpBH5tDJsNLF3BNy1j1zsE-i39WeDYL1PplWdxCguPmC4HSu4AltfPhrTXaNgC9zGRDaAgWEkbfEODaG2VkY13vxzHJndMtZWjvJlAlDw-WsvrqfDZnC_aPcZPZWS-BWTXTOqH6Fu_jmgrrIb_IrPwP1j_tremVLRPN7FvOCCda677x4At62QG6rs4aqm11V4vScJakyDbGgr6Pk4C7Gutg41MJmvEnqzZE" 
                alt="Dois Anos de Nós" 
                referrerPolicy="no-referrer"
                loading="high"
                className="w-full h-[320px] sm:h-[420px] lg:h-[480px] object-cover rounded-xl transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div className="text-center text-xs text-rose-gold uppercase tracking-widest mt-3.5 font-bold">
                ❤ {config.partnerAName} &amp; {config.partnerBName} — Desde de {new Date(config.startDate + "T00:00:00").getFullYear()}
              </div>
            </div>
          </div>
        </section>

        {/* TIMELINE SECTION */}
        <section id="timeline" className="scroll-mt-12 space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-xs font-semibold text-rose-gold tracking-widest uppercase">Nossos Momentos Marcantes</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-burgundy tracking-tight">
              Nossa Jornada de Amor
            </h2>
            <div className="h-[2px] w-12 bg-rose-blush mx-auto rounded-full" />
            <p className="text-sm sm:text-base text-gray-500">
              Uma retrospectiva sincera de alguns dos dias mais inesquecíveis em que te vi sorrir.
            </p>
          </div>

          <Timeline events={DEFAULT_EVENTS} />
        </section>

        {/* PHOTO GALLERY SECTION */}
        <section id="gallery" className="scroll-mt-12 space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-xs font-semibold text-rose-gold tracking-widest uppercase">Nosso Dia a Dia em Fotos</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-burgundy tracking-tight">
              Álbum de Memórias
            </h2>
            <div className="h-[2px] w-12 bg-rose-blush mx-auto rounded-full" />
            <p className="text-sm sm:text-base text-gray-500">
              Colecionando fragmentos de sol, silêncios repletos de paz e risos intermináveis.
            </p>
          </div>

          <Gallery photos={DEFAULT_PHOTOS} />
        </section>

        {/* LOVE LETTER SECTION */}
        <section id="letter" className="scroll-mt-20">
          <Letter 
            letterText={config.letterText} 
            signature={config.letterSignature} 
            names={{ partnerA: config.partnerAName, partnerB: config.partnerBName }}
          />
        </section>

        {/* ACTIVE LOVE MESSAGES WALL */}
        <section id="lovewall" className="scroll-mt-12 space-y-12 pb-12">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-xs font-semibold text-rose-gold tracking-widest uppercase">Nossas cartinhas rápidas</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-burgundy tracking-tight">
              Mural de Carinho
            </h2>
            <div className="h-[2px] w-12 bg-rose-blush mx-auto rounded-full" />
            <p className="text-sm sm:text-base text-gray-500">
              Deixe bilhetes apaixonados, piadas internas ou o quanto você ama ter essa parceria.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start max-w-4xl mx-auto">
            {/* Form list card */}
            <div className="md:col-span-5 bg-white p-6 rounded-2xl border border-rose-blush/50 tinted-shadow-md">
              <h3 className="font-serif font-semibold text-lg text-burgundy mb-4 text-left flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-rose-gold" />
                Deixar um Bilhete
              </h3>
              
              <form onSubmit={handleAddNote} className="space-y-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest text-left">Seu Nome / Apelido</label>
                  <input 
                    type="text"
                    value={newNoteAuthor}
                    onChange={(e) => setNewNoteAuthor(e.target.value)}
                    placeholder="Apelido fofo"
                    className="bg-cozy-pink/40 border border-rose-blush/60 rounded-xl px-3 py-2 text-sm text-burgundy font-medium focus:ring-1 focus:ring-burgundy outline-none"
                    maxLength={30}
                    required
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest text-left">Mensagem</label>
                  <textarea 
                    value={newNoteText}
                    onChange={(e) => setNewNoteText(e.target.value)}
                    placeholder="O que você está pensando agora?"
                    rows={3}
                    className="bg-cozy-pink/40 border border-rose-blush/60 rounded-xl px-3 py-2 text-sm text-burgundy font-medium focus:ring-1 focus:ring-burgundy outline-none resize-none"
                    maxLength={200}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-burgundy hover:bg-burgundy-light text-cream font-bold text-xs uppercase tracking-widest rounded-xl transition-all duration-300 hover:scale-101 active:scale-99 shadow-xs flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Fixar no Mural
                </button>
              </form>
            </div>

            {/* Note wall grid */}
            <div className="md:col-span-7 space-y-4">
              {messages.length === 0 ? (
                <div className="bg-cozy-pink/30 border border-dashed border-rose-blush rounded-2xl p-8 text-center text-gray-400 font-serif italic text-sm">
                  Ainda sem cartinhas... Deixe a primeira acima! ❤
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {messages.map((msg) => (
                    <div 
                      key={msg.id} 
                      className="bg-cream/70 p-4 rounded-xl border border-rose-blush/30 tinted-shadow-sm flex flex-col justify-between gap-3 text-left relative group/card transition-all hover:bg-cream hover:border-rose-blush"
                    >
                      <div>
                        {/* Quote bubble style */}
                        <p className="text-xs font-semibold text-rose-gold tracking-widest uppercase mb-1.5">
                          Para {msg.author === config.partnerAName ? config.partnerBName : config.partnerAName}:
                        </p>
                        <p className="text-sm font-medium italic text-gray-700 leading-relaxed font-serif">
                          "{msg.text}"
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-rose-blush/20 pt-2 text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
                        <span>Por {msg.author}</span>
                        <div className="flex items-center gap-2">
                          <span>{msg.timestamp.split(",")[0]}</span>
                          <button 
                            onClick={() => handleDeleteNote(msg.id)}
                            className="text-gray-300 hover:text-red-500 opacity-0 group-hover/card:opacity-100 transition-opacity p-1"
                            title="Excluir bilhete"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="mt-24 border-t border-rose-blush/30 py-12 text-center text-gray-400 text-xs font-semibold uppercase tracking-widest space-y-3">
        <div className="font-serif text-lg text-burgundy tracking-tight font-bold normal-case">
          Dois Anos de Nós
        </div>
        <div className="font-sans">
          Feito com todo amor do mundo © 2026
        </div>
        <p className="text-[10px] text-zinc-300">
          Para todo o sempre, no nosso cantinho infinito.
        </p>
      </footer>

      {/* POPUP CONFIG DESIGN DIALOG */}
      <ConfigModal 
        isOpen={isConfigOpen}
        onClose={() => setIsConfigOpen(false)}
        config={config}
        onSave={handleSaveConfig}
        onReset={handleResetConfig}
      />

      {/* STICKY AUDIO MUSIC CONTROLLER */}
      <MusicPlayer 
        songTitle={config.songTitle}
        songArtist={config.songArtist}
        songUrl={config.songUrl}
      />

      {/* PROGRESS FLOW TOP TRIGGERS */}
      {showScrollTop && (
        <button 
          onClick={scrollToTop}
          className="fixed bottom-32 right-6 p-3 bg-white border border-rose-blush/60 text-burgundy rounded-full tinted-shadow-md hover:bg-cream transition-all duration-300 hover:scale-105 active:scale-95 z-99"
          aria-label="Voltar ao início"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

    </div>
  );
}
