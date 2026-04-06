"use client"
import { useEffect, useState } from "react"

export default function CookieConsent() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem("servcasa_cookie_consent")
    if (!consent) {
      setShow(true)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem("servcasa_cookie_consent", "accepted")
    setShow(false)
  }

  const handleReject = () => {
    localStorage.setItem("servcasa_cookie_consent", "rejected")
    setShow(false)
  }

  if (!show) return null

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-[0_-4px_10px_rgba(0,0,0,0.1)] z-50 p-4 md:p-6 animate-slideUp">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-gray-600">
          <p>
            Nós utilizamos cookies para melhorar sua experiência de navegação. Ao continuar, você concorda com nossa{" "}
            <a href="#" className="text-[#0066CC] underline hover:text-[#004a8b]">Política de Privacidade</a>.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleReject}
            className="px-4 py-2 text-sm font-semibold text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Recusar
          </button>
          <button
            onClick={handleAccept}
            className="px-4 py-2 text-sm font-bold text-white bg-[#0066CC] rounded-lg hover:bg-[#0052a3] transition-colors shadow-md"
          >
            Aceitar
          </button>
        </div>
      </div>
    </div>
  )
}
