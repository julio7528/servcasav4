"use client"
import Image from "next/image"
import heropessoa1 from "../app/img/heropessoa1.jpg"
import heropessoa2 from "../app/img/heropessoa2.jpg"
import heropessoa3 from "../app/img/heropessoa3.jpg"
import ScrollAnimationWrapper from "./ScrollAnimationWrapper"

type Review = {
  id: string
  name: string
  img: any
  rating: number
  text: string
}

const reviews: Review[] = [
  { id: "review_1", name: "Raí", img: heropessoa1, rating: 5, text: "Recomendo 100%." },
  { id: "review_2", name: "Valdeci", img: heropessoa2, rating: 5, text: "Fui bem atendido pela equipe servcasa é bem organizado." },
  { id: "review_3", name: "lucinalva", img: heropessoa3, rating: 5, text: "Pontual, prifissional, conhecedor e respeitoso." },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-[3px] text-[#FFB800]">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className="w-4 h-4" viewBox="0 0 24 24" fill={i < count ? "#FFB800" : "#E5E7EB"}><path d="M12 .587l3.668 7.431 8.2 1.193-5.934 5.788 1.401 8.168L12 18.896l-7.335 3.971 1.401-8.168L.132 9.211l8.2-1.193L12 .587z"/></svg>
      ))}
    </div>
  )
}

function ReviewCard({ r }: { r: Review }) {
  return (
    <div className="bg-white p-[30px] rounded-[12px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-transform duration-300">
      <div className="flex items-center gap-3 mb-[15px]">
        <span className="w-[60px] h-[60px] rounded-full overflow-hidden inline-block">
          <Image src={r.img} alt={r.name} width={60} height={60} className="w-[60px] h-[60px] object-cover" />
        </span>
        <div>
          <div className="text-[18px] font-bold text-[#1a1a1a] mb-[4px]">{r.name}</div>
          <Stars count={r.rating} />
        </div>
      </div>
      <div className="text-[15px] leading-[1.6] text-[#333333]">{r.text}</div>
    </div>
  )
}

export default function ReviewSession() {
  return (
    <section role="region" aria-label="ServCasa - Avaliações de Clientes" className="w-full bg-[#E8F2FA] py-[80px] px-[40px]">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="text-[36px] font-bold text-[#0066CC] text-center mb-[30px]">ServCasa - Avaliações de Clientes</h2>
        <button className="block mx-auto mb-[50px] border-2 border-[#0066CC] text-[#0066CC] px-[32px] py-[12px] rounded-[8px] text-[16px] font-semibold transition-all hover:bg-[#0066CC] hover:text-white">Ver Todas as Avaliações</button>
        <div className="grid gap-[30px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, index) => (
            <ScrollAnimationWrapper key={r.id} delay={index * 100}>
              <ReviewCard r={r} />
            </ScrollAnimationWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}