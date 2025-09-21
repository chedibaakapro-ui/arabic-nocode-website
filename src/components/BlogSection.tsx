const blogPosts = [
  {
    id: 1,
    title: "تعريف عن توجه النوكود",
    excerpt: "لا يزال برمجه ولكن بدون إستخدام الأكواد بشكل مباشر فـ هو يزيل حاجز ...",
    link: "#"
  },
  {
    id: 2,
    title: "تعريف عن توجه النوكود",
    excerpt: "لا يزال برمجه ولكن بدون إستخدام الأكواد بشكل مباشر فـ هو يزيل حاجز ...",
    link: "#"
  },
  {
    id: 3,
    title: "تعريف عن توجه النوكود",
    excerpt: "لا يزال برمجه ولكن بدون إستخدام الأكواد بشكل مباشر فـ هو يزيل حاجز ...",
    link: "#"
  },
  {
    id: 4,
    title: "تعريف عن توجه النوكود",
    excerpt: "لا يزال برمجه ولكن بدون إستخدام الأكواد بشكل مباشر فـ هو يزيل حاجز ...",
    link: "#"
  },
  {
    id: 5,
    title: "تعريف عن توجه النوكود",
    excerpt: "لا يزال برمجه ولكن بدون إستخدام الأكواد بشكل مباشر فـ هو يزيل حاجز ...",
    link: "#"
  },
  {
    id: 6,
    title: "تعريف عن توجه النوكود",
    excerpt: "لا يزال برمجه ولكن بدون إستخدام الأكواد بشكل مباشر فـ هو يزيل حاجز ...",
    link: "#"
  }
]

export default function BlogSection() {
  return (
    <section className="py-24 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {blogPosts.map((post) => (
            <div key={post.id} className="group">
              <a
                href={post.link}
                className="block p-6 bg-[#2c2c26] hover:bg-[#3a3633] transition-colors duration-300 rounded-lg"
              >
                <div className="space-y-4">
                  <h3 className="text-xl font-medium text-[#e8e5e3] text-right">
                    {post.title}
                  </h3>
                  <p className="text-[#686562] text-right leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-end gap-2 text-[#e8e5e3]">
                    <span className="text-sm">أعرف أكثر</span>
                    <div className="w-0 h-0.5 bg-[#e8e5e3] group-hover:w-8 transition-all duration-300"></div>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>

        {/* See More Button */}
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
    </section>
  )
}