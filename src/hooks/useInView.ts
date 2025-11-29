import { useEffect, useRef, useState } from 'react'

interface UseInViewOptions {
  threshold?: number
  triggerOnce?: boolean
  rootMargin?: string
}

export function useInView({ threshold = 0.1, triggerOnce = true, rootMargin = '50px' }: UseInViewOptions = {}) {
  const ref = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    // Optimización: Verificar si IntersectionObserver está disponible
    if (!('IntersectionObserver' in window)) {
      // Fallback: Mostrar todo inmediatamente en navegadores antiguos
      setIsInView(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Usar requestIdleCallback para optimizar el rendimiento
          if ('requestIdleCallback' in window) {
            requestIdleCallback(() => {
              setIsInView(true)
            })
          } else {
            setIsInView(true)
          }
          
          if (triggerOnce && ref.current) {
            observer.unobserve(ref.current)
          }
        }
      },
      { 
        threshold,
        // Optimización: rootMargin para pre-cargar antes de que sea visible
        rootMargin 
      }
    )

    const element = ref.current
    if (element) {
      observer.observe(element)
    }

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [threshold, triggerOnce, rootMargin])

  return { ref, isInView }
}

