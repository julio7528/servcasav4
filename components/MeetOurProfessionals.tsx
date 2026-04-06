"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import p1 from '../app/img/prest3.png'
import p2 from '../app/img/prest2.png'
import p3 from '../app/img/prest1.png'
import p4 from '../app/img/prest4.png'
import p5 from '../app/img/prest5.png'

interface Professional {
    id: number
    name: string
    role: string
    photo: any
    reviewCount: number
    ratingVal: number
    themeGradient: string
    city: string
    bio: string
    availability: string
    sla: string
    isOnline: boolean
    headline: string
}

const professionals: Professional[] = [
    {
        id: 1,
        name: "Carlos Silva",
        role: "Eletricista Sênior",
        photo: p1,
        reviewCount: 128,
        ratingVal: 4.9,
        themeGradient: "from-yellow-400 to-orange-500",
        city: "Sinop",
        bio: "Eletricista credenciado pelo Senai, especialista em instalações residenciais e prediais de alta complexidade.",
        availability: "Atende até 19h",
        sla: "SLA de 2 horas",
        isOnline: true,
        headline: "Eletricista há mais de 15 anos",
    },
    {
        id: 2,
        name: "Mariana Souza",
        role: "Especialista em Hidráulica",
        photo: p2,
        reviewCount: 94,
        ratingVal: 4.8,
        themeGradient: "from-blue-500 to-cyan-400",
        city: "Sorriso",
        bio: "Foco em reparos hidráulicos de emergência e manutenção preventiva. Atendimento rápido e limpo.",
        availability: "Atende até 18h",
        sla: "SLA de 3 horas",
        isOnline: false,
        headline: "Soluções em Hidráulica",
    },
    {
        id: 3,
        name: "João Pereira",
        role: "Jardineiro Chefe",
        photo: p3,
        reviewCount: 110,
        ratingVal: 4.9,
        themeGradient: "from-green-500 to-emerald-400",
        city: "Lucas do Rio Verde",
        bio: "Transformo seu jardim em um refúgio. Paisagismo, poda e manutenção completa de áreas verdes.",
        availability: "Atende até 17h",
        sla: "SLA de 24 horas",
        isOnline: true,
        headline: "Paisagismo e Jardinagem",
    },
    {
        id: 4,
        name: "Fernanda Oliveira",
        role: "Pintora Profissional",
        photo: p4,
        reviewCount: 72,
        ratingVal: 4.7,
        themeGradient: "from-purple-500 to-pink-500",
        city: "Sinop",
        bio: "Acabamento fino e pintura decorativa. Trabalho com texturas e efeitos especiais para sua casa.",
        availability: "Atende até 18h",
        sla: "SLA de 48 horas",
        isOnline: true,
        headline: "Pintura e Acabamentos",
    },
    {
        id: 5,
        name: "Roberto Santos",
        role: "Carpinteiro e Marceneiro",
        photo: p5,
        reviewCount: 156,
        ratingVal: 5.0,
        themeGradient: "from-amber-700 to-amber-500",
        city: "Nova Mutum",
        bio: "Móveis planejados e reparos em madeira. Restauração de peças antigas e decks.",
        availability: "Atende até 20h",
        sla: "SLA de 5 dias",
        isOnline: false,
        headline: "Mestre em Madeira",
    },
    {
        id: 6,
        name: "Ana Costa",
        role: "Téc. em Ar Condicionado",
        photo: p1,
        reviewCount: 85,
        ratingVal: 4.8,
        themeGradient: "from-sky-600 to-gray-400",
        city: "Sinop",
        bio: "Instalação, limpeza e manutenção de ar condicionado split e central. Climatização eficiente.",
        availability: "Atende até 18h",
        sla: "SLA de 4 horas",
        isOnline: true,
        headline: "Climatização e Refrigeração",
    },
]

function StarRating({ rating }: { rating: number }) {
    const percentage = (rating / 5) * 100
    return (
        <div className="relative inline-block text-gray-300 text-sm" aria-label={`${rating} de 5 estrelas`}>
            <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => <span key={`empty-${star}`}>★</span>)}
            </div>
            <div className="absolute top-0 left-0 flex gap-0.5 text-yellow-400 overflow-hidden whitespace-nowrap" style={{ width: `${percentage}%` }}>
                {[1, 2, 3, 4, 5].map((star) => <span key={`filled-${star}`}>★</span>)}
            </div>
        </div>
    )
}

function ProfileCard({ pro }: { pro: Professional }) {
    return (
        <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full group">
            {/* 1. Image Section */}
            <div className="relative h-64 w-full bg-gray-100">
                <Image
                    src={pro.photo}
                    alt={pro.name}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                
                {/* Ribbon: Profissional Certificado */}
                <div className="absolute top-4 right-0 bg-[#3e8cbc] text-white text-xs font-bold px-3 py-1 rounded-l-md shadow-md z-10 uppercase tracking-wide">
                    Profissional Certificado
                </div>

                {/* Status Indicator (Overlay) */}
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4 pt-12">
                    <div className="flex items-center gap-2">
                        <span className={`w-3 h-3 rounded-full ${pro.isOnline ? 'bg-green-500 border-2 border-white' : 'bg-gray-400 border-2 border-white'}`}></span>
                        <span className="text-white text-sm font-medium drop-shadow-md">
                            {pro.isOnline ? 'Online agora' : 'Offline há 2 horas'}
                        </span>
                    </div>
                </div>
            </div>

            {/* 2. Info Body */}
            <div className="p-4 flex flex-col flex-grow bg-slate-50">
                {/* Header: Name */}
                <div className="mb-1">
                    <h3 className="text-xl font-extrabold text-gray-900 leading-tight">{pro.name}</h3>
                </div>

                {/* Headline */}
                <div className="mb-4">
                    <p className="text-[#3e8cbc] font-semibold text-sm">{pro.headline}</p>
                </div>

                {/* Split Layout: Details & Bio */}
                <div className="flex gap-4 mb-4 flex-grow">
                    {/* Left Column: Stats & Links */}
                    <div className="w-1/2 flex flex-col gap-2">
                        {/* Pricing */}
                        <div className="mb-1">
                            <span className="text-xs text-gray-500 block">A partir de</span>
                            <div className="flex items-center gap-1">
                                <span className="text-gray-900 font-bold text-sm">A combinar</span>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-gray-400">
                                    <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </div>

                        {/* Ratings */}
                        <div className="flex items-center gap-1 mb-2">
                            <StarRating rating={pro.ratingVal} />
                            <span className="text-xs text-gray-500 underline">({pro.reviewCount})</span>
                        </div>

                        {/* Links */}
                        <div className="flex flex-col gap-1.5">
                            <button className="flex items-center gap-2 text-xs font-medium text-gray-700 hover:text-blue-600 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" />
                                </svg>
                                Ver Perfil
                            </button>
                            <button className="flex items-center gap-2 text-xs font-medium text-gray-700 hover:text-blue-600 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                                </svg>
                                Portfólio
                            </button>
                        </div>

                        {/* Location & Logistics */}
                        <div className="mt-auto pt-2 flex flex-col gap-1">
                            <div className="flex items-center gap-1.5 text-xs text-gray-600">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                </svg>
                                <span className="truncate">{pro.city}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-gray-600">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                                </svg>
                                <span className="truncate">{pro.availability}</span>
                            </div>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="w-px bg-gray-200"></div>

                    {/* Right Column: Bio */}
                    <div className="w-1/2 flex flex-col">
                        <p className="text-xs text-gray-600 leading-relaxed line-clamp-6">
                            {pro.bio}
                        </p>
                        <div className="mt-auto pt-2">
                             <span className="inline-block bg-blue-50 text-blue-700 text-[10px] px-2 py-0.5 rounded border border-blue-100">
                                {pro.sla}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Footer Action */}
                <div className="mt-2">
                    <button className="w-full py-2.5 bg-[#3e8cbc] hover:bg-[#3e8cbc]/90 text-white font-bold rounded shadow-sm hover:shadow transition-all duration-200 flex items-center justify-center gap-2 text-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
                        </svg>
                        Abrir Chamado
                    </button>
                </div>
            </div>
        </div>
    )
}

export default function MeetOurProfessionals() {
    const [startIndex, setStartIndex] = useState(0)
    const [itemsPerPage, setItemsPerPage] = useState(4)

    // Responsive logic to determine how many items to show
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 640) {
                setItemsPerPage(1)
            } else if (window.innerWidth < 1024) {
                setItemsPerPage(2)
            } else if (window.innerWidth < 1280) {
                setItemsPerPage(3)
            } else if (window.innerWidth < 1536) {
                setItemsPerPage(4)
            } else {
                setItemsPerPage(5) // 5 items on 2xl screens
            }
        }

        // Initial call
        handleResize()

        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [])

    const next = () => {
        setStartIndex((prev) => (prev + 1) % professionals.length)
    }

    const prev = () => {
        setStartIndex((prev) => (prev - 1 + professionals.length) % professionals.length)
    }

    // Calculate visible items based on cyclic logic
    const visibleItems = []
    for (let i = 0; i < itemsPerPage; i++) {
        const index = (startIndex + i) % professionals.length
        visibleItems.push(professionals[index])
    }

    const showControls = professionals.length > itemsPerPage

    return (
        <section className="py-16 bg-white">
            <div className="max-w-[1600px] mx-auto px-5 md:px-[40px]">
                {/* Section Header */}
                <div className="sticky top-0 z-20 bg-white flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
                    <div className="text-left">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#333] mb-2">
                            Conheça nossos profissionais
                        </h2>
                        <p className="text-gray-600 max-w-xl">
                            Profissionais verificados e avaliados pela comunidade.
                        </p>
                    </div>
                    
                    {/* Desktop CTA */}
                    <div className="hidden md:block">
                        <button className="text-gray-600 hover:text-blue-600 font-medium text-sm transition-colors">
                            Veja Todos &rarr;
                        </button>
                    </div>
                </div>

                {/* Carousel Container */}
                <div className="relative group">
                    {/* Left Arrow */}
                    {showControls && (
                        <button
                            onClick={prev}
                            className="absolute -left-4 md:-left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-md border border-gray-200 flex items-center justify-center text-gray-600 hover:text-blue-600 hover:scale-110 transition-all duration-200 focus:outline-none"
                            aria-label="Anterior"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                            </svg>
                        </button>
                    )}

                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                        {visibleItems.map((pro, idx) => (
                            <div key={`${pro.id}-${idx}`} className="animate-fadeIn h-full">
                                <ProfileCard pro={pro} />
                            </div>
                        ))}
                    </div>

                    {/* Right Arrow */}
                    {showControls && (
                        <button
                            onClick={next}
                            className="absolute -right-4 md:-right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-md border border-gray-200 flex items-center justify-center text-gray-600 hover:text-blue-600 hover:scale-110 transition-all duration-200 focus:outline-none"
                            aria-label="Próximo"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                            </svg>
                        </button>
                    )}
                </div>

                {/* Mobile CTA */}
                <div className="mt-8 text-center md:hidden">
                    <button className="px-6 py-2 bg-white border border-gray-300 rounded-full text-gray-700 font-medium text-sm hover:bg-gray-50 transition-colors">
                        Veja Todos
                    </button>
                </div>
            </div>
        </section>
    )
}
