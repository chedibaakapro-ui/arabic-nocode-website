export default function Footer() {
  return (
    <footer className="py-12 px-6 relative">
      {/* Decorative Lines */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-px h-full bg-[#686562]"></div>
        <div className="absolute top-0 right-1/4 w-px h-full bg-[#686562]"></div>
        <div className="absolute top-1/2 left-0 w-full h-px bg-[#686562]"></div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Developer Credit */}
          <a
            href="https://webflow.com/ahmadfahmi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#686562] hover:text-[#e8e5e3] transition-colors text-center md:text-right"
          >
            تم التطوير من قبل Ahmad Fahmi
          </a>

          {/* Copyright Year */}
          <div className="text-[#686562] text-center md:text-left">
            2025
          </div>
        </div>
      </div>
    </footer>
  )
}
