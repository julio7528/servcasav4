"use client"
import { useEffect, useRef, useState } from "react"

interface ScrollAnimationWrapperProps {
  children: React.ReactNode
  className?: string
  delay?: number // delay in ms
  fromClass?: string // initial state classes
  toClass?: string // entered state classes
}

export default function ScrollAnimationWrapper({ children, className = "", delay = 0, fromClass, toClass }: ScrollAnimationWrapperProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect() // Animate only once
        }
      },
      { threshold: 0.1 } // Trigger when 10% visible
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out transform ${
        isVisible ? (toClass ?? "opacity-100 translate-y-0") : (fromClass ?? "opacity-0 translate-y-10")
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
