"use client"
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import entrar from '../app/img/entrar.png'
import icone from '../app/img/icone.png'
import logo from '../app/img/logo.png'

export default function HeaderNav() {
  const [hideTopBar, setHideTopBar] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuBtnRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    const onScroll = () => {
      setHideTopBar(window.scrollY > 20)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false)
        if (menuBtnRef.current) menuBtnRef.current.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isMenuOpen])

  return (
    <header className="bg-[#f1c400] dark:bg-surface-dark shadow-sm sticky top-0 z-50">
      <div className={`bg-[#004a8b] ${hideTopBar ? 'fixed top-0 left-0 right-0 z-40' : ''}`}>
        <div className="w-full px-4 relative">
          <div className="absolute inset-0 bg-black/70"></div>
          <div className="relative flex items-center justify-end h-[30px]">
            <Link href="/" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <Image src={icone} alt="Ícone" className="h-4 w-4" />
            </Link>
            <ul className="flex items-center text-white text-xs sm:text-sm">
              <li className="flex items-center gap-1 sm:gap-2">
                <Image src={entrar} alt="Entrar" className="w-3 h-3 sm:w-4 sm:h-4" />
                <a href="#" className="hover:underline">Entrar</a>
              </li>
              <li className="mx-2 sm:mx-3 h-3 w-px bg-[#e1c755] sm:h-4"></li>
              <li><a href="#" className="hover:underline">Cadastrar</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="bg-[rgba(243, 210, 60, 1)]">
        <div className="w-full px-4 relative">
          <div className="flex justify-between items-center py-2 sm:py-[10px]">
            <Link href="/" className="relative z-50">
              <Image alt="Mr. Electric Logo" src={logo} className="h-16 sm:h-[90px] w-auto" priority />
            </Link>
            <div className="hidden lg:flex w-full items-center space-x-4 xl:space-x-6 flex-grow ml-4 xl:ml-8">
              <div className="relative flex-grow max-w-md xl:max-w-lg">
                <input className="pl-4 xl:pl-5 pr-20 xl:pr-24 py-2 sm:py-3 rounded-lg border-none bg-[rgb(245,249,253)] text-xs sm:text-sm focus:ring-[#3e8cbc] focus:border-[#3e8cbc]" placeholder="Procurar Serviços" type="text" />
                <button className="absolute right-1 top-1/2 -translate-y-1/2 h-[calc(100%-0.5rem)] px-3 xl:px-5 bg-[#3e8cbc] text-white rounded-md flex items-center gap-1 text-xs sm:text-sm font-semibold">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  Buscar
                </button>
              </div>
              <div className="flex items-center gap-2 xl:gap-3 text-xs sm:text-sm font-medium text-gray-800 w-full">
                <a className="glb-nav-link text-[rgb(17,24,39)] hover:text-[#3e8cbc] text-base sm:text-lg" style={{fontSize:'1.1rem'}} href="/carreiras">Carreiras</a>
                <span className="text-[rgb(17,24,39)] hidden sm:inline">|</span>
                <a className="glb-nav-link text-[rgb(17,24,39)] hover:text-[#3e8cbc] hidden sm:inline text-base sm:text-lg" style={{fontSize:'1.1rem'}} href="#">Torne-se Prestador</a>
                <span className="text-[rgb(17,24,39)] hidden sm:inline">|</span>
                <a className="glb-nav-link text-[rgb(17,24,39)] hover:text-[#3e8cbc] text-base sm:text-lg" style={{fontSize:'1.1rem'}} href="#">Ofertas</a>
                <span className="text-[rgb(17,24,39)] hidden sm:inline">|</span>
                <a className="glb-nav-link text-[rgb(17,24,39)] hover:text-[#3e8cbc] hidden lg:inline text-base lg:text-lg" style={{fontSize:'1.1rem'}} href="#">Seja Franqueado</a>
                <button className="find-local flex items-center gap-1 hover:text-[#3e8cbc] text-[#3e8cbc] font-bold ml-auto text-xs sm:text-sm" role="tab" title="Find My Local Mr. Electric - open in new tab-modal">
                  <svg className="icon w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 509.287 509.287" fill="#000000" xmlns="http://www.w3.org/2000/svg">
                    <circle style={{ fill: '#3e8cbc' }} cx="254.644" cy="254.644" r="254.644" />
                    <path style={{ fill: '#e1c755' }} d="M441.812,199.375c0,103.417-187.168,298.045-187.168,298.045 c16.615,0-187.168-194.628-187.168-298.045S151.226,12.207,254.644,12.207S441.812,95.958,441.812,199.375z" />
                    <circle style={{ fill: '#3e8cbc' }} cx="254.644" cy="199.375" r="93.584" />
                  </svg>
                  <span>Área de cobertura</span>
                </button>
              </div>
            </div>
            <button
              ref={menuBtnRef}
              className="lg:hidden p-2 rounded-md focus:ring-2 focus:ring-[#3e8cbc]"
              aria-label="Abrir menu"
              aria-controls="mobile-drawer"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(true)}
            >
              <span className="material-icons text-2xl sm:text-3xl">menu</span>
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[60]">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMenuOpen(false)} aria-hidden="true"></div>
          <div
            id="mobile-drawer"
            className="absolute top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white shadow-xl overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
          >
            <div className="p-4 border-b flex items-center justify-between">
              <span className="text-[rgb(17,24,39)] font-bold">Menu</span>
              <button className="p-2 rounded-md focus:ring-2 focus:ring-[#3e8cbc]" aria-label="Fechar menu" onClick={() => setIsMenuOpen(false)}>
                <span className="material-icons text-2xl">close</span>
              </button>
            </div>
            <div className="p-4 space-y-6">
              <div className="flex items-center gap-3">
                <a href="#" className="text-[rgb(31,41,55)] font-medium py-2">Entrar</a>
                <span className="h-5 w-px bg-[#142651]"></span>
                <a href="#" className="text-[rgb(31,41,55)] font-medium py-2">Cadastrar</a>
              </div>
              <div>
                <label className="sr-only" htmlFor="mobile-search">Procurar Serviços</label>
                <div className="relative">
                  <input id="mobile-search" className="w-full pl-4 pr-24 py-3 rounded-lg bg-[rgb(245,249,253)] text-sm focus:ring-[#3e8cbc] focus:border-[#3e8cbc]" placeholder="Procurar Serviços" type="text" />
                  <button className="absolute right-1 top-1/2 -translate-y-1/2 h-[calc(100%-0.5rem)] px-5 bg-[#3e8cbc] text-white rounded-md flex items-center gap-2 text-sm font-semibold">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                    Buscar
                  </button>
                </div>
              </div>
              <nav className="space-y-2">
                <a className="block text-[rgb(55,65,81)] font-bold py-3 px-2 rounded-md hover:text-[#3e8cbc]" href="#">Para sua Casa</a>
                <a className="block text-[rgb(55,65,81)] font-bold py-3 px-2 rounded-md hover:text-[#3e8cbc]" href="#">Prestadores</a>
                <a className="block text-[rgb(55,65,81)] font-bold py-3 px-2 rounded-md hover:text-[#3e8cbc]" href="#">A Empresa</a>
                <a className="block text-[rgb(55,65,81)] font-bold py-3 px-2 rounded-md hover:text-[#3e8cbc]" href="#">Blog</a>
                <a className="block text-[rgb(55,65,81)] font-bold py-3 px-2 rounded-md hover:text-[#3e8cbc]" href="#">Como Funciona</a>
                <a className="block text-[rgb(55,65,81)] font-bold py-3 px-2 rounded-md hover:text-[#3e8cbc]" href="#">Dicas para casa</a>
              </nav>
              <div>
                <button className="find-local w-full flex items-center justify-start gap-2 text-[#3e8cbc] font-bold py-3 px-2" role="tab" title="Find My Local Mr. Electric - open in new tab-modal">
                  <svg className="icon w-5 h-5" viewBox="0 0 509.287 509.287" fill="#000000" xmlns="http://www.w3.org/2000/svg"><circle style={{ fill: '#3e8cbc' }} cx="254.644" cy="254.644" r="254.644" /><path style={{ fill: '#e1c755' }} d="M441.812,199.375c0,103.417-187.168,298.045-187.168,298.045 c16.615,0-187.168-194.628-187.168-298.045S151.226,12.207,254.644,12.207S441.812,95.958,441.812,199.375z" /><circle style={{ fill: '#3e8cbc' }} cx="254.644" cy="199.375" r="93.584" /></svg>
                  <span>Área de cobertura</span>
                </button>
              </div>
              <div className="flex gap-3">
                <a className="flex-1 bg-[#3e8cbc] text-white font-bold py-3 px-4 rounded-md hover:bg-opacity-90 transition flex items-center justify-center gap-2 text-sm" href="#">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                  Agende seu Serviço
                </a>
                <a className="flex-1 text-[#3e8cbc] font-black text-lg flex items-center justify-center gap-2" href="tel:8337738227">
                  <svg className="w-5 h-5 text-[#3e8cbc]" viewBox="0 0 24 24" fill="currentColor"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.86 19.86 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.66 12.66 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.66 12.66 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                  (66) 99682-3277
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
      <nav className="bg-[rgba(243, 210, 60, 1)] border-t border-[#fff]">
        <div className="w-full px-4">
          <div className="flex justify-between items-center py-1 sm:py-1">
            <div className="hidden lg:flex space-x-4 xl:space-x-8">
              <a className="py-2 sm:py-3 text-[#374151] font-bold hover:text-[#3e8cbc] text-xs sm:text-sm" style={{fontSize:'1.05rem'}} href="#">Para sua Casa</a>
              <a className="py-2 sm:py-3 text-[#374151] font-bold hover:text-[#3e8cbc] text-xs sm:text-sm" style={{fontSize:'1.05rem'}} href="#">Prestadores</a>
              <a className="py-2 sm:py-3 text-[#374151] font-bold hover:text-[#3e8cbc] text-xs sm:text-sm" style={{fontSize:'1.05rem'}} href="#">A Empresa</a>
              <a className="py-2 sm:py-3 text-[#374151] font-bold hover:text-[#3e8cbc] text-xs sm:text-sm" style={{fontSize:'1.05rem'}} href="#">Blog</a>
              <a className="py-2 sm:py-3 text-[#374151] font-bold hover:text-[#3e8cbc] text-xs sm:text-sm" style={{fontSize:'1.05rem'}} href="#">Como Funciona</a>
              <a className="py-2 sm:py-3 text-[#374151] font-bold hover:text-[#3e8cbc] text-xs sm:text-sm" style={{fontSize:'1.05rem'}} href="#">Dicas para casa</a>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <a className="bg-[#3e8cbc] text-white font-bold py-1.5 sm:py-2.5 px-3 sm:px-6 rounded-md hover:bg-opacity-90 transition flex items-center gap-1 sm:gap-2 text-xs sm:text-sm" href="#">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span className="hidden sm:inline">Agende seu Serviço</span>
                <span className="sm:hidden">Agendar</span>
              </a>
              <a className="text-[#3e8cbc] font-black text-lg sm:text-2xl flex items-center gap-1 sm:gap-2" href="tel:8337738227">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#3e8cbc]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.86 19.86 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.66 12.66 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.66 12.66 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span className="hidden sm:inline">(66) 99682-3277</span>
                <span className="sm:hidden">(66) 99682-3277</span>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
