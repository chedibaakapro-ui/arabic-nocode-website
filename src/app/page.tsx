import Header from '../components/Header'
import HeroSection from '../components/HeroSection'
import AboutSection from '../components/AboutSection'
import BlogSection from '../components/BlogSection'
import ToolsSection from '../components/ToolsSection'
import NewsletterSection from '../components/NewsletterSection'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#14130c]">
      <Header />
      <HeroSection />
      <AboutSection />
      <BlogSection />
      <ToolsSection />
      <NewsletterSection />
      <Footer />
    </main>
  )
}