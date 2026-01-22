import CalendlyEmbed from '@/components/CalendlyEmbed'
import Header from '@/components/Header'
import OptimizaTimeline from '@/components/OptimizaTimeline'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      {/* BLOQUE 1 — HERO */}
      <section className="pt-48 pb-24 px-4 text-white relative overflow-hidden" style={{ backgroundColor: '#001f3f' }}>
        {/* Elementos decorativos de fondo */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-72 h-72 rounded-full" style={{ backgroundColor: '#D4AF37', filter: 'blur(80px)' }}></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full" style={{ backgroundColor: '#D4AF37', filter: 'blur(100px)' }}></div>
        </div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          {/* Badge superior */}
          <div className="inline-block mb-6 px-4 py-2 rounded-full text-sm font-semibold tracking-wide uppercase" style={{ backgroundColor: '#dc2626', color: '#ffffff', border: '1px solid #dc2626' }}>
            PROGRAMA CERRADO · LIMITADO A 10 CLÍNICAS · PRÓXIMO EN FEBRERO
          </div>
          
          {/* Título principal */}
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight text-white">
            De clínica dependiente del dueño
            <br />
            <div className="flex justify-center items-center my-4">
              <svg className="w-8 h-8 md:w-12 md:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
            <span className="block mt-2" style={{ color: '#D4AF37' }}>
              a negocio rentable con equipo y procesos eficientes
            </span>
            <div className="flex justify-center items-center my-4">
              <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
            <div className="flex items-center justify-center mt-4">
              <div className="inline-flex items-center gap-3 px-6 py-4 rounded-lg border-2" style={{ backgroundColor: 'rgba(212, 175, 55, 0.1)', borderColor: '#D4AF37' }}>
                <svg className="w-6 h-6 md:w-8 md:h-8 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="text-3xl md:text-5xl font-bold text-white">en 90 días.</span>
              </div>
            </div>
          </h1>
          
          {/* Subtítulo */}
          <p className="text-xl md:text-2xl mb-12 text-white/90 font-light max-w-3xl mx-auto leading-relaxed">
            OPTIMIZA es un programa 1:1 cerrado para dueños de clínicas que facturan entre <strong className="text-white">100K y 500K</strong> y sienten que su clínica depende demasiado de ellos.
          </p>

          {/* Beneficios destacados */}
          <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border" style={{ borderColor: 'rgba(212, 175, 55, 0.2)' }}>
              <div className="text-4xl mb-3">❌</div>
              <p className="text-lg font-semibold text-white">Dejar de ser el cuello de botella</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border" style={{ borderColor: 'rgba(212, 175, 55, 0.2)' }}>
              <div className="text-4xl mb-3">⚙️</div>
              <p className="text-lg font-semibold text-white">Que el equipo funcione con criterio</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border" style={{ borderColor: 'rgba(212, 175, 55, 0.2)' }}>
              <div className="text-4xl mb-3">🧠</div>
              <p className="text-lg font-semibold text-white">Tener un modelo claro y replicable</p>
            </div>
          </div>

          {/* CTA principal */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#acceso"
              className="inline-block px-10 py-5 rounded-lg font-bold text-xl transition-all transform hover:scale-105 shadow-lg"
              style={{ backgroundColor: '#D4AF37', color: '#001f3f' }}
            >
              👉 Solicitar acceso a OPTIMIZA
            </a>
            <a
              href="#acceso"
              className="inline-block px-8 py-5 rounded-lg font-semibold text-lg transition-all border-2 hover:bg-white/10"
              style={{ borderColor: '#D4AF37', color: '#D4AF37' }}
            >
              Conocer más →
            </a>
          </div>

          {/* Indicador de scroll */}
          <div className="mt-16 flex flex-col items-center">
            <p className="text-sm text-white/60 mb-2">Descubre cómo</p>
            <div className="w-6 h-10 rounded-full border-2 flex items-start justify-center p-2" style={{ borderColor: 'rgba(212, 175, 55, 0.5)' }}>
              <div className="w-1 h-3 rounded-full animate-bounce" style={{ backgroundColor: '#D4AF37' }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 2 — IDENTIFICACIÓN / EMPATÍA */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          {/* Título */}
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center" style={{ color: '#001f3f' }}>
            Si tu clínica funciona… pero tú estás agotado, sigue leyendo.
          </h2>

          {/* Estructura en dos columnas */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Columna izquierda — EL PROBLEMA */}
            <div>
              <h3 className="text-lg font-bold uppercase tracking-wider mb-6 text-left" style={{ color: '#dc2626' }}>
                EL PROBLEMA
              </h3>
              <ul className="space-y-3 text-lg">
                <li className="flex items-start">
                  <span className="mr-3 flex-shrink-0" style={{ color: '#D4AF37' }}>•</span>
                  <span className="text-gray-900">Todo pasa por ti</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 flex-shrink-0" style={{ color: '#D4AF37' }}>•</span>
                  <span className="text-gray-900">El equipo no avanza solo</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 flex-shrink-0" style={{ color: '#D4AF37' }}>•</span>
                  <span className="text-gray-900">Mucho trabajo, poco margen</span>
                </li>
              </ul>
            </div>

            {/* Columna derecha — LA CONSECUENCIA */}
            <div>
              <h3 className="text-lg font-bold uppercase tracking-wider mb-6 text-left" style={{ color: '#dc2626' }}>
                LA CONSECUENCIA
              </h3>
              <ul className="space-y-3 text-lg">
                <li className="flex items-start">
                  <span className="mr-3 flex-shrink-0" style={{ color: '#D4AF37' }}>•</span>
                  <span className="text-gray-900">Te conviertes en el cuello de botella</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 flex-shrink-0" style={{ color: '#D4AF37' }}>•</span>
                  <span className="text-gray-900">Delegar es un caos</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 flex-shrink-0" style={{ color: '#D4AF37' }}>•</span>
                  <span className="text-gray-900">El crecimiento se frena</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Flecha hacia frase final */}
          <div className="flex justify-center py-4 mb-8">
            <svg className="w-8 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#9ca3af' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>

          {/* Frase final destacada */}
          <div className="pt-8">
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 py-6 px-6 md:py-8 md:px-8 rounded-lg" style={{ backgroundColor: 'rgba(212, 175, 55, 0.08)' }}>
              <div className="flex-shrink-0">
                <img 
                  src="/fr-tip.svg" 
                  alt="Verificación" 
                  className="w-24 h-24 md:w-32 md:h-32"
                />
              </div>
              <p className="text-xl md:text-2xl lg:text-3xl font-bold text-center md:text-left flex-1" style={{ color: '#001f3f' }}>
                El problema no es tu clínica, ni tu equipo.
                <br />
                El problema es que funciona sin <span style={{ color: '#D4AF37' }}>sistemas</span>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 3 — REENCUADRE DEL PROBLEMA */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Titular principal */}
          <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center leading-tight">
            <span style={{ color: '#dc2626' }}>
              No necesitas <span style={{ textDecoration: 'line-through' }}>más pacientes</span>.
            </span>
            <br />
            <span style={{ color: '#001f3f' }}>Necesitas un modelo que no dependa de ti.</span>
          </h2>

          {/* Texto explicativo secundario */}
          <p className="text-lg md:text-xl mb-12 text-center text-gray-600 max-w-2xl mx-auto">
            La mayoría de clínicas entre 100K y 500K no tienen un problema de trabajo, tienen un problema de estructura.
          </p>

          {/* Bloque visual sin bullets */}
          <div className="space-y-6 mb-16 max-w-2xl mx-auto">
            <div className="text-center py-4 border-b" style={{ borderColor: 'rgba(0, 31, 63, 0.1)' }}>
              <p className="text-xl text-gray-900">❌ Crecen a base de horas</p>
            </div>
            <div className="text-center py-4 border-b" style={{ borderColor: 'rgba(0, 31, 63, 0.1)' }}>
              <p className="text-xl text-gray-900">❌ Venden sesiones sueltas</p>
            </div>
            <div className="text-center py-4 border-b" style={{ borderColor: 'rgba(0, 31, 63, 0.1)' }}>
              <p className="text-xl text-gray-900">❌ Contratan sin sistema</p>
            </div>
            <div className="text-center py-4">
              <p className="text-xl text-gray-900">❌ El dueño se convierte en el cuello de botella</p>
            </div>
          </div>

          {/* Separación visual */}
          <div className="flex justify-center mb-12">
            <svg className="w-10 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>

          {/* Cierre destacado como punto de giro */}
          <div className="text-center">
            <p className="text-2xl md:text-3xl font-bold" style={{ color: '#D4AF37' }}>
              OPTIMIZA existe para romper ese ciclo.
            </p>
          </div>
        </div>
      </section>

      {/* BLOQUE 4 — QUÉ ES OPTIMIZA */}
      <section className="py-24 px-4 text-white" style={{ backgroundColor: '#001f3f' }}>
        <div className="max-w-6xl mx-auto">
          {/* Titular separado visualmente */}
          <div className="mb-20">
            <div className="flex flex-col items-center gap-2 mb-4">
              <img 
                src="/optimiza-blanco.svg" 
                alt="OPTIMIZA" 
                className="h-24 md:h-32 w-auto"
              />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-center leading-tight">
              no es una formación.
              <br />
              <span style={{ color: '#D4AF37' }}>Es una reestructuración real de tu clínica.</span>
            </h2>
          </div>

          {/* Bloques o cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {/* Metodología propia */}
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-lg border" style={{ borderColor: 'rgba(212, 175, 55, 0.2)' }}>
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 className="text-xl font-bold text-white">Metodología propia</h3>
              </div>
              <p className="text-white/80 text-sm leading-relaxed">Definimos tu metodología clínica única, no una copia de otros modelos.</p>
            </div>

            {/* Fisioterapia de Alto Valor */}
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-lg border" style={{ borderColor: 'rgba(212, 175, 55, 0.2)' }}>
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                <h3 className="text-xl font-bold text-white">Fisioterapia de Alto Valor</h3>
              </div>
              <p className="text-white/80 text-sm leading-relaxed">Te ayudamos a diseñar programas que sustituyen el sistema "sesión por sesión" para aumentar tu rentabilidad y tu margen.</p>
            </div>

            {/* Procesos y roles claros */}
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-lg border" style={{ borderColor: 'rgba(212, 175, 55, 0.2)' }}>
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <h3 className="text-xl font-bold text-white">Procesos y roles claros</h3>
              </div>
              <p className="text-white/80 text-sm leading-relaxed">Creamos sistemas que tu equipo puede ejecutar sin depender de ti.</p>
            </div>

            {/* Equipo alineado */}
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-lg border" style={{ borderColor: 'rgba(212, 175, 55, 0.2)' }}>
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <h3 className="text-xl font-bold text-white">Equipo alineado</h3>
              </div>
              <p className="text-white/80 text-sm leading-relaxed">Construimos un equipo con criterio, roles definidos y cultura compartida.</p>
            </div>

            {/* Control y rentabilidad */}
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-lg border" style={{ borderColor: 'rgba(212, 175, 55, 0.2)' }}>
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <h3 className="text-xl font-bold text-white">Control y rentabilidad</h3>
              </div>
              <p className="text-white/80 text-sm leading-relaxed">Recuperas el control económico de tu clínica y una dirección clara para alinear tu negocio con tu vida.</p>
            </div>

            {/* Modelo de negocio y monetización */}
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-lg border" style={{ borderColor: 'rgba(212, 175, 55, 0.2)' }}>
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-xl font-bold text-white">Modelo de negocio y monetización</h3>
              </div>
              <p className="text-white/80 text-sm leading-relaxed">Definimos cómo se estructura y se vende tu servicio para que el valor que aportas se traduzca en ingresos sostenibles.</p>
            </div>
          </div>

          {/* Cierre destacado como sello final */}
          <div className="text-center pt-8 border-t" style={{ borderColor: 'rgba(212, 175, 55, 0.3)' }}>
            <p className="text-2xl md:text-3xl font-bold mb-3" style={{ color: '#D4AF37' }}>
              Todo aplicado a tu clínica.
            </p>
            <p className="text-xl mb-4 text-white/90">
              No a un modelo genérico.
            </p>
            <div className="text-lg text-white/80 max-w-2xl mx-auto">
              <p className="mb-4">Trabajamos sobre tu realidad:</p>
              <ul className="space-y-2 flex flex-col items-center">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>tu equipo</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>tus pacientes</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>tu agenda</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>tus números</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>tus decisiones</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 5 — RESULTADOS */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center" style={{ color: '#001f3f' }}>
            Qué habrás conseguido al terminar OPTIMIZA
          </h2>
          <p className="text-xl md:text-2xl font-semibold mb-10 text-center" style={{ color: '#D4AF37' }}>
            En solo 90 días, tu clínica deja de depender de ti.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg border-l-4 shadow-sm" style={{ borderColor: '#D4AF37' }}>
              <p className="text-lg font-semibold text-gray-900 mb-2">Metodología clara que tu equipo puede ejecutar</p>
              <p className="text-gray-600">→ El equipo la ejecuta sin depender de ti.</p>
            </div>
            <div className="bg-white p-6 rounded-lg border-l-4 shadow-sm" style={{ borderColor: '#D4AF37' }}>
              <p className="text-lg font-semibold text-gray-900 mb-2">Programas de salud claros y fáciles de vender</p>
              <p className="text-gray-600">→ El paciente entiende el valor desde la primera conversación.</p>
            </div>
            <div className="bg-white p-6 rounded-lg border-l-4 shadow-sm" style={{ borderColor: '#D4AF37' }}>
              <p className="text-lg font-semibold text-gray-900 mb-2">Equipo con roles, procesos y criterio</p>
              <p className="text-gray-600">→ Cada persona sabe qué hacer y cómo hacerlo.</p>
            </div>
            <div className="bg-white p-6 rounded-lg border-l-4 shadow-sm" style={{ borderColor: '#D4AF37' }}>
              <p className="text-lg font-semibold text-gray-900 mb-2">Menos dependencia del dueño</p>
              <p className="text-gray-600">→ Puedes salir de la ecuación sin que la clínica se resienta.</p>
            </div>
            <div className="bg-white p-6 rounded-lg border-l-4 shadow-sm" style={{ borderColor: '#D4AF37' }}>
              <p className="text-lg font-semibold text-gray-900 mb-2">Negocio más rentable y predecible</p>
              <p className="text-gray-600">→ Tomas decisiones con números claros, no sensaciones.</p>
            </div>
            <div className="bg-white p-6 rounded-lg border-l-4 shadow-sm" style={{ borderColor: '#D4AF37' }}>
              <p className="text-lg font-semibold text-gray-900 mb-2">Base sólida para crecer sin romperte</p>
              <p className="text-gray-600">→ Crecer sin improvisar ni romper lo que funciona.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 6 — QUÉ INCLUYE OPTIMIZA */}
      <section className="py-24 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center" style={{ color: '#001f3f' }}>
            Qué incluye OPTIMIZA
          </h2>
          <p className="text-xl md:text-2xl font-semibold mb-16 text-center" style={{ color: '#D4AF37' }}>
            Un proceso claro en tres fases para reestructurar tu clínica en 90 días.
          </p>

          {/* Fases del proceso */}
          <div className="space-y-12">
            {/* Fase 1 */}
            <div className="bg-white p-8 rounded-lg border shadow-sm" style={{ borderColor: 'rgba(212, 175, 55, 0.3)' }}>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#D4AF37' }}>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#001f3f' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold" style={{ color: '#001f3f' }}>Fase 1 — Diagnóstico y dirección</h3>
              </div>
              <div className="ml-16">
                <div className="p-4 rounded-lg bg-gray-50">
                  <h4 className="text-lg font-semibold mb-2" style={{ color: '#001f3f' }}>Diagnóstico inicial + hoja de ruta</h4>
                  <p className="text-gray-700 text-sm">
                    Auditoría profunda de tu clínica y plan claro de 90 días para saber qué tocar, cuándo y por qué.
                  </p>
                </div>
              </div>
            </div>

            {/* Fase 2 */}
            <div className="bg-white p-8 rounded-lg border shadow-sm" style={{ borderColor: 'rgba(212, 175, 55, 0.3)' }}>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#D4AF37' }}>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#001f3f' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold" style={{ color: '#001f3f' }}>Fase 2 — Reestructuración y ejecución</h3>
              </div>
              <div className="ml-16 space-y-4">
                <div className="p-4 rounded-lg bg-gray-50">
                  <h4 className="text-lg font-semibold mb-2" style={{ color: '#001f3f' }}>Acompañamiento estratégico 1:1</h4>
                  <p className="text-gray-700 text-sm">
                    Sesiones quincenales con Alex y Jano para tomar decisiones reales, desbloquear problemas y diseñar tu modelo de clínica.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-gray-50">
                  <h4 className="text-lg font-semibold mb-2" style={{ color: '#001f3f' }}>Playbooks y checklists de implementación</h4>
                  <p className="text-gray-700 text-sm">
                    Sistemas claros para metodología, programas, procesos, roles y cultura.
                  </p>
                </div>
              </div>
            </div>

            {/* Fase 3 */}
            <div className="bg-white p-8 rounded-lg border shadow-sm" style={{ borderColor: 'rgba(212, 175, 55, 0.3)' }}>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#D4AF37' }}>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#001f3f' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold" style={{ color: '#001f3f' }}>Fase 3 — Seguimiento y consolidación</h3>
              </div>
              <div className="ml-16 space-y-4">
                <div className="p-4 rounded-lg bg-gray-50">
                  <h4 className="text-lg font-semibold mb-2" style={{ color: '#001f3f' }}>Seguimiento y compromiso</h4>
                  <p className="text-gray-700 text-sm">
                    Grupo privado de WhatsApp para resolver dudas, ajustar decisiones y asegurar implementación real.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-gray-50">
                  <h4 className="text-lg font-semibold mb-2" style={{ color: '#001f3f' }}>Mastermind presencial final (Madrid)</h4>
                  <p className="text-gray-700 text-sm mb-2">
                    Una jornada completa con tu grupo para cerrar el sistema y definir el rumbo del negocio.
                  </p>
                  <div className="mt-3 p-3 rounded" style={{ backgroundColor: 'rgba(212, 175, 55, 0.1)', borderLeft: '3px solid #D4AF37' }}>
                    <p className="text-sm font-bold mb-1" style={{ color: '#001f3f' }}>BONUS EXTRA ESPECIAL</p>
                    <p className="text-sm text-gray-700">
                      Mastermind de cierre de programa con todo tu equipo un día entero en formación de ventas. "Enseñamos a vender a tu equipo"
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 6.5 — OPTIMIZA EN 90 DÍAS */}
      <section className="py-24 px-4 text-white" style={{ backgroundColor: '#001f3f' }}>
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white leading-tight">
              De clínica dependiente del dueño<br />
              a negocio con sistema y control
            </h2>
            <p className="text-lg md:text-xl font-bold" style={{ color: '#D4AF37' }}>
              Así funcionan los 90 días de OPTIMIZA
            </p>
          </div>
          <OptimizaTimeline />
        </div>
      </section>

      {/* BLOQUE 8 — GARANTÍA */}
      <section className="pt-[18px] pb-24 px-4 text-white" style={{ backgroundColor: '#001f3f' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(212, 175, 55, 0.2)' }}>
                <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Nuestro compromiso contigo
            </h2>
            <h3 className="text-xl md:text-2xl font-semibold" style={{ color: '#D4AF37' }}>
              Compromiso OPTIMIZA
            </h3>
          </div>
          
          <div className="space-y-12">
            {/* Texto */}
            <div className="space-y-6 text-lg text-white/90 leading-relaxed max-w-4xl mx-auto">
              <p>
                OPTIMIZA no es una formación.
                <br />
                Es un proceso de reestructuración real de tu clínica.
              </p>
              <p>
                Durante 90 días trabajamos contigo para diseñar e implementar un sistema que permita que tu clínica funcione mejor, con más control, claridad y rentabilidad.
              </p>
              <p>
                Nuestro compromiso es acompañarte en ese proceso con criterio, estructura y seguimiento real.
              </p>
              <p>
                Si al finalizar los 90 días has:
              </p>
              <ul className="space-y-2 ml-4">
                <li className="flex items-start">
                  <span className="mr-3 flex-shrink-0" style={{ color: '#D4AF37' }}>•</span>
                  <span>participado en las sesiones,</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 flex-shrink-0" style={{ color: '#D4AF37' }}>•</span>
                  <span>tomado las decisiones necesarias,</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 flex-shrink-0" style={{ color: '#D4AF37' }}>•</span>
                  <span>ejecutado las acciones acordadas,</span>
                </li>
              </ul>
              <p>
                y aun así el sistema no está funcionando como debería en tu clínica,
              </p>
              <p>
                <strong style={{ color: '#D4AF37' }}>no te dejamos solo.</strong>
              </p>
              <p>
                Revisamos contigo qué ha ocurrido, ajustamos lo necesario y te acompañamos en una fase de ajuste para asegurar que el sistema queda correctamente implementado.
              </p>
              <p>
                Además, al finalizar OPTIMIZA, pasas a formar parte de nuestra comunidad privada FR PRO, donde tendrás:
              </p>
              <ul className="space-y-2 ml-4">
                <li className="flex items-start">
                  <span className="mr-3 flex-shrink-0" style={{ color: '#D4AF37' }}>•</span>
                  <span>sesiones periódicas de check y control,</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 flex-shrink-0" style={{ color: '#D4AF37' }}>•</span>
                  <span>revisión estratégica del negocio,</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 flex-shrink-0" style={{ color: '#D4AF37' }}>•</span>
                  <span>acompañamiento para consolidar y evolucionar el sistema,</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 flex-shrink-0" style={{ color: '#D4AF37' }}>•</span>
                  <span>acceso a criterio y experiencia para tomar mejores decisiones durante el año.</span>
                </li>
              </ul>
              <p>
                Porque el objetivo no es terminar OPTIMIZA.
              </p>
              <p>
                Es que el sistema que construimos contigo se mantenga, funcione y crezca con cabeza.
              </p>
            </div>
            
            {/* Imagen */}
            <div className="-mx-4 w-[calc(100%+2rem)] max-w-[calc(100%+2rem)]">
              <img 
                src="/alexyjano - Editada.png" 
                alt="Alex y Jano" 
                className="w-full rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 7 — PARA QUIÉN NO ES */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-center" style={{ color: '#001f3f' }}>
            ❌ OPTIMIZA no es para todo el mundo. ❌
          </h2>
          <p className="text-xl md:text-2xl font-semibold mb-12 text-center" style={{ color: '#D4AF37' }}>
            Y eso es intencionado.
          </p>
          
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6 text-center" style={{ color: '#001f3f' }}>
              OPTIMIZA no es para:
            </h3>
            <ul className="space-y-4 text-lg">
            <li className="flex items-start">
              <span className="mr-3 text-xl" style={{ color: '#D4AF37' }}>•</span>
                <span className="text-gray-900">Clínicas que aún no han superado los 100K de facturación.</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-xl" style={{ color: '#D4AF37' }}>•</span>
                <span className="text-gray-900">Quien busca solo marketing o más pacientes.</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-xl" style={{ color: '#D4AF37' }}>•</span>
                <span className="text-gray-900">Quien no está dispuesto a cambiar su modelo actual.</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-xl" style={{ color: '#D4AF37' }}>•</span>
                <span className="text-gray-900">Quien no quiere asumir el rol de líder y delegar con criterio.</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-xl" style={{ color: '#D4AF37' }}>•</span>
                <span className="text-gray-900">Quien busca fórmulas rápidas o copiar lo que hacen otros.</span>
            </li>
          </ul>
          </div>
          
          <div className="bg-white p-8 rounded-lg border-2 shadow-lg text-center" style={{ borderColor: '#D4AF37', backgroundColor: 'rgba(212, 175, 55, 0.05)' }}>
            <p className="text-xl md:text-2xl font-bold leading-relaxed mb-4" style={{ color: '#001f3f' }}>
              OPTIMIZA es para dueños de clínicas que ya facturan entre 100.000 € y 500.000 €
              <br />
              pero sienten que su clínica depende demasiado de ellos.
            </p>
            <p className="text-lg md:text-xl font-semibold leading-relaxed" style={{ color: '#001f3f' }}>
              Un programa diseñado para convertir esa clínica en un negocio rentable,
              <br />
              con equipo, sistema y control, en 90 días.
            </p>
          </div>
        </div>
      </section>

      {/* BLOQUE 9 — PRECIO */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="space-y-16">
            {/* Título y subtítulo */}
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold" style={{ color: '#001f3f' }}>
                El resultado de OPTIMIZA
              </h2>
              <p className="text-xl md:text-2xl text-gray-600">
                Una clínica que funciona sin depender de ti.
              </p>
            </div>
            
            {/* VALOR - Ecuación de valor */}
            <div className="space-y-12">
              {/* Resultado claro */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: '#001f3f' }}>Resultado claro</h3>
                  <p className="text-gray-700">Una clínica rentable, con sistema, equipo y control.</p>
                </div>
              </div>
              
              {/* Acompañamiento garantizado */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: '#001f3f' }}>Acompañamiento garantizado</h3>
                  <p className="text-gray-700">Acompañamiento estratégico 1:1 durante 90 días.</p>
                  <p className="text-gray-700">Nos quedamos contigo hasta que el sistema funcione.</p>
                </div>
              </div>
              
              {/* Plazo definido */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: '#001f3f' }}>Plazo definido</h3>
                  <p className="text-gray-700">90 días de trabajo real, con inicio y cierre claros.</p>
                </div>
              </div>
              
              {/* Esfuerzo guiado */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: '#001f3f' }}>Esfuerzo guiado</h3>
                  <p className="text-gray-700">No lo haces solo. Decisiones e implementación acompañadas.</p>
                </div>
              </div>
              
              {/* Acceso limitado */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: '#001f3f' }}>Acceso limitado</h3>
                  <p className="text-gray-700">Programa cerrado · Máximo 10 clínicas.</p>
                </div>
              </div>
            </div>
            
            {/* PRECIO */}
            <div className="pt-8 space-y-8">
              {/* Valor real del proceso */}
              <div className="text-center">
                <p className="text-sm text-gray-500 mb-2">Valor real del proceso</p>
                <div className="inline-block border-b border-gray-300 pb-1">
                  <p className="text-2xl md:text-3xl font-bold line-through" style={{ color: '#dc2626' }}>11.000 €</p>
                </div>
              </div>
              
              {/* Precio primera edición */}
              <div className="text-center">
                <p className="text-base text-gray-600 mb-3">Primera edición · Programa cerrado</p>
                <p className="text-4xl md:text-5xl font-bold mb-2" style={{ color: '#D4AF37' }}>7.500 € + IVA</p>
                <p className="text-sm text-gray-500 mb-6">El grupo empieza en febrero · las condiciones de precio no se repetirán</p>
                
                {/* Tabla de financiación */}
                <div className="max-w-md mx-auto mt-6">
                  <p className="text-sm font-semibold mb-3 text-center" style={{ color: '#001f3f' }}>OPCIONES DE PAGO:</p>
                  <table className="w-full border-collapse border" style={{ borderColor: 'rgba(0, 31, 63, 0.2)' }}>
                    <tbody>
                      <tr className="border-b" style={{ borderColor: 'rgba(0, 31, 63, 0.2)' }}>
                        <td className="py-3 px-4 text-left text-sm text-gray-700">
                          <span className="font-semibold">A)</span> 3 cuotas de 2.500 € + IVA
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 text-left text-sm" style={{ backgroundColor: 'rgba(212, 175, 55, 0.1)' }}>
                          <div className="flex items-center justify-between">
                            <span>
                              <span className="font-semibold">B)</span> 1 pago único de 6.900 € + IVA
                            </span>
                            <span className="ml-3 px-2 py-1 rounded text-xs font-bold text-white" style={{ backgroundColor: '#D4AF37' }}>
                              OPCIÓN MÁS ECONÓMICA
                            </span>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            
            {/* CIERRE */}
            <div className="pt-12 border-t text-center" style={{ borderColor: 'rgba(0, 31, 63, 0.1)' }}>
              <p className="text-2xl md:text-3xl font-bold leading-relaxed" style={{ color: '#001f3f' }}>
                ¿Qué pasaría con la facturación y la rentabilidad de tu clínica si pudieras implementar, por fin, todo lo que hoy sabes que necesitas?
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 10 — ACCESO / CALENDLY */}
      <section id="acceso" className="py-16 px-4 text-white" style={{ backgroundColor: '#001f3f' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center text-white">
            Solicitud de acceso a OPTIMIZA
          </h2>
          <p className="text-xl mb-8 text-center text-white">
            OPTIMIZA es un programa cerrado y limitado a 10 clínicas.<br />
            El acceso se realiza mediante una llamada estratégica para valorar encaje.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            <div className="p-6 rounded-lg border-2 border-green-500" style={{ backgroundColor: 'rgba(0, 31, 63, 0.8)' }}>
              <h3 className="text-lg font-bold mb-4 text-white">✔️ Sí es:</h3>
              <ul className="space-y-2 text-white">
                <li>• Una conversación estratégica</li>
                <li>• Análisis de tu situación</li>
                <li>• Ver si OPTIMIZA es para ti</li>
              </ul>
            </div>
            <div className="p-6 rounded-lg border-2 border-red-500" style={{ backgroundColor: 'rgba(0, 31, 63, 0.8)' }}>
              <h3 className="text-lg font-bold mb-4 text-white">❌ No es:</h3>
              <ul className="space-y-2 text-white">
                <li>• Una llamada comercial agresiva</li>
                <li>• Una presentación estándar</li>
              </ul>
            </div>
          </div>

          <p className="text-xl font-semibold text-center mb-8" style={{ color: '#D4AF37' }}>
            👉 Si crees que OPTIMIZA puede ser tu siguiente paso, agenda una llamada estratégica.
          </p>

          {/* Mensaje de urgencia */}
          <div className="mb-8 p-4 rounded-lg border-2 flex items-center justify-center gap-3" style={{ backgroundColor: 'rgba(212, 175, 55, 0.15)', borderColor: '#D4AF37' }}>
            <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#D4AF37' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <p className="text-lg font-semibold text-white">
              Solicitudes abiertas desde el 26 de enero al 2 de febrero
            </p>
          </div>

          {/* Calendly Embed - Reemplazar la URL en CalendlyEmbed.tsx */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <CalendlyEmbed />
          </div>

          <div className="mt-6 text-center text-sm text-white space-y-1">
            <p>• Duración: 30 minutos</p>
            <p>• Online</p>
            <p>• Plazas limitadas</p>
            <p>• No todas las solicitudes son aceptadas</p>
          </div>
        </div>
      </section>

      {/* BLOQUE 11 — CTA FINAL */}
      <section className="py-16 px-4 text-white" style={{ backgroundColor: '#001f3f' }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-2xl mb-8 text-white">
            Si no haces nada, tu clínica seguirá dependiendo de ti dentro de un año.
          </p>
          <a
            href="#acceso"
            className="inline-block px-8 py-4 rounded-lg font-bold text-lg transition-colors hover:opacity-90"
            style={{ backgroundColor: '#D4AF37', color: '#001f3f' }}
          >
            👉 Solicitar acceso a OPTIMIZA
          </a>
        </div>
      </section>
    </main>
  )
}
