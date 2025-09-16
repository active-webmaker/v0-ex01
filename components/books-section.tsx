"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { Star, ExternalLink, BookOpen } from "lucide-react"

const books = [
  {
    title: "데이터가 뛰어노는 AI놀이터, 캐글",
    subtitle: "머신러닝 초보→캐글 초중급 가이드",
    publisher: "번역서",
    year: "2021",
    description:
      "머신러닝 초보자가 캐글 데이터 경진대회에 참여하여 초중급 수준까지 성장할 수 있도록 안내하는 실무 가이드북",
    status: "출간",
    image: "/machine-learning-book-cover.png",
    rating: 4.8,
    reviews: 127,
    pages: 456,
    isbn: "978-89-123-4567-8",
  },
  {
    title: "제대로 시작하는 챗GPT와 AI활용 with 파이썬",
    subtitle: "프롬프트 엔지니어링부터 챗봇, 웹서비스까지",
    publisher: "번역/감수/일부집필",
    year: "2025",
    description: "ChatGPT와 생성형 AI를 파이썬과 함께 활용하여 실무에 바로 적용할 수 있는 챗봇과 웹서비스 개발 가이드",
    status: "신간",
    image: "/deep-learning-project-book.jpg",
    rating: 4.9,
    reviews: 89,
    pages: 523,
    isbn: "978-89-987-6543-2",
  },
]

export function BooksSection() {
  const [hoveredBook, setHoveredBook] = useState<number | null>(null)

  return (
    <section id="books" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">📚 출간 도서</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            복잡한 AI 기술을 쉽고 실용적으로 설명하는 실무 중심의 저서
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {books.map((book, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 cursor-pointer group"
              onMouseEnter={() => setHoveredBook(index)}
              onMouseLeave={() => setHoveredBook(null)}
            >
              <div className="relative aspect-[3/4] bg-gradient-to-br from-primary/5 to-secondary/5 overflow-hidden">
                <img
                  src={book.image || "/placeholder.svg?height=400&width=300&query=AI book cover"}
                  alt={book.title}
                  className={`w-full h-full object-cover transition-transform duration-500 ${
                    hoveredBook === index ? "scale-110" : "scale-100"
                  }`}
                  loading="lazy"
                />
                <div
                  className={`absolute inset-0 bg-black/20 transition-opacity duration-300 ${
                    hoveredBook === index ? "opacity-100" : "opacity-0"
                  }`}
                />

                <Badge
                  className={`absolute top-4 right-4 transition-transform duration-300 ${
                    hoveredBook === index ? "scale-110" : ""
                  }`}
                  variant={book.status === "신간" ? "secondary" : "outline"}
                >
                  {book.status === "신간" ? "🆕 신간" : "📖 출간"}
                </Badge>

                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium text-sm">{book.rating}</span>
                    <span className="text-xs text-muted-foreground">({book.reviews})</span>
                  </div>
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-lg text-balance group-hover:text-primary transition-colors">
                  {book.title}
                </CardTitle>
                <p className="text-sm text-muted-foreground">{book.subtitle}</p>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-primary font-medium">
                    {book.publisher} · {book.year}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <BookOpen className="w-3 h-3" />
                    {book.pages}p
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 text-pretty">{book.description}</p>

                <div className="mb-4 p-3 bg-muted/50 rounded-lg">
                  <div className="text-xs text-muted-foreground space-y-1">
                    <div>ISBN: {book.isbn}</div>
                    <div>페이지: {book.pages}쪽</div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 bg-transparent hover:scale-105 transition-transform">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    자세히 보기
                  </Button>
                  <Button className="flex-1 hover:scale-105 transition-transform">구매하기</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
