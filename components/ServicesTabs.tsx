"use client"
import Image from "next/image"
import ScrollAnimationWrapper from "./ScrollAnimationWrapper"

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 4l8 8-8 8M4 12h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

import eletricista1 from "../app/img/eletricista1.png"
import encanador1 from "../app/img/encanador1.png"
import iconeeletricista1 from "../app/img/iconeeletricista1.png"
import iconeencanador1 from "../app/img/iconeencanador1.png"
import iconejardineiro1 from "../app/img/iconejardineiro1.png"
import iconemontador1 from "../app/img/iconemontador1.png"
import jardineiro1 from "../app/img/jardineiro1.png"
import montador1 from "../app/img/montador1.png"

const cards: { title: string; description: string; banner: any; badgePng: any }[] = [
  {
    title: "Eletricista Residencial",
    description:
      "Profissionais qualificados para instalações elétricas, manutenção preventiva, troca de disjuntores, instalação de tomadas e interruptores, e reparo de sistemas elétricos residenciais com segurança e qualidade.",
    banner: eletricista1,
    badgePng: iconeeletricista1,
  },
  {
    title: "Encanador Profissional",
    description:
      "Atendimento rápido para reparos hidráulicos, detecção e correção de vazamentos, instalação de torneiras e registros, desentupimento, e manutenção completa de sistemas hidrossanitários.",
    banner: encanador1,
    badgePng: iconeencanador1,
  },
  {
    title: "Jardineiro Especializado",
    description:
      "Serviços completos de jardinagem incluindo poda de árvores, manutenção de gramados, paisagismo, plantio e cuidados com jardins para deixar sua área externa sempre bonita e bem cuidada.",
    banner: jardineiro1,
    badgePng: iconejardineiro1,
  },
  {
    title: "Montador de Móveis",
    description:
      "Profissionais experientes na montagem e instalação de móveis planejados, modulados e convencionais. Garantimos precisão na montagem com ferramentas adequadas para que seus móveis fiquem perfeitos.",
    banner: montador1,
    badgePng: iconemontador1,
  },
]

export default function ServicesTabs() {
  return (
    <section className="bg-white py-[60px] px-[40px]">
      <div className="text-[36px] font-bold text-[#0066CC] text-center mb-[20px]">
        Serviços de Reparos e Melhorias em Residências
      </div>
      <p className="text-[16px] leading-[1.6] text-[#333333] text-center max-w-[1200px] mx-auto mb-[50px]">
        Nossa plataforma conecta você aos melhores profissionais para suas necessidades domésticas. Conte com nossa equipe técnica especializada para orientar e ajudar no atendimento, além do nosso chatbot disponível 24/7 para suporte contínuo. Escolha profissionais qualificados com transparência e qualidade garantida.
      </p>
      <div className="grid gap-[24px] xl:grid-cols-4 md:grid-cols-2 grid-cols-1 items-stretch">
        {cards.map((c, index) => (
          <ScrollAnimationWrapper key={c.title} delay={index * 100} className="h-full">
            <div className="relative bg-white rounded-[12px] shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-transform duration-300 hover:-translate-y-1 flex flex-col h-full">
              <div className="relative h-[312px] rounded-t-[12px] overflow-hidden">
                <Image src={c.banner} alt={c.title} fill className="object-cover" />
              </div>
              <div className="px-5 pt-4 pb-6 flex flex-col flex-1">
                <div className="text-[22px] font-bold text-[#1a1a1a] mb-[12px]">{c.title}</div>
                <div
                  className="text-[15px] leading-[1.5] text-[#555555] mb-[32px] overflow-hidden min-h-[112px]"
                  style={{ display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 5 }}
                >
                  {c.description}
                </div>
                <div className="mt-auto">
                  <a className="bg-[#FFB800] text-[#374151] font-semibold flex items-center gap-2 px-3 py-1.5 rounded-md shadow-sm transition-colors hover:bg-[#FFC929] w-fit" href="#">
                    Saiba mais
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
              </div>
              <Image src={c.badgePng} alt="badge" width={64} height={64} className="absolute bottom-2 right-2 w-[64px] h-[64px]" />
            </div>
          </ScrollAnimationWrapper>
        ))}
      </div>
    </section>
  )
}