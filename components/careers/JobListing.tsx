"use client"

export default function JobListing() {
  return (
    <section id="job-listing" className="w-full py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#0066CC] mb-4">Vagas Disponíveis</h2>
          <p className="text-gray-600">Junte-se ao nosso time de talentos.</p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Unavailable Vacancy Card */}
          <div className="relative bg-white border border-gray-200 rounded-xl shadow-lg p-6 md:p-8 overflow-hidden transition-all duration-300">
            {/* Sash */}
            <div className="absolute top-4 right-[-35px] bg-black text-white text-xs font-bold px-10 py-1 transform rotate-45 z-10 shadow-md">
              VAGA NÃO DISPONÍVEL
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 opacity-70">
              <div>
                <h3 className="text-xl font-bold text-[#1F2937]">
                  Redator (Copywriter)
                </h3>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    Remoto
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    Tempo Integral
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-3 font-medium">Postado em: Novembro 2025</p>
              </div>
              <button 
                disabled 
                className="px-6 py-2 bg-gray-100 text-gray-400 font-semibold rounded-lg cursor-not-allowed border border-gray-200"
              >
                Candidatar-se
              </button>
            </div>
          </div>

          <p className="text-center text-gray-500 mt-8 italic">
            Em breve mais vagas...
          </p>
        </div>
      </div>
    </section>
  )
}
