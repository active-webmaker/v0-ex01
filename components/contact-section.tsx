"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { Mail, Phone, MapPin, Globe, Send, CheckCircle } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    type: "개인 교육 문의",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSubmitted(true)

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        type: "개인 교육 문의",
        message: "",
      })
    }, 3000)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">📞 연락처</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            AI 교육이나 컨설팅에 대한 문의사항이 있으시면 언제든 연락주세요
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">📋 연락 정보</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">이메일</div>
                    <div className="text-muted-foreground">jihoon.kim@aiexpert.com</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">전화</div>
                    <div className="text-muted-foreground">010-1234-5678</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">사무실</div>
                    <div className="text-muted-foreground">서울시 강남구 테헤란로 123</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Globe className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">웹사이트</div>
                    <div className="text-muted-foreground">www.aiexpert-jihoon.com</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">🌐 소셜 미디어</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {["LinkedIn", "YouTube", "GitHub", "Medium"].map((platform) => (
                    <Badge
                      key={platform}
                      variant="outline"
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-all hover:scale-105"
                    >
                      {platform}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">⏱️ 응답 시간</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  {[
                    { type: "일반 문의", time: "24시간 이내" },
                    { type: "기업 교육 문의", time: "12시간 이내" },
                    { type: "긴급 컨설팅", time: "2시간 이내" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center p-2 rounded hover:bg-muted/50 transition-colors"
                    >
                      <span>{item.type}</span>
                      <Badge variant="secondary" className="text-xs">
                        {item.time}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Contact Form */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">✉️ 문의하기</CardTitle>
            </CardHeader>
            <CardContent>
              {isSubmitted ? (
                <div className="text-center py-12">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4 animate-bounce" />
                  <h3 className="text-lg font-medium mb-2">문의가 성공적으로 전송되었습니다!</h3>
                  <p className="text-muted-foreground">빠른 시일 내에 답변드리겠습니다.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">이름 *</label>
                      <Input
                        name="name"
                        placeholder="홍길동"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="transition-all focus:scale-[1.02]"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">회사명</label>
                      <Input
                        name="company"
                        placeholder="회사명 (선택사항)"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="transition-all focus:scale-[1.02]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">이메일 *</label>
                    <Input
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="transition-all focus:scale-[1.02]"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">전화번호</label>
                    <Input
                      name="phone"
                      placeholder="010-0000-0000"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="transition-all focus:scale-[1.02]"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">문의 유형 *</label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      className="w-full p-2 border border-input rounded-md bg-background transition-all focus:scale-[1.02]"
                      required
                    >
                      <option>개인 교육 문의</option>
                      <option>기업 교육 문의</option>
                      <option>컨설팅 문의</option>
                      <option>강연 요청</option>
                      <option>기타</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">메시지 *</label>
                    <Textarea
                      name="message"
                      placeholder="문의 내용을 자세히 적어주세요..."
                      className="min-h-[120px] transition-all focus:scale-[1.02]"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <Button
                    className="w-full hover:scale-105 transition-transform"
                    size="lg"
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        전송 중...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        문의 보내기
                      </>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
