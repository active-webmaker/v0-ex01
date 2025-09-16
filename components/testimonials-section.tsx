"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "김민수",
    role: "데이터 분석가",
    company: "네이버",
    content:
      "Daniel 강사님의 머신러닝 강의를 통해 실무에서 바로 활용할 수 있는 스킬을 배웠습니다. 특히 실제 데이터를 활용한 프로젝트 실습이 매우 도움이 되었어요.",
    rating: 5,
    course: "머신러닝 완전정복",
  },
  {
    name: "이지영",
    role: "AI 엔지니어",
    company: "카카오",
    content:
      "초보자도 이해하기 쉽게 설명해주시고, 질문에 대한 피드백이 빠르고 정확해서 학습 효과가 뛰어났습니다. 캐글 대회에서 메달을 딸 수 있었어요!",
    rating: 5,
    course: "캐글 마스터 되기",
  },
  {
    name: "박준호",
    role: "개발자",
    company: "삼성전자",
    content:
      "생성형 AI 과정을 수강했는데, 최신 트렌드와 실무 적용 방법을 체계적으로 배울 수 있었습니다. 회사에서 AI 프로젝트를 리드하게 되었어요.",
    rating: 5,
    course: "생성형 AI 마스터",
  },
  {
    name: "최수진",
    role: "마케터",
    company: "쿠팡",
    content:
      "비전공자인 저도 Python부터 차근차근 배워서 데이터 분석까지 할 수 있게 되었습니다. 강사님의 세심한 케어 덕분에 포기하지 않고 완주할 수 있었어요.",
    rating: 5,
    course: "Python 데이터분석",
  },
  {
    name: "정현우",
    role: "스타트업 CTO",
    company: "토스",
    content:
      "딥러닝 이론부터 실제 서비스 배포까지 전 과정을 배울 수 있어서 좋았습니다. 특히 MLOps 부분이 실무에 바로 적용할 수 있어서 매우 유용했어요.",
    rating: 5,
    course: "딥러닝 실전 프로젝트",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
  }

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Quote className="h-8 w-8 text-primary mr-3" />
            <h2 className="text-3xl font-bold">수강생 후기</h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            실제 수강생들의 생생한 후기를 확인해보세요. 여러분도 성공적인 AI 전문가가 될 수 있습니다.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <Card className="mx-auto max-w-2xl">
                    <CardContent className="p-8">
                      <div className="flex items-center mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>

                      <blockquote className="text-lg leading-relaxed mb-6 italic">"{testimonial.content}"</blockquote>

                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-lg">{testimonial.name}</div>
                          <div className="text-muted-foreground">
                            {testimonial.role} • {testimonial.company}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-primary">{testimonial.course}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-transparent"
            onClick={goToPrevious}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-transparent"
            onClick={goToNext}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? "bg-primary" : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
