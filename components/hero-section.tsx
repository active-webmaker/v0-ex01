"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Github, Mail, Linkedin } from "lucide-react"
import { useEffect, useState, useCallback } from "react"

export function HeroSection() {
  const [counts, setCounts] = useState({ students: 0, experience: 0, companies: 0 })

  const animateCounters = useCallback(() => {
    const targets = { students: 500, experience: 15, companies: 50 }
    const duration = 2000
    const steps = 60

    const increment = {
      students: targets.students / steps,
      experience: targets.experience / steps,
      companies: targets.companies / steps,
    }

    let step = 0
    const timer = setInterval(() => {
      step++
      setCounts({
        students: Math.min(Math.floor(increment.students * step), targets.students),
        experience: Math.min(Math.floor(increment.experience * step), targets.experience),
        companies: Math.min(Math.floor(increment.companies * step), targets.companies),
      })

      if (step >= steps) clearInterval(timer)
    }, duration / steps)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const cleanup = animateCounters()
    return cleanup
  }, [animateCounters])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative bg-gradient-to-br from-primary/5 to-secondary/5 py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden gpu-accelerated">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-6 text-sm font-medium animate-fade-in">
            🤖 AI 교육 전문가
          </Badge>

          <h1 className="text-4xl lg:text-6xl font-bold text-balance mb-6 animate-fade-in-up">Daniel</h1>

          <p className="text-xl lg:text-2xl text-muted-foreground mb-8 text-pretty animate-fade-in-up delay-200">
            실무 중심, 초보자 눈높이에 맞춘 AI 교육 전문가
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8 animate-fade-in-up delay-300">
            <Button
              size="lg"
              className="text-lg px-8 hover:scale-105 transition-transform"
              onClick={() => scrollToSection("contact")}
            >
              📧 강의 문의하기
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 bg-transparent hover:scale-105 transition-transform"
              onClick={() => scrollToSection("portfolio")}
            >
              💼 포트폴리오 보기
            </Button>
          </div>

          <div className="flex justify-center gap-4 mb-12 animate-fade-in-up delay-400">
            <Button variant="ghost" size="sm" className="hover:scale-110 transition-transform">
              <Github className="w-5 h-5 mr-2" />
              GitHub
            </Button>
            <Button variant="ghost" size="sm" className="hover:scale-110 transition-transform">
              <Mail className="w-5 h-5 mr-2" />
              Email
            </Button>
            <Button variant="ghost" size="sm" className="hover:scale-110 transition-transform">
              <Linkedin className="w-5 h-5 mr-2" />
              LinkedIn
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center animate-fade-in-up delay-500">
            <div className="group hover:scale-105 transition-transform">
              <div className="text-4xl mb-2">🎓</div>
              <div className="text-3xl font-bold text-primary mb-2">{counts.students}+</div>
              <div className="text-muted-foreground">교육 수료생</div>
            </div>
            <div className="group hover:scale-105 transition-transform">
              <div className="text-4xl mb-2">⏰</div>
              <div className="text-3xl font-bold text-primary mb-2">{counts.experience}+</div>
              <div className="text-muted-foreground">년 경력</div>
            </div>
            <div className="group hover:scale-105 transition-transform">
              <div className="text-4xl mb-2">🏢</div>
              <div className="text-3xl font-bold text-primary mb-2">{counts.companies}+</div>
              <div className="text-muted-foreground">기업 교육</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
