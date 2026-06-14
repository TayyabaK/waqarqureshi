import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import AboutMe from '@/components/AboutMe'
import Expertise from '@/components/Expertise'
import BlogInsights from '@/components/BlogInsights'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutMe />
        <Expertise />
        <BlogInsights />
      </main>
      <Footer />
    </>
  )
}
