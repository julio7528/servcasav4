"use client"
import { useState } from "react"
import Image from "next/image"
import etapa1 from "../app/img/etapa1.png"
import etapa2 from "../app/img/etapa2.png"
import etapa3 from "../app/img/etapa3.png"
import etapa4 from "../app/img/etapa4.png"
import etapa5 from "../app/img/etapa5.png"

type Step = {
  title: string
  description: string
}

const steps: Step[] = [
  {
    title: "1. Cadastre-se em nosso site",
    description: "Crie sua conta gratuitamente e tenha acesso a centenas de profissionais qualificados.",
  },
  {
    title: "2. Abra um chamado",
    description: "Descreva detalhadamente o serviço que você precisa e nossa central vai retornar com as propostas.",
  },
  {
    title: "3. Contato da equipe ServCasa",
    description: "Entraremos em contato para acionar o profissional e te passar o agendamento do serviço.",
  },
  {
    title: "4. Aprove o orçamento",
    description: "Analise a proposta, negocie se necessário e aprove o orçamento que melhor atender à sua necessidade.",
  },
  {
    title: "5. Contrate e avalie",
    description: "Acompanhe a execução do serviço e avalie a experiência para ajudar outros usuários.",
  },
]

const stepImages = [etapa1, etapa2, etapa3, etapa4, etapa5]

function StepCard({ step, index, active }: { step: Step; index: number; active: boolean }) {
  return (
    <div
      className={`bg-white rounded-xl border border-[rgb(222,226,230)] w-full snap-start transition-all duration-300 overflow-hidden ${active ? "z-10 shadow-[0_10px_24px_rgba(0,0,0,0.2)] ring-4 ring-[#FFB800]/40" : "opacity-60 grayscale"}`}
    >
      <div className="px-5 pt-5 pb-4 flex items-center gap-3">
        <span className="w-9 h-9 rounded-full flex items-center justify-center bg-[#FFB800] text-[#1a1a1a] font-bold">{index + 1}</span>
        <h3 className={`${active ? "text-[18px] md:text-[20px]" : "text-[16px] md:text-[18px]"} font-bold text-[#1a1a1a]`}>{step.title}</h3>
      </div>
      <div className={`px-5 ${active ? "text-[15px]" : "text-[14px]"} leading-[1.5] text-[#374151]`}>
        {step.description}
      </div>
      <div className="mt-4 px-5 pb-5">
        <Image
          src={stepImages[index]}
          alt={step.title}
          width={stepImages[index].width}
          height={stepImages[index].height}
          className="w-full h-auto rounded-md border border-[rgba(0,0,0,0.1)]"
        />
      </div>
    </div>
  )
}

export default function BookOnlineForm() {
  const [activeIndex, setActiveIndex] = useState(0)
  const next = () => setActiveIndex((i) => (i + 1) % steps.length)
  const prev = () => setActiveIndex((i) => (i - 1 + steps.length) % steps.length)
  return (
    <section className="w-full bg-[#3e8cbc] py-10 md:py-14">
      <div className="max-w-[1400px] mx-auto px-5 md:px-[40px]">
        <div className="flex items-center justify-between mb-6">
          <div className="text-white text-2xl md:text-3xl font-bold">Como funciona o Portal ServCasa</div>
          <div className="hidden md:flex items-center gap-3">
            <button aria-label="Anterior" onClick={prev} className="w-9 h-9 rounded-full bg-[#FFB800] text-[#1a1a1a] font-bold flex items-center justify-center transition-transform hover:-translate-y-[2px]">‹</button>
            <button aria-label="Próximo" onClick={next} className="w-9 h-9 rounded-full bg-[#FFB800] text-[#1a1a1a] font-bold flex items-center justify-center transition-transform hover:-translate-y-[2px]">›</button>
          </div>
          <div className="flex md:hidden items-center gap-3">
            <button aria-label="Anterior" onClick={prev} className="w-11 h-11 rounded-full bg-[#FFB800] text-[#1a1a1a] flex items-center justify-center transition-transform hover:-translate-y-[2px]">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M15 6l-6 6 6 6"/></svg>
            </button>
            <button aria-label="Próximo" onClick={next} className="w-11 h-11 rounded-full bg-[#FFB800] text-[#1a1a1a] flex items-center justify-center transition-transform hover:-translate-y-[2px]">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M9 6l6 6-6 6"/></svg>
            </button>
          </div>
        </div>
        <div aria-label="Fluxo de etapas" className="hidden sm:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-[10px]">
          {steps.map((s, i) => (
            <StepCard key={i} step={s} index={i} active={activeIndex === i} />
          ))}
        </div>
        <div aria-label="Fluxo de etapas (mobile)" className="md:hidden">
          <div className="flex justify-center">
            <StepCard step={steps[activeIndex]} index={activeIndex} active={true} />
          </div>
        </div>
      </div>
    </section>
  )
}