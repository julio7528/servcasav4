import Image from 'next/image'
import Link from 'next/link'
import logo2 from '../app/img/logo2.png'

export default function Footer() {
  return (
    <footer id="footer" className="text-[#1a1a1a]">
      <div className="bg-[#F5F5F5] py-[60px] px-[40px]">
        <div className="max-w-[1400px] mx-auto grid gap-[50px] items-start grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-[20px]">
              <Image src={logo2} alt="ServCasa Logo" width={logo2.width} height={logo2.height} className="w-[200px] h-auto" />
            </div>
            <div className="flex items-center gap-[10px] text-[#0066CC] text-[22px] font-bold mb-[25px]">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4.5a1 1 0 0 1 1-1H7.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>
              (66) 99682-3277
            </div>
            <div className="flex items-center gap-[15px]">
              <a href="https://instagram.com/servcasa" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex items-center justify-center w-[38px] h-[38px] rounded bg-[linear-gradient(45deg,#f09433_0%,#e6683c_25%,#dc2743_50%,#cc2366_75%,#bc1888_100%)] transition-transform hover:scale-[1.15]">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="white"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm6.406-1.683a1.44 1.44 0 1 0 0 2.879 1.44 1.44 0 0 0 0-2.879z"/></svg>
              </a>
              <a href="https://tiktok.com/@servcasa" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="inline-flex items-center justify-center w-[38px] h-[38px] rounded bg-black transition-transform hover:scale-[1.15]">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="white"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
              </a>
              <a href="https://linkedin.com/company/servcasa" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex items-center justify-center w-[38px] h-[38px] rounded bg-[#0A66C2] transition-transform hover:scale-[1.15]">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="white"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a href="https://wa.me/5566999999999" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="inline-flex items-center justify-center w-[38px] h-[38px] rounded bg-[#25D366] transition-transform hover:scale-[1.15]">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <div className="text-[16px] font-bold text-[#1a1a1a] mb-[20px] tracking-[0.5px] uppercase">SERVIÇOS</div>
            <div className="flex flex-col gap-[6px]">
              <Link href="/servicos/residencial" className="block text-[#555555] text-[15px] leading-[2.2] hover:text-[#0066CC]">Residencial</Link>
              <Link href="/servicos/comercial" className="block text-[#555555] text-[15px] leading-[2.2] hover:text-[#0066CC]">Comercial</Link>
            </div>
          </div>

          <div>
            <div className="text-[16px] font-bold text-[#1a1a1a] mb-[20px] tracking-[0.5px] uppercase">EMPRESA</div>
            <div className="flex flex-col gap-[6px]">
              <Link href="/trabalhe-conosco" className="block text-[#555555] text-[15px] leading-[2.2] hover:text-[#0066CC]">Trabalhe Conosco</Link>
              <Link href="/sobre" className="block text-[#555555] text-[15px] leading-[2.2] hover:text-[#0066CC]">Sobre a Empresa</Link>
              <Link href="/prestadores" className="block text-[#555555] text-[15px] leading-[2.2] hover:text-[#0066CC]">Contato para Prestadores</Link>
              <Link href="/franquia" className="block text-[#555555] text-[15px] leading-[2.2] hover:text-[#0066CC]">Tenha uma Franquia</Link>
            </div>
          </div>

          <div>
            <div className="text-[16px] font-bold text-[#1a1a1a] mb-[20px] tracking-[0.5px] uppercase">RECURSOS</div>
            <div className="flex flex-col gap-[6px]">
              <Link href="/servicos" className="block text-[#555555] text-[15px] leading-[2.2] hover:text-[#0066CC]">Tipos de Serviços</Link>
              <Link href="/blog" className="block text-[#555555] text-[15px] leading-[2.2] hover:text-[#0066CC]">Blog</Link>
              <Link href="/como-funciona" className="block text-[#555555] text-[15px] leading-[2.2] hover:text-[#0066CC]">Como Funciona</Link>
              <Link href="/dicas" className="block text-[#555555] text-[15px] leading-[2.2] hover:text-[#0066CC]">Dicas para Casa</Link>
              <Link href="/pagamento" className="block text-[#555555] text-[15px] leading-[2.2] hover:text-[#0066CC]">Formas de Pagamento</Link>
              <Link href="/ofertas" className="block text-[#555555] text-[15px] leading-[2.2] hover:text-[#0066CC]">Ofertas</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#F5F5F5] px-[40px]">
        <div className="max-w-[1400px] mx-auto h-px bg-[#D1D5DB]"></div>
      </div>

      <div className="bg-white py-[40px] px-[40px]">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-[13px] leading-[1.8] text-[#1a1a1a] text-center mb-[25px] max-w-[1200px] mx-auto">Atualmente, este produto e serviço atua apenas no estado de Mato Grosso e segue as diretrizes da legislação estadual.</p>
          <p className="text-[13px] text-center text-[#666666] italic mb-[30px]">Uma empresa de segurança e agilidade</p>
          <div className="flex justify-center gap-[25px] flex-wrap mb-[25px]">
            <Link href="/termos-de-uso" className="text-[#0066CC] text-[14px] font-semibold hover:text-[#0052A3]">Termos de Uso</Link>
            <Link href="/politica-de-privacidade" className="text-[#0066CC] text-[14px] font-semibold hover:text-[#0052A3]">Política de Privacidade</Link>
            <Link href="/acessibilidade" className="text-[#0066CC] text-[14px] font-semibold hover:text-[#0052A3]">Acessibilidade</Link>
            <Link href="/nao-venda-informacao" className="text-[#0066CC] text-[14px] font-semibold hover:text-[#0052A3]">Não Venda Minha Informação</Link>
            <Link href="/direitos-privacidade" className="text-[#0066CC] text-[14px] font-semibold flex items-center gap-[6px] hover:text-[#0052A3]"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l7 4v6c0 5-3.5 9.74-7 10-3.5-.26-7-5-7-10V6l7-4zm0 4.18L7 7.5V12c0 4.03 2.7 7.72 5 8 2.3-.28 5-3.97 5-8V7.5l-5-1.32zM12 11a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/></svg>Seus Direitos de Privacidade</Link>
          </div>
          <p className="text-[12px] leading-[1.8] text-[#666666] text-center max-w-[1100px] mx-auto">© 2025 ServCasa. Todos os direitos reservados. ServCasa é uma marca registrada. Este site e todo o seu conteúdo estão protegidos pela legislação brasileira aplicável, incluindo leis dos estados onde cada franquia opera de forma independente. Os serviços podem variar por localização. Nossas chamadas e atendimentos presenciais são gravados para fins de qualidade e treinamento.</p>
        </div>
      </div>
    </footer>
  )
}
