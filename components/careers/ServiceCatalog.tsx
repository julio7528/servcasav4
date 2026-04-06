"use client"
import Image from "next/image"
import { useState } from "react"
import iconearcond from "../../app/img/iconearcond2.png"
import iconeeletricista from "../../app/img/iconeeletricista2.png"
import iconeencanador from "../../app/img/iconeencanador2.png"
import iconefaxina from "../../app/img/iconefaxina2.png"
import iconejardineiro from "../../app/img/iconejardineiro2.png"
import iconemontador from "../../app/img/iconemontador2.png"
import ScrollAnimationWrapper from "../ScrollAnimationWrapper"

const services = [
  { id: 1, name: "Eletricidade e Manutenção", icon: iconeeletricista },
  { id: 2, name: "Hidráulica e Encanamento", icon: iconeencanador },
  { id: 3, name: "Jardinagem e Paisagismo", icon: iconejardineiro },
  { id: 4, name: "Montagem e Instalação", icon: iconemontador },
  { id: 5, name: "Limpeza Profissional", icon: iconefaxina },
  { id: 6, name: "Climatização e Ar-Condicionado", icon: iconearcond },
]

export default function ServiceCatalog() {
  const [openId, setOpenId] = useState<number | null>(null)

  const toggle = (id: number) => {
    setOpenId(openId === id ? null : id)
  }

  return (
    <section className="w-full py-16 bg-white border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-6">
        <ScrollAnimationWrapper fromClass="opacity-0 -translate-x-6" toClass="opacity-100 translate-x-0">
          <h2 className="text-2xl md:text-3xl font-bold text-[#1F2937] mb-8 text-center md:text-left">
            Para Prestadores de Serviços: Nossas Áreas de Atuação
          </h2>
        </ScrollAnimationWrapper>

        <div className="flex flex-col gap-4">
          {services.map((service, idx) => (
            <ScrollAnimationWrapper key={service.id} delay={idx * 120} fromClass="opacity-0 -translate-x-6" toClass="opacity-100 translate-x-0">
            <div 
              className="border border-gray-200 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-md hover:border-[#0066CC]/30 bg-white"
            >
              <button
                onClick={() => toggle(service.id)}
                className="w-full flex items-center justify-between p-5 text-left focus:outline-none group"
              >
                <div className="flex items-center gap-4">
                  <span className={`transform transition-transform duration-300 text-[#0066CC] ${openId === service.id ? 'rotate-90' : ''}`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                  <span className="text-lg font-semibold text-[#374151] group-hover:text-[#0066CC] transition-colors">
                    {service.name}
                  </span>
                </div>
                
                <div className="w-10 h-10 relative opacity-80 group-hover:opacity-100 transition-opacity">
                  <Image 
                    src={service.icon} 
                    alt={service.name} 
                    width={40} 
                    height={40} 
                    className="object-contain"
                  />
                </div>
              </button>
              
              {/* Accordion Content (Optional description) */}
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openId === service.id ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-5 pt-0 text-gray-600 pl-14">
                  <p>
                    Oportunidades para especialistas em {service.name.toLowerCase()}. 
                    Junte-se à nossa rede de profissionais certificados.
                  </p>
                </div>
              </div>
            </div>
            </ScrollAnimationWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}
