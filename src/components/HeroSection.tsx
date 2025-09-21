export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-8">
          {/* First Line */}
          <div className="flex items-center justify-center gap-8 flex-wrap">
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-light text-[#e8e5e3]">
              تعريف عن توجه
            </h1>
            <div className="hidden md:block">
              <img
                src="https://ext.same-assets.com/2130709111/3738608312.svg"
                alt="Arrow"
                className="w-16 h-4"
              />
            </div>
          </div>

          {/* Second Line */}
          <div className="flex items-center justify-center gap-8 flex-wrap flex-row-reverse">
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-light text-[#e8e5e3]">
              برمجة النوكود
            </h1>
            <div className="hidden md:block">
              <img
                src="https://ext.same-assets.com/2130709111/3863112937.svg"
                alt="Arrow"
                className="w-16 h-4"
              />
            </div>
          </div>

          {/* Third Line */}
          <div className="flex items-center justify-center gap-8 flex-wrap">
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-light text-[#e8e5e3]">
              حيث كل الأفكار
            </h1>
            <div className="hidden md:block">
              <img
                src="https://ext.same-assets.com/2130709111/147508937.svg"
                alt="Arrow"
                className="w-16 h-4"
              />
            </div>
          </div>

          {/* Fourth Line */}
          <div className="flex items-center justify-center gap-8 flex-wrap flex-row-reverse">
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-light text-[#e8e5e3]">
              قابله للتطوير
            </h1>
            <div className="hidden md:block">
              <img
                src="https://ext.same-assets.com/2130709111/2365983823.svg"
                alt="Arrow"
                className="w-4 h-16"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}