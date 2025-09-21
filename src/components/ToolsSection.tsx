const tools = [
  {
    id: 1,
    title: "ويبفلو (Webflow) صمم وطور مواقعك بإحترافيه",
    icon: "https://ext.same-assets.com/2130709111/1797750802.svg",
    leftArrow: "https://ext.same-assets.com/2130709111/17430941.svg",
    rightArrow: "https://ext.same-assets.com/2130709111/4164523227.svg"
  },
  {
    id: 2,
    title: "زابير (Zapier) أداة للربط بين البرامج وأتمتة المهام",
    icon: "https://ext.same-assets.com/2130709111/3427992728.svg",
    leftArrow: "https://ext.same-assets.com/2130709111/2822491872.svg",
    rightArrow: "https://ext.same-assets.com/2130709111/2151020053.svg"
  },
  {
    id: 3,
    title: "إيرتيبل (Airtable) يساعدك في عمل قواعد البيانات",
    icon: "https://ext.same-assets.com/2130709111/2033406316.svg",
    leftArrow: "https://ext.same-assets.com/2130709111/1083714841.svg",
    rightArrow: "https://ext.same-assets.com/2130709111/3950515219.svg"
  }
]

export default function ToolsSection() {
  return (
    <section className="py-24 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-[#e8e5e3]">
            تعرف على بعض أدوات النوكود
          </h2>
        </div>

        {/* Tools */}
        <div className="space-y-16">
          {tools.map((tool, index) => (
            <div key={tool.id} className="group">
              <div className="flex items-center justify-between gap-8 flex-wrap">
                {/* CTA Button */}
                <a
                  href="#"
                  className="group/cta inline-flex items-center gap-4 text-lg font-medium text-[#e8e5e3] hover:opacity-80 transition-opacity order-1"
                >
                  <span>أعرف أكثر</span>
                  <div className="w-0 h-0.5 bg-[#e8e5e3] group-hover/cta:w-12 transition-all duration-300"></div>
                </a>

                {/* Left Arrow */}
                <div className="hidden lg:block order-2">
                  <img
                    src={tool.leftArrow}
                    alt="Arrow"
                    className="w-16 h-4 opacity-60"
                  />
                </div>

                {/* Tool Title */}
                <h3 className="text-xl md:text-2xl font-medium text-[#e8e5e3] text-center flex-1 order-4 lg:order-3">
                  {tool.title}
                </h3>

                {/* Right Arrow */}
                <div className="hidden lg:block order-3 lg:order-4">
                  <img
                    src={tool.rightArrow}
                    alt="Arrow"
                    className="w-16 h-4 opacity-60"
                  />
                </div>

                {/* Tool Icon */}
                <div className="mx-auto order-5">
                  <img
                    src={tool.icon}
                    alt={`Tool ${tool.id}`}
                    className="w-12 h-12 opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}