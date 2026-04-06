"use client"
import Link from "next/link"

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="16" rx="2" stroke="white" strokeWidth="2" />
      <path d="M16 3v4M8 3v4M3 10h18" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16.5" cy="15.5" r="3.5" stroke="white" strokeWidth="2" />
      <path d="M16.5 13.5v2l1.5 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function LoginArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M10 4a2 2 0 0 0-2 2v3h2V6h8v12h-8v-3H8v3a2 2 0 0 0 2 2h10V4H10z" />
      <path d="M11 12H3m0 0 3-3m-3 3 3 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function AcessoPortal() {
  return (
    <section
      role="region"
      aria-label="Banner de chamada para ação - Abertura de chamados"
      className="w-full bg-[#3e8cbc]"
    >
      <div
        className="max-w-[1400px] mx-auto px-5 md:px-[40px] flex flex-col md:flex-row items-center md:items-center justify-center md:justify-between gap-6 md:gap-[80px] min-h-[100px] md:h-[100px] py-6 md:py-0 sm:px-5 bg-[#3e8cbc]"
        style={{ animation: "fadeSlideIn .6s ease .2s both" }}
      >
        <div className="flex flex-col md:flex-row items-center md:items-center gap-4 md:gap-8 text-center md:text-left">
          <span className="w-[50px] h-[50px] flex items-center justify-center rounded-full border-2 border-white bg-[rgba(255,255,255,0.15)] p-3">
            <CalendarIcon className="w-full h-full" />
          </span>
          <span
            className="text-white font-bold text-[28px] tracking-[0.5px]"
            style={{ textShadow: "0 2px 4px rgba(0,0,0,0.1)" }}
          >
            Abra seu chamado com suporte 24x7
          </span>
        </div>

        <Link
          href="/login"
          aria-label="Acessar sistema de chamados"
          className="bg-[#ffb800] text-[#1a1a1a] text-[16px] font-bold px-[32px] py-[14px] rounded-[6px] border-0 cursor-pointer flex items-center gap-[10px] shadow-[0_4px_12px_rgba(0,0,0,0.2)] transition-all duration-300 ease hover:bg-[#FFC929] hover:-translate-y-[2px] hover:shadow-[0_6px_16px_rgba(0,0,0,0.25)] uppercase tracking-[0.5px]"
        >
          <LoginArrowIcon className="w-5 h-5 mr-[10px]" />
          Acesse o Sistema
        </Link>
      </div>

      <style jsx>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  )
}