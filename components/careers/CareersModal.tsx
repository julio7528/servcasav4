"use client"
import { useEffect } from "react"
import Image, { StaticImageData } from "next/image"

interface CareersModalProps {
  isOpen: boolean
  onClose: () => void
  onSearchJobs: () => void
  imageSrc: string | StaticImageData
  title: string
  children: React.ReactNode
}

export default function CareersModal({
  isOpen,
  onClose,
  onSearchJobs,
  imageSrc,
  title,
  children,
}: CareersModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Header / Image */}
        <div className="relative h-48 sm:h-64 w-full shrink-0">
          <Image 
            src={imageSrc} 
            alt={title} 
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/80 hover:bg-white text-gray-800 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 flex flex-col gap-6">
          <h3 className="text-2xl font-bold text-[#1F2937]">{title}</h3>
          
          <div className="text-gray-600 space-y-4 leading-relaxed">
            {children}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-4 pt-4 border-t border-gray-100">
            <button 
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors flex-1"
            >
              Fechar
            </button>
            <button 
              onClick={onSearchJobs}
              className="px-6 py-3 bg-[#0066CC] text-white font-bold rounded-lg hover:bg-[#0052a3] transition-colors flex-1 shadow-md"
            >
              Ver Vagas Disponíveis
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
