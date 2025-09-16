"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Mail, Send, CheckCircle } from "lucide-react"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [interests, setInterests] = useState<string[]>([])
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const interestOptions = [
    { id: "python", label: "Python 기초" },
    { id: "ml", label: "머신러닝" },
    { id: "dl", label: "딥러닝" },
    { id: "ai", label: "생성형 AI" },
    { id: "kaggle", label: "캐글 대회" },
    { id: "data", label: "데이터 분석" },
  ]

  const handleInterestChange = (interestId: string, checked: boolean) => {
    if (checked) {
      setInterests([...interests, interestId])
    } else {
      setInterests(interests.filter((id) => id !== interestId))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubscribed(true)
    setIsLoading(false)
  }

  if (isSubscribed) {
    return (
      <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto text-center">
            <CardContent className="p-8">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-4">구독 완료!</h2>
              <p className="text-muted-foreground mb-4">
                뉴스레터 구독이 완료되었습니다. 매주 최신 AI 트렌드와 강의 소식을 받아보세요.
              </p>
              <p className="text-sm text-muted-foreground">
                구독 확인 이메일을 <strong>{email}</strong>로 발송했습니다.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Mail className="h-8 w-8 text-primary mr-3" />
            <h2 className="text-3xl font-bold">뉴스레터 구독</h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            매주 최신 AI 트렌드, 강의 소식, 그리고 실무에 도움되는 팁을 이메일로 받아보세요.
          </p>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  이메일 주소 *
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-4">관심 분야를 선택해주세요 (선택사항)</label>
                <div className="grid grid-cols-2 gap-4">
                  {interestOptions.map((option) => (
                    <div key={option.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={option.id}
                        checked={interests.includes(option.id)}
                        onCheckedChange={(checked) => handleInterestChange(option.id, checked as boolean)}
                      />
                      <label
                        htmlFor={option.id}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        {option.label}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="font-medium mb-2">뉴스레터에서 받을 수 있는 내용:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• 주간 AI 트렌드 및 기술 동향</li>
                  <li>• 새로운 강의 및 워크샵 소식</li>
                  <li>• 실무에 바로 적용할 수 있는 팁과 코드</li>
                  <li>• 캐글 대회 정보 및 전략</li>
                  <li>• 독점 학습 자료 및 할인 혜택</li>
                </ul>
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    구독 중...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Send className="h-4 w-4 mr-2" />
                    뉴스레터 구독하기
                  </div>
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                언제든지 구독을 취소할 수 있으며, 개인정보는 안전하게 보호됩니다.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
