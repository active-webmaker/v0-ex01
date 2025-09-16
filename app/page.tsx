"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ExpertiseSection } from "@/components/expertise-section"
import { BooksSection } from "@/components/books-section"
import { CoursesSection } from "@/components/courses-section"
import { PortfolioSection } from "@/components/portfolio-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { FAQSection } from "@/components/faq-section"
import { CalendarSection } from "@/components/calendar-section"
import { NewsletterSection } from "@/components/newsletter-section"
import { ContactSection } from "@/components/contact-section"

export default function InstructorPage() {
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth"
    return () => {
      document.documentElement.style.scrollBehavior = "auto"
    }
  }, [])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    // Scroll to courses section when searching
    if (query) {
      const coursesSection = document.getElementById("courses")
      if (coursesSection) {
        coursesSection.scrollIntoView({ behavior: "smooth" })
      }
    }
  }

  return (
    <main className="min-h-screen">
      <Header onSearch={handleSearch} />

      <HeroSection />
      <section id="expertise">
        <ExpertiseSection />
      </section>
      <section id="books">
        <BooksSection />
      </section>
      <section id="courses">
        <CoursesSection searchQuery={searchQuery} />
      </section>
      <section id="portfolio">
        <PortfolioSection searchQuery={searchQuery} />
      </section>
      <section id="testimonials">
        <TestimonialsSection />
      </section>
      <FAQSection />
      <CalendarSection />
      <NewsletterSection />
      <section id="contact">
        <ContactSection />
      </section>
    </main>
  )
}
