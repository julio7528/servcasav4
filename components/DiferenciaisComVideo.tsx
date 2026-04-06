"use client"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import persoicon1 from "../app/img/persoicon1.png"
import persoicon2 from "../app/img/persoicon2.png"
import persoicon3 from "../app/img/persoicon3.png"
import ScrollAnimationWrapper from "./ScrollAnimationWrapper"

export default function DiferenciaisComVideo() {
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setVisible(true)
      },
      { threshold: 0.25 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  

  return (
    <section 
      id="diferenciais-video-section" 
      aria-label="Diferenciais da ServCasa com vídeo explicativo" 
      className="w-full bg-[#F8F9FA] py-12 px-6 md:py-16 md:px-8 lg:py-20 lg:px-12"
    >
      <div 
        ref={sectionRef} 
        className="max-w-7xl mx-auto"
      >
        {/* Título Centralizado - REDUZIDO */}
        <h2 className="text-3xl md:text-4xl lg:text-[2.25rem] font-bold text-[#0066CC] leading-tight text-center mb-10">
          Por Que Escolher a ServCasa?
        </h2>

        {/* Grid com 2 Colunas - Espaçamento Otimizado */}
        <div className="grid gap-8 items-start lg:grid-cols-2 grid-cols-1 lg:gap-12">
          
          {/* COLUNA ESQUERDA - Cards (Bordas Sutilmente Arredondadas) */}
          <div className="flex flex-col gap-5" aria-live="polite">
            
            {/* Bloco 1 - Agilidade */}
            <ScrollAnimationWrapper delay={0}>
              <div className="relative flex gap-5 p-5 pl-28 bg-white rounded-xl border-2 border-[#E5E7EB] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:border-[#0066CC]">
                <div className="absolute -left-4 bottom-0 z-10">
                  <Image 
                    src={persoicon1} 
                    alt="Personagem Agilidade" 
                    width={100}
                    height={100}
                    className="object-contain drop-shadow-xl"
                    quality={100}
                    priority
                  />
                </div>
                
                <div className="flex flex-col gap-2 flex-1">
                  <h3 className="text-lg font-bold text-[#1F2937] leading-snug">
                    Agilidade no Atendimento
                  </h3>
                  <p className="text-sm text-[#374151] leading-relaxed">
                    <strong className="text-[#0066CC]">Conectamos você ao prestador ideal em minutos.</strong> Nosso sistema inteligente analisa sua necessidade e localização para encontrar profissionais disponíveis na sua região imediatamente.
                  </p>
                </div>
              </div>
            </ScrollAnimationWrapper>

            {/* Bloco 2 - Profissionais Verificados */}
            <ScrollAnimationWrapper delay={100}>
              <div className="relative flex gap-5 p-5 pl-28 bg-white rounded-xl border-2 border-[#E5E7EB] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:border-[#0066CC]">
                <div className="absolute -left-4 bottom-0 z-10">
                  <Image 
                    src={persoicon2} 
                    alt="Personagem Profissionais Verificados" 
                    width={110}
                    height={110}
                    className="object-contain drop-shadow-xl"
                    quality={100}
                    priority
                  />
                </div>
                
                <div className="flex flex-col gap-2 flex-1">
                  <h3 className="text-lg font-bold text-[#1F2937] leading-snug">
                    Profissionais Verificados
                  </h3>
                  <p className="text-sm text-[#374151] leading-relaxed">
                    <strong className="text-[#0066CC]">Todos os prestadores passam por curadoria rigorosa</strong>: verificação de documentos, referências profissionais e análise de histórico. Apenas os melhores entram na nossa plataforma.
                  </p>
                </div>
              </div>
            </ScrollAnimationWrapper>

            {/* Bloco 3 - Serviço de Qualidade */}
            <ScrollAnimationWrapper delay={200}>
              <div className="relative flex gap-5 p-5 pl-28 bg-white rounded-xl border-2 border-[#E5E7EB] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:border-[#0066CC]">
                <div className="absolute -left-4 bottom-0 z-10">
                  <Image 
                    src={persoicon3} 
                    alt="Personagem Serviço de Qualidade" 
                    width={120}
                    height={120}
                    className="object-contain drop-shadow-xl"
                    quality={100}
                    priority
                  />
                </div>
                
                <div className="flex flex-col gap-2 flex-1">
                  <h3 className="text-lg font-bold text-[#1F2937] leading-snug">
                    Serviço de Qualidade
                  </h3>
                  <p className="text-sm text-[#374151] leading-relaxed">
                    Garantia de revisita gratuita caso o serviço não atenda suas expectativas. <strong className="text-[#0066CC]">Pagamento seguro retido até a conclusão aprovada.</strong> Sua satisfação é nossa prioridade.
                  </p>
                </div>
              </div>
            </ScrollAnimationWrapper>

          </div>

          {/* COLUNA DIREITA - Vídeo + Botões Amarelos */}
          <div className="flex flex-col gap-5 items-stretch">
            
            {/* Container do Vídeo - Bordas Sutilmente Arredondadas */}
            <div className="relative w-full rounded-xl overflow-hidden shadow-2xl ring-4 ring-[#0066CC]/20" style={{ aspectRatio: '16/9' }}>
              {visible && (
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/K-KmI5zjZIs?autoplay=1&mute=1&loop=1&playlist=K-KmI5zjZIs&rel=0&modestbranding=1"
                  title="Vídeo explicativo da ServCasa"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              )}
            </div>

            {/* Seção de Botões CTA - Amarelo Mostarda */}
            <div className="flex flex-col gap-4 w-full">
              
              {/* Botão 1 - Prestador (Amarelo Primário) */}
              <button 
                className="w-full py-4 px-6 bg-[#F1B301] text-white text-base font-bold rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:bg-[#D99E01] active:scale-[0.98]"
                aria-label="Cadastre-se como prestador de serviço"
              >
                Prestador de Serviço - Cadastre-se
              </button>

              {/* Botão 2 - Cliente (Amarelo Outline) */}
              <button 
                className="w-full py-4 px-6 bg-white text-[#F1B301] text-base font-bold rounded-xl border-2 border-[#F1B301] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:bg-[#FFFAF0] active:scale-[0.98]"
                aria-label="Acesse o portal como cliente"
              >
                Cliente - Acesse Nosso Portal
              </button>

            </div>

          </div>

        </div>
      </div>
    </section>
  )
}
