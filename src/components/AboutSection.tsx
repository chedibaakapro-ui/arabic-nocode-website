export default function AboutSection() {
  return (
    <section className="py-24 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="space-y-12">
          {/* Main Description */}
          <div className="text-right">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-[#e8e5e3] leading-relaxed">
              نوكود توجه مبني على مفهوم التكنلوجيا وتطوير الأفكار لا يجب أن تكون محصوره على مجموعه محدده
            </h2>
          </div>

          {/* Quote */}
          <div className="text-center">
            <blockquote className="text-xl md:text-2xl font-medium text-[#e8e5e3] italic">
              "البرمجة هيا طريقة تفكير وليست مجرد كتابة أكواد"
            </blockquote>
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <a
              href="#"
              className="group inline-flex items-center gap-4 text-lg font-medium text-[#e8e5e3] hover:opacity-80 transition-opacity"
            >
              <span>أعرف أكثر</span>
              <div className="w-0 h-0.5 bg-[#e8e5e3] group-hover:w-12 transition-all duration-300"></div>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}