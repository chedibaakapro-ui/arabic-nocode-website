'use client'

import { useState } from 'react'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
    setEmail('')
  }

  return (
    <section className="py-24 px-6">
      <div className="container mx-auto max-w-4xl">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Form Label */}
          <label
            htmlFor="email"
            className="block text-xl md:text-2xl font-light text-[#e8e5e3] text-center leading-relaxed"
          >
            تحب تعرف أكثر عن عالم النوكود أضيف إيميلك ليصلك الجديد
          </label>

          {/* Email Input */}
          <div className="max-w-2xl mx-auto">
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="أكتب إيميلك هنا"
              required
              className="w-full px-6 py-4 bg-[#2c2c26] border border-[#3a3633] rounded-lg text-[#e8e5e3] placeholder-[#686562] text-right focus:outline-none focus:ring-2 focus:ring-[#e8e5e3]/20 focus:border-[#e8e5e3]/50 transition-colors"
            />
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              disabled={isSubmitted}
              className="bg-[#e8e5e3] text-[#14130c] px-8 py-4 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitted ? 'تم الاشتراك!' : 'إشترك'}
            </button>
          </div>

          {/* Success Message */}
          {isSubmitted && (
            <div className="text-center">
              <p className="text-green-400 font-medium">
                شكراً لك! تم تسجيل اشتراكك بنجاح
              </p>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}