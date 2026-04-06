"use client"
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import hero1 from '../app/img/hero1.png'
import hero2 from '../app/img/hero2.jpg'
import hero3 from '../app/img/hero3.jpg'
import hero4 from '../app/img/hero4.png'
import herop1 from '../app/img/heropessoa1.jpg'
import herop2 from '../app/img/heropessoa2.jpg'
import herop3 from '../app/img/heropessoa3.jpg'

export default function Hero() {
  const [activeTab, setActiveTab] = useState<'residential' | 'commercial'>('residential')
  const [bgStarted, setBgStarted] = useState(false)
  const [bgIndex, setBgIndex] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [showSecondStage, setShowSecondStage] = useState(false)
  const [errors, setErrors] = useState<{[key: string]: string}>({})
  const heroRef = useRef<HTMLDivElement | null>(null)
  const [hideSocial, setHideSocial] = useState(false)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [zip, setZip] = useState('')

  // Intersection Observer para background
  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setBgStarted(true)
      }
    }, { rootMargin: '100px' })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // Scroll behavior para social media
  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isMobile = window.innerWidth < 768
          if (isMobile) {
            setHideSocial(window.scrollY > 80)
          } else {
            setHideSocial(false)
          }
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Background carousel com prefers-reduced-motion
  useEffect(() => {
    if (!bgStarted) return
    
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setBgIndex(0)
      return
    }

    const id = setInterval(() => {
      setBgIndex((i) => (i + 1) % 4)
    }, 6000)
    return () => clearInterval(id)
  }, [bgStarted])

  const formatCEP = (v: string) => {
    const digits = v.replace(/\D/g, '').slice(0, 8)
    const a = digits.slice(0, 5)
    const b = digits.slice(5)
    return b ? `${a}-${b}` : a
  }

  const formatPhone = (v: string) => {
    const d = v.replace(/\D/g, '').slice(0, 11)
    const p1 = d.slice(0, 2)
    const p2 = d.slice(2, 7)
    const p3 = d.slice(7)
    if (d.length <= 2) return `(${p1}`
    if (d.length <= 7) return `(${p1}) ${p2}`
    return `(${p1}) ${p2}-${p3}`
  }

  const validateStage1 = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!name.trim() || name.trim().split(' ').length < 2) {
      newErrors.name = 'Por favor, insira seu nome completo'
    }
    
    const phoneDigits = phone.replace(/\D/g, '')
    if (phoneDigits.length !== 11) {
      newErrors.phone = 'Por favor, insira um WhatsApp válido com DDD'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleContinue = () => {
    if (validateStage1()) {
      setShowSecondStage(true)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateStage1()) return
    
    setIsSubmitting(true)
    
    // Simulação de envio (substituir com API real)
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setShowSuccess(true)
    
    // Reset form após 5 segundos
    setTimeout(() => {
      setShowSuccess(false)
      setName('')
      setPhone('')
      setEmail('')
      setZip('')
      setShowSecondStage(false)
    }, 5000)
  }

  return (
    <section className="relative text-white overflow-hidden">
      {/* Social Media Links */}
      <div 
        className={`absolute top-0 right-0 z-[100] bg-[rgba(0,0,0,0.6)] md:bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] rounded-bl-[20px] md:px-[20px] md:py-[15px] px-[10px] py-[8px] md:min-h-[56px] flex items-center md:gap-[18px] gap-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.3)] transform transition-all duration-300 ${
          hideSocial 
            ? 'opacity-0 -translate-y-4 scale-95 pointer-events-none md:opacity-100 md:translate-y-0 md:scale-100 md:pointer-events-auto' 
            : 'opacity-100 translate-y-0 scale-100'
        }`}
        aria-label="Links para redes sociais do ServCasa"
      >
        <a 
          href="https://instagram.com/servcasa" 
          target="_blank" 
          rel="noopener noreferrer" 
          aria-label="Instagram do ServCasa" 
          className="inline-flex items-center justify-center w-10 h-10 transition-all cursor-pointer hover:-translate-y-[3px] hover:scale-110 hover:brightness-125 focus-visible:outline focus-visible:outline-white focus-visible:outline-2 focus-visible:outline-offset-[3px] rounded"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
        </a>
        <a 
          href="https://tiktok.com/@servcasa" 
          target="_blank" 
          rel="noopener noreferrer" 
          aria-label="TikTok do ServCasa" 
          className="inline-flex items-center justify-center w-10 h-10 transition-all cursor-pointer hover:-translate-y-[3px] hover:scale-110 hover:brightness-125 focus-visible:outline focus-visible:outline-white focus-visible:outline-2 focus-visible:outline-offset-[3px] rounded"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
          </svg>
        </a>
        <a 
          href="https://linkedin.com/company/servcasa" 
          target="_blank" 
          rel="noopener noreferrer" 
          aria-label="LinkedIn do ServCasa" 
          className="inline-flex items-center justify-center w-10 h-10 transition-all cursor-pointer hover:-translate-y-[3px] hover:scale-110 hover:brightness-125 focus-visible:outline focus-visible:outline-white focus-visible:outline-2 focus-visible:outline-offset-[3px] rounded"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
        </a>
        <a 
          href="https://wa.me/5566999999999" 
          target="_blank" 
          rel="noopener noreferrer" 
          aria-label="WhatsApp do ServCasa" 
          className="inline-flex items-center justify-center w-10 h-10 transition-all cursor-pointer hover:-translate-y-[3px] hover:scale-110 hover:brightness-125 focus-visible:outline focus-visible:outline-white focus-visible:outline-2 focus-visible:outline-offset-[3px] rounded"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
        </a>
      </div>

      {/* Background com Gradiente Mais Forte */}
      <div ref={heroRef} className="absolute inset-x-0 top-0 h-[320px] md:h-[500px] -z-10">
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/70 via-black/60 to-black/30" />
        {bgStarted && (
          <div className="absolute inset-0">
            {[hero1, hero2, hero3, hero4].map((img, idx) => (
              <Image 
                key={idx} 
                src={img} 
                alt={`Hero background ${idx + 1}`}
                fill 
                className={`object-cover brightness-[.85] transition-opacity duration-1000 ${bgIndex === idx ? 'opacity-100' : 'opacity-0'}`}
                priority={idx === 0}
              />
            ))}
          </div>
        )}
      </div>

      {/* Conteúdo Principal */}
      <div className="container py-12 md:py-20 space-y-8 md:space-y-12">
        <div className="max-w-4xl space-y-6">
          {/* Título Otimizado */}
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            Profissionais Verificados Para Sua Casa no{' '}
            <span className="text-[#F1B301]">Mesmo dia</span>
          </h1>

          {/* Subtítulo Conciso */}
          <p className="text-lg md:text-xl text-white/95 font-medium max-w-2xl">
            Profissionais verificados em Sorriso-MT. Garantia e Qualidade. Pagamento seguro.
          </p>

          {/* Prova Social Melhorada */}
          <div className="flex flex-wrap items-center gap-6">
            {/* Avaliações com +50 clientes */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {[herop1, herop2, herop3].map((img, i) => (
                  <Image
                    key={i}
                    src={img}
                    alt={`Cliente satisfeito ${i + 1}`}
                    width={44}
                    height={44}
                    className="rounded-full border-2 border-white object-cover"
                  />
                ))}
                <div className="flex items-center justify-center w-11 h-11 rounded-full border-2 border-white bg-[#F1B301] text-white font-bold text-sm">
                  +50
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4" viewBox="0 0 24 24" fill="#FFD100">
                      <path d="M12 .587l3.668 7.431 8.2 1.193-5.934 5.788 1.401 8.168L12 18.896l-7.335 3.971 1.401-8.168L.132 9.211l8.2-1.193L12 .587z"/>
                    </svg>
                  ))}
                  <span className="ml-1 font-bold text-white">4.8/5</span>
                </div>
                <span className="text-white/80 text-sm">+10 clientes atendidos este mês</span>
              </div>
            </div>

            {/* Trust Badge */}
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
              <svg className="w-5 h-5 text-[#F1B301]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>
              </svg>
              <span className="text-white font-semibold text-sm">Profissionais Verificados</span>
            </div>
          </div>
        </div>

        {/* Formulário Otimizado */}
        <div className="mx-auto w-full max-w-5xl bg-white text-[rgb(17,24,39)] rounded-xl shadow-2xl border border-[rgb(222,226,230)]">
          {/* Tabs */}
          <div className="px-4 md:px-6 pt-4 border-b border-[rgb(222,226,230)] bg-[rgb(249,250,251)] rounded-t-xl">
            <div className="flex items-center gap-2">
              <button 
                className={`px-4 py-2 rounded-t-md -mb-px text-sm font-semibold border shadow-sm flex items-center gap-2 transition-all ${
                  activeTab === 'residential'
                    ? 'bg-white text-[rgb(17,24,39)] border-[rgb(222,226,230)]'
                    : 'bg-[rgb(235,245,255)] text-[rgb(55,65,81)] border-transparent hover:bg-white'
                }`}
                onClick={() => setActiveTab('residential')}
                aria-pressed={activeTab === 'residential'}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#004a8b">
                  <path d="M3 9l9-6 9 6v10a2 2 0 0 1-2 2h-5V12H10v9H5a2 2 0 0 1-2-2z"/>
                </svg>
                residencial
              </button>
              <button 
                className={`px-4 py-2 rounded-t-md -mb-px text-sm font-semibold border shadow-sm flex items-center gap-2 transition-all ${
                  activeTab === 'commercial'
                    ? 'bg-white text-[rgb(17,24,39)] border-[rgb(222,226,230)]'
                    : 'bg-[rgb(235,245,255)] text-[rgb(55,65,81)] border-transparent hover:bg-white'
                }`}
                onClick={() => setActiveTab('commercial')}
                aria-pressed={activeTab === 'commercial'}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#004a8b">
                  <path d="M3 3h7v18H3zM14 8h7v13h-7z"/>
                </svg>
                comercial
              </button>
            </div>
          </div>

          {/* Form Content */}
          <div className="px-4 md:px-6 pb-6">
            <div className="mt-3 md:mt-4">
              <h2 className="text-xl font-bold" style={{ color: '#004a8b' }}>
                Agende seu primeiro serviço - <span className="text-[#F1B301]">Rápido e Fácil</span>
              </h2>
            </div>

            <form className="mt-4" onSubmit={handleSubmit}>
              {/* Estágio 1 - Campos Essenciais */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
                <div className="md:col-span-1">
                  <label htmlFor="name" className="block text-sm font-medium text-[rgb(55,65,81)]">
                    Nome Completo*
                  </label>
                  <input 
                    id="name"
                    type="text"
                    className={`mt-1 w-full rounded-md border ${
                      errors.name ? 'border-red-500 focus:ring-red-500' : 'border-[rgb(222,226,230)] focus:ring-[#F1B301]'
                    } bg-[rgb(245,249,253)] px-3 py-2.5 text-sm focus:ring-2 focus:border-[#F1B301] focus:outline-none transition-all`}
                    placeholder="João Silva"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      if (errors.name) setErrors({...errors, name: ''})
                    }}
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1 text-sm text-red-600 flex items-center gap-1">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                      </svg>
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="md:col-span-1">
                  <label htmlFor="phone" className="block text-sm font-medium text-[rgb(55,65,81)]">
                    WhatsApp*
                  </label>
                  <input 
                    id="phone"
                    type="tel"
                    className={`mt-1 w-full rounded-md border ${
                      errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-[rgb(222,226,230)] focus:ring-[#F1B301]'
                    } bg-[rgb(245,249,253)] px-3 py-2.5 text-sm focus:ring-2 focus:border-[#F1B301] focus:outline-none transition-all`}
                    placeholder="(66) 99999-9999"
                    value={phone}
                    onChange={(e) => {
                      setPhone(formatPhone(e.target.value))
                      if (errors.phone) setErrors({...errors, phone: ''})
                    }}
                    aria-invalid={errors.phone ? 'true' : 'false'}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                  />
                  {errors.phone && (
                    <p id="phone-error" className="mt-1 text-sm text-red-600 flex items-center gap-1">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                      </svg>
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="md:col-span-1 flex items-end">
                  {!showSecondStage ? (
                    <button 
                      type="button"
                      onClick={handleContinue}
                      className="w-full bg-[#F1B301] hover:bg-[#D99E01] text-white font-bold rounded-lg px-6 py-2.5 text-base shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex items-center gap-2 justify-center"
                    >
                      Continuar →
                    </button>
                  ) : (
                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      aria-label="Agendar serviço grátis agora"
                      className="w-full bg-[#F1B301] hover:bg-[#D99E01] disabled:bg-gray-400 text-white font-bold rounded-lg px-6 py-2.5 text-base shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex items-center gap-2 justify-center disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                          </svg>
                          Agendando...
                        </>
                      ) : (
                        <>
                          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="white">
                            <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
                          </svg>
                          Agendar Agora - Grátis
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* Estágio 2 - Campos Adicionais (Aparece após Continuar) */}
              {showSecondStage && (
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 animate-fadeIn">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[rgb(55,65,81)]">
                      Email
                    </label>
                    <input 
                      id="email"
                      type="email"
                      className="mt-1 w-full rounded-md border border-[rgb(222,226,230)] bg-[rgb(245,249,253)] px-3 py-2.5 text-sm focus:ring-2 focus:ring-[#F1B301] focus:border-[#F1B301] focus:outline-none transition-all"
                      placeholder="seu@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="zip" className="block text-sm font-medium text-[rgb(55,65,81)]">
                      CEP
                    </label>
                    <input 
                      id="zip"
                      type="text"
                      className="mt-1 w-full rounded-md border border-[rgb(222,226,230)] bg-[rgb(245,249,253)] px-3 py-2.5 text-sm focus:ring-2 focus:ring-[#F1B301] focus:border-[#F1B301] focus:outline-none transition-all"
                      placeholder="78000-000"
                      value={zip}
                      onChange={(e) => setZip(formatCEP(e.target.value))}
                    />
                  </div>
                </div>
              )}

              {/* Opt-in WhatsApp */}
              <div className="mt-4 flex items-start gap-2">
                <input 
                  id="sms-opt"
                  type="checkbox"
                  className="mt-0.5 rounded border-[rgb(222,226,230)] text-[#F1B301] focus:ring-[#F1B301]"
                />
                <label htmlFor="sms-opt" className="text-sm text-[rgb(55,65,81)]">
                  Receber novidades e promoções no WhatsApp
                </label>
              </div>

              {/* Termos */}
              <p className="mt-3 text-[rgb(55,65,81)] text-xs leading-relaxed">
                Ao informar seus dados, você concorda em receber comunicações da ServCasa e com nossos{' '}
                <Link href="/termos" className="text-[#F1B301] underline hover:text-[#D99E01]">
                  Termos
                </Link>
                {' '}e{' '}
                <Link href="/privacidade" className="text-[#F1B301] underline hover:text-[#D99E01]">
                  Política de Privacidade
                </Link>
                . Você pode cancelar a qualquer momento.
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Success Notification */}
      {showSuccess && (
        <div className="fixed bottom-4 right-4 z-[200] bg-green-500 text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 animate-slideIn">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
            <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"/>
          </svg>
          <div className="flex flex-col">
            <span className="font-bold">Agendado com sucesso!</span>
            <span className="text-sm text-white/90">Entraremos em contato em breve.</span>
          </div>
        </div>
      )}
    </section>
  )
}
