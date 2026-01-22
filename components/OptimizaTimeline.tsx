'use client'

import { useEffect, useRef, useState } from 'react'

interface TimelineItem {
  period: string
  title: string
  description: string
  deliverable: string
}

const timelineItems: TimelineItem[] = [
  {
    period: 'INICIO — Semana 0',
    title: 'Alineamos el punto de partida',
    description: 'Definimos objetivos, limitaciones y el mapa real de tu clínica.',
    deliverable: 'Hoja de ruta 90 días.'
  },
  {
    period: 'FEBRERO — Diagnóstico y dirección',
    title: 'Sabes exactamente qué tocar y por qué',
    description: 'Auditamos tu clínica y detectamos los cuellos de botella que te secuestran.',
    deliverable: 'Diagnóstico + prioridades.'
  },
  {
    period: 'MARZO — Reestructuración y ejecución',
    title: 'Pasas de sesiones sueltas a un modelo vendible',
    description: 'Diseñamos metodología, programas de alto valor y estructura de entrega.',
    deliverable: 'Metodología + Programas.'
  },
  {
    period: 'ABRIL — Ajuste y consolidación',
    title: 'Tu equipo ejecuta sin depender de ti',
    description: 'Implantamos roles, procesos, métricas y sistema de seguimiento.',
    deliverable: 'Sistema operativo + KPIs.'
  },
  {
    period: 'MAYO — Cierre presencial (Mastermind)',
    title: 'BONUS EXTRA ESPECIAL',
    description: 'Mastermind de cierre de programa con todo tu equipo un día entero en formación de ventas. "Enseñamos a vender a tu equipo"',
    deliverable: 'Equipo formado en ventas + Plan 90 días siguiente.'
  },
]

export default function OptimizaTimeline() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const timelineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Animar items uno por uno con delay
          timelineItems.forEach((_, index) => {
            setTimeout(() => {
              setVisibleItems((prev) => [...prev, index])
            }, index * 300) // 300ms de delay entre cada item
          })
        }
      },
      { threshold: 0.1 }
    )

    if (timelineRef.current) {
      observer.observe(timelineRef.current)
    }

    return () => {
      if (timelineRef.current) {
        observer.unobserve(timelineRef.current)
      }
    }
  }, [])

  return (
    <div ref={timelineRef}>
      {/* Desktop Timeline - Vertical con alternos */}
      <div className="hidden md:block py-16">
        <div className="relative max-w-5xl mx-auto">
          {/* Línea vertical central - termina antes de la flecha */}
          <div className="absolute left-1/2 top-0 w-px transform -translate-x-1/2" style={{ backgroundColor: 'rgba(212, 175, 55, 0.3)', height: 'calc(100% - 4rem)' }}></div>
          
          {/* Items alternos */}
          <div className="relative space-y-24">
            {timelineItems.map((item, index) => {
              const isLeft = index % 2 === 0
              const isVisible = visibleItems.includes(index)
              const isLast = index === timelineItems.length - 1
              const isGreen = isLast && isVisible
              
              return (
                <div 
                  key={index} 
                  className={`relative transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                >
                  {/* Nodo central */}
                  <div
                    className={`absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full z-10 transition-all duration-500`}
                    style={{ 
                      backgroundColor: isGreen ? '#10b981' : '#D4AF37', 
                      top: '0.5rem',
                      transform: isVisible ? 'translateX(-50%) scale(1)' : 'translateX(-50%) scale(0)'
                    }}
                  ></div>
                  
                  {/* Contenido alterno */}
                  <div className={`flex ${isLeft ? 'justify-start' : 'justify-end'}`}>
                    <div className={`w-[45%] ${isLeft ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                      <div 
                        className="text-xs font-semibold uppercase tracking-wider mb-4 transition-colors duration-500" 
                        style={{ color: isGreen ? '#10b981' : '#D4AF37' }}
                      >
                        {item.period}
                      </div>
                      <h3 className={`text-xl font-bold mb-3 transition-colors duration-500 ${isGreen ? 'text-green-400' : 'text-white'}`}>
                        {item.title}
                      </h3>
                      <p className="text-white/80 mb-4 leading-relaxed">
                        {item.description}
                      </p>
                      <div className="text-sm text-white/70">
                        <span className="font-semibold">Entregable:</span> {item.deliverable}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Mobile Timeline - Vertical simple */}
      <div className="md:hidden py-12">
        <div className="relative pl-8">
          {/* Línea vertical izquierda - termina antes de la flecha */}
          <div className="absolute left-3 top-0 w-px" style={{ backgroundColor: 'rgba(212, 175, 55, 0.3)', height: 'calc(100% - 4rem)' }}></div>
          
          {/* Items */}
          <div className="space-y-16">
            {timelineItems.map((item, index) => {
              const isVisible = visibleItems.includes(index)
              const isLast = index === timelineItems.length - 1
              const isGreen = isLast && isVisible
              
              return (
                <div 
                  key={index} 
                  className={`relative transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                >
                  {/* Nodo */}
                  <div
                    className={`absolute left-0 w-4 h-4 rounded-full transform -translate-x-1/2 z-10 transition-all duration-500`}
                    style={{ 
                      backgroundColor: isGreen ? '#10b981' : '#D4AF37', 
                      top: '0.5rem',
                      transform: isVisible ? 'translateX(-50%) scale(1)' : 'translateX(-50%) scale(0)'
                    }}
                  ></div>
                  
                  {/* Contenido */}
                  <div className="pl-6">
                    <div 
                      className="text-xs font-semibold uppercase tracking-wider mb-4 transition-colors duration-500" 
                      style={{ color: isGreen ? '#10b981' : '#D4AF37' }}
                    >
                      {item.period}
                    </div>
                    <h3 className={`text-lg font-bold mb-3 transition-colors duration-500 ${isGreen ? 'text-green-400' : 'text-white'}`}>
                      {item.title}
                    </h3>
                    <p className="text-white/80 mb-4 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="text-sm text-white/70">
                      <span className="font-semibold">Entregable:</span> {item.deliverable}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
      
      {/* Flecha final y frase de cierre */}
      <div className="pt-20 pb-16" style={{ backgroundColor: '#D4AF37', marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)', width: '100vw', maxWidth: '100vw' }}>
        {/* Desktop: Flecha centrada */}
        <div className="hidden md:flex flex-col items-center max-w-6xl mx-auto px-4">
          <svg className="w-8 h-8 mb-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#001f3f' }}>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
          <div className="text-center space-y-2">
            <p className="text-3xl md:text-4xl font-bold leading-tight" style={{ color: '#001f3f' }}>
              En mayo, tu clínica deja de depender de ti.
            </p>
            <p className="text-xl md:text-2xl font-semibold underline text-white">
              Funciona con sistema, equipo y control.
            </p>
          </div>
        </div>
        
        {/* Mobile: Flecha y frase */}
        <div className="md:hidden flex flex-col items-center px-4">
          <svg className="w-8 h-8 mb-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#001f3f' }}>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
          <div className="text-center space-y-2">
            <p className="text-2xl font-bold leading-tight" style={{ color: '#001f3f' }}>
              En mayo, tu clínica deja de depender de ti.
            </p>
            <p className="text-lg font-semibold underline text-white">
              Funciona con sistema, equipo y control.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
