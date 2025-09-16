"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useState } from "react"

const expertiseAreas = [
  {
    title: "Python 프로그래밍",
    icon: "🐍",
    description: "초보자부터 실무자까지, 체계적인 Python 교육과 라이브러리 활용법",
    skills: ["Python 기초", "NumPy", "Pandas", "Matplotlib", "Seaborn"],
    level: 95,
  },
  {
    title: "데이터 분석",
    icon: "📊",
    description: "실무 데이터를 활용한 분석 방법론과 인사이트 도출 과정",
    skills: ["데이터 전처리", "통계 분석", "시각화", "EDA"],
    level: 90,
  },
  {
    title: "머신러닝",
    icon: "🤖",
    description: "기초 이론부터 실무 적용까지, 단계별 머신러닝 학습 과정",
    skills: ["Scikit-learn", "회귀분석", "분류", "클러스터링"],
    level: 88,
  },
  {
    title: "생성형 AI",
    icon: "✨",
    description: "ChatGPT, GPT 모델 활용법과 프롬프트 엔지니어링 실무",
    skills: ["ChatGPT", "프롬프트 엔지니어링", "AI 챗봇", "웹서비스"],
    level: 92,
  },
  {
    title: "캐글 (Kaggle)",
    icon: "🏆",
    description: "캐글 초보자를 위한 데이터 경진대회 참여 가이드와 실전 노하우",
    skills: ["캐글 입문", "데이터 경진대회", "모델링", "앙상블"],
    level: 85,
  },
]

export function ExpertiseSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">💡 전문 분야</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            실무 중심, 초보자 눈높이에 맞춘 체계적인 AI 교육을 제공합니다
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertiseAreas.map((area, index) => (
            <Card
              key={index}
              className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className={`text-3xl transition-transform duration-300 ${hoveredCard === index ? "scale-125" : ""}`}
                  >
                    {area.icon}
                  </div>
                  <CardTitle className="text-xl text-primary">{area.title}</CardTitle>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>전문도</span>
                    <span>{area.level}%</span>
                  </div>
                  <Progress value={area.level} className="h-2" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-pretty">{area.description}</p>
                <div className="flex flex-wrap gap-2">
                  {area.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skillIndex}
                      variant="secondary"
                      className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
