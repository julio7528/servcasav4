"use client"
import { useEffect, useRef, useState } from "react"
import trabalheconosco from "../../app/img/trabalheconosco.png"
import trabalheconosco2 from "../../app/img/trabalheconosco2.png"
import ScrollAnimationWrapper from "../ScrollAnimationWrapper"
import CareersModal from "./CareersModal"

interface CareersIntroProps {
  onShowBenefits?: () => void
}

export default function CareersIntro({ onShowBenefits }: CareersIntroProps) {
  const [showCorporateModal, setShowCorporateModal] = useState(false)
  const [showTechnicalModal, setShowTechnicalModal] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleSearchJobs = () => {
    setShowCorporateModal(false)
    setShowTechnicalModal(false)
    scrollToSection("job-listing")
  }
  const ytPlayerRef = useRef<any>(null)
  const [ytApiReady, setYtApiReady] = useState(false)
  const [showPlayOverlay, setShowPlayOverlay] = useState(true)
  useEffect(() => {
    const w = window as any
    if (w.YT && w.YT.Player) {
      setYtApiReady(true)
      return
    }
    const tag = document.createElement("script")
    tag.src = "https://www.youtube.com/iframe_api"
    document.body.appendChild(tag)
    w.onYouTubeIframeAPIReady = () => setYtApiReady(true)
  }, [])
  useEffect(() => {
    if (!ytApiReady || ytPlayerRef.current) return
    const w = window as any
    ytPlayerRef.current = new w.YT.Player("yt-embed-servcasa", {
      videoId: "-KaxQ-Ao_UE",
      playerVars: { autoplay: 1, mute: 1, playsinline: 1, rel: 0, modestbranding: 1, controls: 1 },
    })
  }, [ytApiReady])
  const playFromStart = () => {
    const p = ytPlayerRef.current
    if (!p) return
    try {
      p.unMute()
      p.seekTo(0, true)
      p.playVideo()
      setShowPlayOverlay(false)
    } catch {}
  }
  return (
    <section className="w-full py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Text & Actions */}
          <div className="flex flex-col gap-8">
            <ScrollAnimationWrapper fromClass="opacity-0 -translate-x-6" toClass="opacity-100 translate-x-0">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] leading-tight">
                Onde pessoas podem construir carreiras e não apenas trabalho.
              </h2>
            </ScrollAnimationWrapper>
            
            <div className="text-lg text-[#4B5563] space-y-4 leading-relaxed">
              <ScrollAnimationWrapper delay={100}>
                <p>
                  Na ServCasa, acreditamos que o sucesso é construído por pessoas. Oferecemos um ambiente onde sua ambição encontra oportunidades reais de crescimento.
                </p>
              </ScrollAnimationWrapper>
              <ScrollAnimationWrapper delay={200}>
                <p>
                  Aqui, não preenchemos apenas vagas; investimos em trajetórias profissionais sólidas, pautadas pela transparência e pelo compromisso com a excelência. Se você busca um lugar para inovar e crescer, seu lugar é aqui.
                </p>
              </ScrollAnimationWrapper>
            </div>
            
            <div className="flex flex-col gap-4 mt-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <ScrollAnimationWrapper delay={100} fromClass="opacity-0 -translate-x-6" toClass="opacity-100 translate-x-0">
                  <button 
                    onClick={() => setShowCorporateModal(true)}
                    className="px-8 py-4 bg-[#0066CC] text-white font-bold rounded-lg shadow-md hover:bg-[#0052a3] transition-all text-center"
                  >
                    Vagas Abertas para Corporativo
                  </button>
                </ScrollAnimationWrapper>
                <ScrollAnimationWrapper delay={200} fromClass="opacity-0 -translate-x-6" toClass="opacity-100 translate-x-0">
                  <button 
                    onClick={() => setShowTechnicalModal(true)}
                    className="px-8 py-4 bg-[#004a8b] text-white font-bold rounded-lg shadow-md hover:bg-[#003366] transition-all text-center"
                  >
                    Vagas Abertas para Equipe Técnica
                  </button>
                </ScrollAnimationWrapper>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <ScrollAnimationWrapper delay={300}>
                  <button 
                    onClick={() => {
                      if (onShowBenefits) {
                        onShowBenefits()
                      } else {
                        scrollToSection("benefits")
                      }
                    }}
                    className="w-full sm:w-fit px-8 py-4 bg-[#FFD100] text-[#1F2937] font-bold rounded-lg shadow-md hover:bg-[#e6bc00] transition-all text-center"
                  >
                    Benefícios
                  </button>
                </ScrollAnimationWrapper>

                <ScrollAnimationWrapper delay={400}>
                  <a 
                    href="https://www.linkedin.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full sm:w-fit px-8 py-4 bg-[#0077B5] text-white font-bold rounded-lg shadow-md hover:bg-[#006097] transition-all text-center flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                    Mais vagas no LinkedIn
                  </a>
                </ScrollAnimationWrapper>
              </div>
            </div>
          </div>

          {/* Right Column: Video/Media */}
          <ScrollAnimationWrapper fromClass="opacity-0 translate-y-6" toClass="opacity-100 translate-y-0">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-xl">
            <div id="yt-embed-servcasa" className="absolute inset-0 w-full h-full" />
            {showPlayOverlay && (
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <button onClick={playFromStart} className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 hover:scale-110">
                  <svg className="w-8 h-8 text-[#0066CC] ml-1" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
              </div>
            )}
          </div>
          </ScrollAnimationWrapper>

        </div>
        </div>


      {/* Modals */}
      <CareersModal
        isOpen={showCorporateModal}
        onClose={() => setShowCorporateModal(false)}
        onSearchJobs={handleSearchJobs}
        imageSrc={trabalheconosco}
        title="Vagas Corporativas"
      >
        <p>
          Estamos sempre em busca de talentos para fortalecer nossa estrutura organizacional. 
          Nossas oportunidades corporativas abrangem diversas áreas essenciais para o funcionamento da empresa, incluindo:
        </p>
        <ul className="list-disc pl-5 space-y-1 font-medium text-gray-700">
          <li>Administrativo</li>
          <li>Departamento Pessoal e Jurídico</li>
          <li>Contabilidade e Financeiro</li>
          <li>Vendas e Comercial</li>
        </ul>
        <p className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-100 text-sm">
          <strong>Como se candidatar:</strong> Verifique as posições abertas na seção &quot;Vagas Disponíveis&quot; abaixo ou envie seu currículo diretamente para <a href="mailto:contato@servcasa.top." className="text-[#0066CC] hover:underline">contato@servcasa.top.</a>.
        </p>
      </CareersModal>

      <CareersModal
        isOpen={showTechnicalModal}
        onClose={() => setShowTechnicalModal(false)}
        onSearchJobs={handleSearchJobs}
        imageSrc={trabalheconosco2}
        title="Equipe Técnica"
      >
        <p>
          A inovação tecnológica é o coração da ServCasa. Buscamos profissionais apaixonados por tecnologia para integrar nosso time de desenvolvimento e TI.
          As oportunidades incluem:
        </p>
        <ul className="list-disc pl-5 space-y-1 font-medium text-gray-700">
          <li>Equipe de TI e Infraestrutura</li>
          <li>Desenvolvedores Back-end</li>
          <li>Desenvolvedores Front-end</li>
        </ul>
        <p className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-100 text-sm">
          <strong>Como se candidatar:</strong> Verifique as posições abertas na seção &quot;Vagas Disponíveis&quot; abaixo ou envie seu currículo diretamente para <a href="mailto:contato@servcasa.top." className="text-[#0066CC] hover:underline">contato@servcasa.top.</a>.
        </p>
      </CareersModal>
    </section>
  )
}
