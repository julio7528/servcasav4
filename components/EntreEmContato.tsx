"use client"
import Image from "next/image";
import { useState } from "react";
import teamPhoto from "../app/img/team-servcasa.png"; // Foto única da equipe
import ScrollAnimationWrapper from "./ScrollAnimationWrapper"

export default function EntreEmContato() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [errors, setErrors] = useState<{[key: string]: string}>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const formatPhone = (v: string) => {
    const d = v.replace(/\D/g, '').slice(0, 11)
    const p1 = d.slice(0, 2)
    const p2 = d.slice(2, 7)
    const p3 = d.slice(7)
    if (d.length <= 2) return `(${p1}`
    if (d.length <= 7) return `(${p1}) ${p2}`
    return `(${p1}) ${p2}-${p3}`
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value)
    setFormData({...formData, phone: formatted})
    if (errors.phone) setErrors({...errors, phone: ''})
  }

  const validate = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!formData.name.trim() || formData.name.trim().split(' ').length < 2) {
      newErrors.name = 'Por favor, insira seu nome completo'
    }
    
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Por favor, insira um email válido'
    }
    
    const phoneDigits = formData.phone.replace(/\D/g, '')
    if (phoneDigits.length !== 11) {
      newErrors.phone = 'Insira um telefone válido com DDD'
    }
    
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Mensagem muito curta (mínimo 10 caracteres)'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validate()) return
    
    setIsSubmitting(true)
    
    // Simulação de envio (substituir com API real)
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setShowSuccess(true)
    
    // Reset após 5 segundos
    setTimeout(() => {
      setShowSuccess(false)
      setFormData({ name: '', email: '', phone: '', message: '' })
    }, 5000)
  }

  return (
    <section 
      id="entre-em-contato" 
      aria-label="Entre em contato com a ServCasa" 
      className="w-full bg-gradient-to-br from-[#F8F9FA] to-[#E5E7EB] py-16 px-6 md:py-20 md:px-8 lg:py-24 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <ScrollAnimationWrapper>
          {/* Título Centralizado */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0066CC] mb-4">
              Entre em Contato
            </h2>
            <p className="text-lg text-[#374151] max-w-2xl mx-auto">
              Nossa equipe está pronta para ajudar você. Respondemos em até <strong className="text-[#F1B301]">2 horas</strong>.
            </p>
          </div>

          {/* Grid Principal */}
          <div className="grid gap-10 lg:gap-16 lg:grid-cols-2 items-start">
            
            {/* COLUNA ESQUERDA - Informações e Equipe */}
            <div className="flex flex-col gap-8">
              
              {/* Foto da Equipe */}
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-2xl ring-4 ring-[#0066CC]/20">
                <Image 
                  src={teamPhoto}
                  alt="Equipe de atendimento ServCasa"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  quality={90}
                />
                {/* Badge sobre a imagem */}
                <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm px-5 py-3 rounded-lg shadow-xl">
                  <p className="text-sm text-[#374151] font-medium">
                    Equipe de <strong className="text-[#0066CC]">Atendimento ServCasa</strong>
                  </p>
                </div>
              </div>

              {/* Cards de Contato Direto */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Card WhatsApp */}
                <a 
                  href="https://wa.me/5566998823277" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-5 bg-white rounded-xl border-2 border-[#E5E7EB] shadow-lg hover:border-[#25D366] hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex-shrink-0 w-14 h-14 bg-[#25D366] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="white">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-medium text-[#6B7280] uppercase tracking-wide">WhatsApp</span>
                    <span className="text-base font-bold text-[#1F2937]">(66) 99882-3277</span>
                    <span className="text-xs text-[#6B7280]">Resposta imediata</span>
                  </div>
                </a>

                {/* Card Email */}
                <a 
                  href="mailto:contato@servcasa.top"
                  className="group flex items-center gap-4 p-5 bg-white rounded-xl border-2 border-[#E5E7EB] shadow-lg hover:border-[#0066CC] hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex-shrink-0 w-14 h-14 bg-[#0066CC] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="white">
                      <path d="M2 4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1l-10 6L2 5V4zm0 4.35l9.45 5.67a1 1 0 0 0 1.1 0L22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35z"/>
                    </svg>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-medium text-[#6B7280] uppercase tracking-wide">Email</span>
                    <span className="text-sm font-bold text-[#1F2937] truncate">contato@servcasa.top</span>
                    <span className="text-xs text-[#6B7280]">Em até 2 horas</span>
                  </div>
                </a>

              </div>

              {/* Horário de Atendimento */}
              <div className="bg-white p-6 rounded-xl border-2 border-[#E5E7EB] shadow-lg">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-[#F1B301] rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="font-bold text-[#1F2937] text-base mb-2">Horário de Atendimento</h3>
                    <p className="text-sm text-[#374151]">
                      <strong>Segunda a Sexta:</strong> 8h às 18h<br/>
                      <strong>Sábado:</strong> 8h às 12h<br/>
                      <strong>Chatbot:</strong> <span className="text-[#F1B301] font-semibold">24/7</span>
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* COLUNA DIREITA - Formulário */}
            <div className="bg-white rounded-xl shadow-2xl border-2 border-[#E5E7EB] p-6 md:p-8">
              
              {/* Cabeçalho do Formulário */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-[#004a8b] mb-2">
                  Envie sua Mensagem
                </h3>
                <p className="text-sm text-[#6B7280]">
                  Preencha o formulário abaixo e nossa equipe retornará em breve.
                </p>
              </div>

              <form className="space-y-5" onSubmit={handleSubmit}>
                
                {/* Campo Nome */}
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-semibold text-[#1F2937] mb-2">
                    Nome Completo <span className="text-red-500">*</span>
                  </label>
                  <input 
                    id="contact-name"
                    type="text"
                    className={`w-full rounded-lg border-2 ${
                      errors.name 
                        ? 'border-red-500 focus:ring-red-500' 
                        : 'border-[#E5E7EB] focus:ring-[#F1B301] focus:border-[#F1B301]'
                    } bg-[#F8FAFB] px-4 py-3 text-base focus:ring-2 focus:outline-none transition-all placeholder:text-gray-400`}
                    placeholder="João Silva"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({...formData, name: e.target.value})
                      if (errors.name) setErrors({...errors, name: ''})
                    }}
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-2 text-sm text-red-600 flex items-center gap-1">
                      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                      </svg>
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Grid: Email e Telefone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  
                  {/* Campo Email */}
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-semibold text-[#1F2937] mb-2">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input 
                      id="contact-email"
                      type="email"
                      className={`w-full rounded-lg border-2 ${
                        errors.email 
                          ? 'border-red-500 focus:ring-red-500' 
                          : 'border-[#E5E7EB] focus:ring-[#F1B301] focus:border-[#F1B301]'
                      } bg-[#F8FAFB] px-4 py-3 text-base focus:ring-2 focus:outline-none transition-all placeholder:text-gray-400`}
                      placeholder="voce@email.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({...formData, email: e.target.value})
                        if (errors.email) setErrors({...errors, email: ''})
                      }}
                      aria-invalid={errors.email ? 'true' : 'false'}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-2 text-sm text-red-600 flex items-center gap-1">
                        <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                        </svg>
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Campo Telefone */}
                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#1F2937] mb-2">
                      Telefone <span className="text-red-500">*</span>
                    </label>
                    <input 
                      id="contact-phone"
                      type="tel"
                      className={`w-full rounded-lg border-2 ${
                        errors.phone 
                          ? 'border-red-500 focus:ring-red-500' 
                          : 'border-[#E5E7EB] focus:ring-[#F1B301] focus:border-[#F1B301]'
                      } bg-[#F8FAFB] px-4 py-3 text-base focus:ring-2 focus:outline-none transition-all placeholder:text-gray-400`}
                      placeholder="(66) 99882-3277"
                      value={formData.phone}
                      onChange={handlePhoneChange}
                      aria-invalid={errors.phone ? 'true' : 'false'}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                    />
                    {errors.phone && (
                      <p id="phone-error" className="mt-2 text-sm text-red-600 flex items-center gap-1">
                        <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                        </svg>
                        {errors.phone}
                      </p>
                    )}
                  </div>

                </div>

                {/* Campo Mensagem */}
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-[#1F2937] mb-2">
                    Mensagem <span className="text-red-500">*</span>
                  </label>
                  <textarea 
                    id="contact-message"
                    rows={5}
                    className={`w-full rounded-lg border-2 ${
                      errors.message 
                        ? 'border-red-500 focus:ring-red-500' 
                        : 'border-[#E5E7EB] focus:ring-[#F1B301] focus:border-[#F1B301]'
                    } bg-[#F8FAFB] px-4 py-3 text-base focus:ring-2 focus:outline-none transition-all placeholder:text-gray-400 resize-none`}
                    placeholder="Conte-nos como podemos ajudar você..."
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({...formData, message: e.target.value})
                      if (errors.message) setErrors({...errors, message: ''})
                    }}
                    aria-invalid={errors.message ? 'true' : 'false'}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-2 text-sm text-red-600 flex items-center gap-1">
                      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                      </svg>
                      {errors.message}
                    </p>
                  )}
                  <p className="mt-2 text-xs text-[#6B7280]">
                    Mínimo 10 caracteres • Máximo 500 caracteres
                  </p>
                </div>

                {/* Botão de Envio - Amarelo */}
                <div className="pt-2">
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#F1B301] hover:bg-[#D99E01] disabled:bg-gray-400 text-white font-bold rounded-lg px-6 py-4 text-base shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl disabled:cursor-not-allowed flex items-center gap-3 justify-center"
                    aria-label="Enviar mensagem de contato"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                        </svg>
                        Enviando...
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="white">
                          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                        </svg>
                        Enviar Mensagem
                      </>
                    )}
                  </button>
                  
                  {/* Informação de Resposta */}
                  <p className="mt-3 text-center text-xs text-[#6B7280]">
                    ⚡ Respondemos em até <strong className="text-[#F1B301]">2 horas</strong> durante horário comercial
                  </p>
                </div>

              </form>
            </div>

          </div>
        </ScrollAnimationWrapper>
      </div>

      {/* Notificação de Sucesso */}
      {showSuccess && (
        <div className="fixed bottom-6 right-6 z-[200] bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-slideIn max-w-sm">
          <svg className="w-7 h-7 flex-shrink-0" viewBox="0 0 24 24" fill="white">
            <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"/>
          </svg>
          <div className="flex flex-col">
            <span className="font-bold text-base">Mensagem Enviada!</span>
            <span className="text-sm text-white/90">Responderemos em até 2 horas.</span>
          </div>
        </div>
      )}
    </section>
  )
}
