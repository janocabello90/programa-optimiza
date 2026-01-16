import Image from 'next/image'

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white w-full py-4 px-4 shadow-sm z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <Image
            src="/8aqrtetyH_4UXUu6unX6q.svg"
            alt="OPTIMIZA Logo"
            width={200}
            height={80}
            className="h-auto"
            priority
          />
        </div>
        <a
          href="#acceso"
          className="px-6 py-2 rounded-lg font-bold text-sm md:text-base transition-colors hover:opacity-90"
          style={{ backgroundColor: '#D4AF37', color: '#001f3f' }}
        >
          Reservar sesión
        </a>
      </div>
    </header>
  )
}
