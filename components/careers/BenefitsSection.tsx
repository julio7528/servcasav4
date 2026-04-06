"use client"
import ScrollAnimationWrapper from "../ScrollAnimationWrapper"
import { useEffect } from "react"
import Image from "next/image"
import beneficiosImg from "../../app/img/beneficiosServcasa.png"

export default function BenefitsSection() {
  useEffect(() => {
    const element = document.getElementById("benefits")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }, [])

  const benefits = [
    "Day Off no Aniversário",
    "Auxílio Home Office",
    "Plataforma de Treinamento",
    "Plano de Carreira",
    "PLR (Participação nos Lucros)",
    "Licença Paternidade Estendida",
    "Licença Maternidade Estendida",
    "Vale Refeição",
    "Vale Transporte",
    "Vale Alimentação"
  ]

  return (
    <section id="benefits" className="w-full py-16 md:py-24 bg-[#F3F4F6] animate-in slide-in-from-top-10 fade-in duration-700">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="space-y-6">
            <ScrollAnimationWrapper fromClass="opacity-0 -translate-x-6" toClass="opacity-100 translate-x-0">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937]">
                Benefícios que valorizam você
              </h2>
            </ScrollAnimationWrapper>
            
            <ScrollAnimationWrapper delay={100}>
              <p className="text-lg text-gray-600 leading-relaxed">
                Na ServCasa, o bem-estar da nossa equipe é prioridade absoluta. Entendemos que profissionais felizes e valorizados entregam o seu melhor, e é por isso que nosso RH trabalha incansavelmente para criar um ambiente acolhedor e motivador.
              </p>
            </ScrollAnimationWrapper>
            
            <ScrollAnimationWrapper delay={200}>
              <p className="text-lg text-gray-600 leading-relaxed">
                Oferecemos um pacote de benefícios completo, pensado para apoiar você em todas as etapas da vida. Queremos garantir o equilíbrio ideal entre sua vida pessoal e profissional, além de incentivar sua saúde, segurança e desenvolvimento contínuo.
              </p>
            </ScrollAnimationWrapper>
          </div>

          {/* Benefits Image */}
          <ScrollAnimationWrapper>
            <Image
              src={beneficiosImg}
              alt="Benefícios ServCasa"
              className="w-full h-auto rounded-2xl shadow-lg border border-gray-100"
              priority
            />
          </ScrollAnimationWrapper>

        </div>
      </div>
    </section>
  )
}
