"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const faqs = [
  {
    question: "AI 교육 과정은 초보자도 수강할 수 있나요?",
    answer:
      "네, 모든 과정은 초보자 눈높이에 맞춰 설계되었습니다. 기초부터 차근차근 설명하며, 실습 위주의 교육으로 누구나 쉽게 따라할 수 있습니다.",
  },
  {
    question: "강의 자료와 코드는 제공되나요?",
    answer:
      "모든 강의 자료, 실습 코드, 데이터셋을 GitHub를 통해 제공합니다. 수강 후에도 언제든지 복습할 수 있도록 영구적으로 접근 가능합니다.",
  },
  {
    question: "수강 후 질문이나 피드백은 어떻게 받을 수 있나요?",
    answer:
      "강의별 전용 Discord 채널을 운영하며, 이메일을 통한 1:1 질문도 가능합니다. 프로젝트 코드 리뷰와 개인별 피드백도 제공합니다.",
  },
  {
    question: "캐글 대회 참여를 위한 별도 지원이 있나요?",
    answer:
      "캐글 대회 전략 세션과 팀 매칭 서비스를 제공합니다. 실제 대회 참여 시 멘토링과 코드 리뷰를 통해 입상을 목표로 지원합니다.",
  },
  {
    question: "기업 교육이나 단체 강의도 가능한가요?",
    answer:
      "기업 맞춤형 교육과 단체 강의를 제공합니다. 기업의 데이터와 비즈니스 케이스를 활용한 실무 중심 교육으로 진행됩니다.",
  },
  {
    question: "강의 수료증은 발급되나요?",
    answer: "모든 과정 완료 시 수료증을 발급합니다. LinkedIn 프로필에 추가할 수 있는 디지털 배지도 함께 제공됩니다.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <HelpCircle className="h-8 w-8 text-primary mr-3" />
            <h2 className="text-3xl font-bold">자주 묻는 질문</h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            수강생들이 자주 묻는 질문들을 모았습니다. 궁금한 점이 있으시면 언제든 연락주세요.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="overflow-hidden">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg pr-4">{faq.question}</h3>
                  {openIndex === index ? (
                    <ChevronUp className="h-5 w-5 text-primary flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  )}
                </div>
              </button>

              {openIndex === index && (
                <CardContent className="pt-0 pb-6">
                  <div className="border-t pt-4">
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
