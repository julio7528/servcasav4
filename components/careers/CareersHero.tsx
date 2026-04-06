"use client"
import Image from "next/image"
import heroPhoto from "../../app/img/trabalheconosco.png"
import heroBg from "../../app/img/fundotrabalheconosco.png"
import ScrollAnimationWrapper from "../ScrollAnimationWrapper"
import { useEffect, useState } from "react"

export default function CareersHero() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return (
    <section className="relative w-full bg-[#0066CC] pt-16 pb-0 md:pt-24 md:pb-0 overflow-visible">
      <div
        aria-hidden
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBg.src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.5,
        }}
      />
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 h-full flex flex-col md:flex-row items-center">
        
        {/* Text Content */}
        <div className="w-full md:w-1/2 z-10 pb-16 md:pb-24 text-white">
          <ScrollAnimationWrapper>
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
              style={{ textShadow: "0 2px 10px rgba(0,0,0,0.35)" }}
            >
              Traga sua paixão <br />
              <span className="text-[#FFD100]">metas, ambições e objetivos</span>
            </h1>
          </ScrollAnimationWrapper>
          <ScrollAnimationWrapper delay={100}>
            <p className="inline-block text-xl md:text-2xl font-medium mb-8 bg-black/40 text-white rounded-md px-4 py-2">
              💼 Confira nossas vagas em aberto
            </p>
          </ScrollAnimationWrapper>
        </div>

        {/* Image - "Cutout" effect breaking the bottom */}
        <div className="w-full md:w-1/2 relative h-full flex items-end justify-center md:justify-end mt-8 md:mt-0">
          <div className="relative w-full max-w-lg md:translate-y-12 lg:translate-y-16">
            <ScrollAnimationWrapper>
              <Image
                src={heroPhoto}
                alt="Equipe ServCasa"
                width={600}
                height={500}
                className="object-contain drop-shadow-2xl"
                priority
              />
            </ScrollAnimationWrapper>
          </div>
        </div>

      </div>
      
      {/* Decorative bottom curve or straight line? Reference implies straight but image breaks it. 
          We'll keep it simple for now, the image translation handles the "break". */}
    </section>
  )
}
