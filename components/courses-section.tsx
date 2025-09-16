"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useState, useEffect } from "react"
import { Search, Clock, Users, Star, Github } from "lucide-react"

const courses = [
  {
    title: "파이썬 시작하기 클래스",
    type: "온라인 강의",
    duration: "4주",
    level: "초급",
    students: "800+",
    rating: "4.9",
    description: "프로그래밍 초보자를 위한 파이썬 기초부터 실무 활용까지",
    topics: ["Python 기초", "변수와 함수", "조건문과 반복문", "실습 프로젝트"],
    price: "149,000원",
    github: "https://github.com/daniel/python-basics",
  },
  {
    title: "머신러닝 클래스",
    type: "온라인 강의",
    duration: "8주",
    level: "초급-중급",
    students: "600+",
    rating: "4.8",
    description: "머신러닝의 핵심 개념과 실무 적용 방법을 체계적으로 학습",
    topics: ["회귀분석", "분류", "클러스터링", "모델 평가"],
    price: "299,000원",
    github: "https://github.com/daniel/machine-learning",
  },
  {
    title: "딥러닝 기본 클래스",
    type: "온라인 강의",
    duration: "6주",
    level: "중급",
    students: "400+",
    rating: "4.7",
    description: "신경망의 기초부터 딥러닝 모델 구축까지",
    topics: ["신경망 기초", "CNN", "RNN", "실습 프로젝트"],
    price: "399,000원",
    github: "https://github.com/daniel/deep-learning",
  },
  {
    title: "캐글 데이터 분석",
    type: "온라인 강의",
    duration: "10주",
    level: "중급",
    students: "350+",
    rating: "4.9",
    description: "캐글 경진대회 참여를 통한 실전 데이터 분석 스킬 향상",
    topics: ["캐글 입문", "EDA", "Feature Engineering", "앙상블"],
    price: "449,000원",
    github: "https://github.com/daniel/kaggle-analysis",
  },
  {
    title: "ChatGPT 생성 AI 기본 클래스",
    type: "온라인 강의",
    duration: "4주",
    level: "초급",
    students: "1,200+",
    rating: "4.8",
    description: "ChatGPT와 생성형 AI 활용법과 프롬프트 엔지니어링",
    topics: ["ChatGPT 기초", "프롬프트 엔지니어링", "AI 챗봇", "실무 활용"],
    price: "199,000원",
    github: "https://github.com/daniel/chatgpt-basics",
  },
  {
    title: "데이터 기본부터 실전프로젝트 마스터",
    type: "온라인 강의",
    duration: "12주",
    level: "초급-고급",
    students: "500+",
    rating: "4.9",
    description: "데이터 분석의 전 과정을 실전 프로젝트로 완성하는 종합 과정",
    topics: ["데이터 수집", "전처리", "분석", "시각화", "프로젝트"],
    price: "599,000원",
    github: "https://github.com/daniel/data-master",
  },
  {
    title: "파이썬 라이브러리 시작하기",
    type: "온라인 강의",
    duration: "6주",
    level: "초급-중급",
    students: "700+",
    rating: "4.7",
    description: "NumPy, Pandas, Matplotlib 등 핵심 라이브러리 마스터",
    topics: ["NumPy", "Pandas", "Matplotlib", "Seaborn"],
    price: "249,000원",
    github: "https://github.com/daniel/python-libraries",
  },
  {
    title: "유튜브 시작하기",
    type: "온라인 강의",
    duration: "3주",
    level: "초급",
    students: "300+",
    rating: "4.6",
    description: "교육 콘텐츠 제작자를 위한 유튜브 채널 운영 가이드",
    topics: ["채널 기획", "영상 제작", "편집", "마케팅"],
    price: "129,000원",
    github: "https://github.com/daniel/youtube-guide",
  },
]

interface CoursesSectionProps {
  searchQuery?: string
}

export function CoursesSection({ searchQuery = "" }: CoursesSectionProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedLevel, setSelectedLevel] = useState("전체")
  const [selectedCategory, setSelectedCategory] = useState("전체")

  useEffect(() => {
    if (searchQuery) {
      setSearchTerm(searchQuery)
    }
  }, [searchQuery])

  const levels = ["전체", "초급", "초급-중급", "중급", "초급-고급"]
  const categories = ["전체", "Python", "AI", "데이터분석", "머신러닝", "기타"]

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesLevel = selectedLevel === "전체" || course.level === selectedLevel
    const matchesCategory =
      selectedCategory === "전체" ||
      course.topics.some((topic) => topic.toLowerCase().includes(selectedCategory.toLowerCase()))

    return matchesSearch && matchesLevel && matchesCategory
  })

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">🎓 클래스 & 강의</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            실무 중심의 체계적인 AI 교육 프로그램으로 초보자부터 전문가까지 성장을 지원합니다
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-12">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="강의 검색..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-3 py-2 border border-input rounded-md bg-background"
              >
                {levels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-input rounded-md bg-background"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {selectedLevel !== "전체" && (
              <Badge variant="secondary" className="cursor-pointer" onClick={() => setSelectedLevel("전체")}>
                {selectedLevel} ✕
              </Badge>
            )}
            {selectedCategory !== "전체" && (
              <Badge variant="secondary" className="cursor-pointer" onClick={() => setSelectedCategory("전체")}>
                {selectedCategory} ✕
              </Badge>
            )}
          </div>

          <div className="text-sm text-muted-foreground">{filteredCourses.length}개의 강의가 있습니다</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, index) => (
            <Card
              key={index}
              className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col group"
            >
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge
                    variant="secondary"
                    className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  >
                    {course.type}
                  </Badge>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span>{course.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Users className="w-3 h-3" />
                      <span>{course.students}</span>
                    </div>
                  </div>
                </div>
                <CardTitle className="text-lg text-balance group-hover:text-primary transition-colors">
                  {course.title}
                </CardTitle>
                <div className="flex gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {course.duration}
                  </div>
                  <span>📊 {course.level}</span>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <p className="text-muted-foreground mb-4 text-pretty">{course.description}</p>

                <div className="mb-4">
                  <h4 className="font-medium mb-2">주요 내용</h4>
                  <div className="flex flex-wrap gap-2">
                    {course.topics.map((topic, topicIndex) => (
                      <Badge
                        key={topicIndex}
                        variant="outline"
                        className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                      >
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="mt-auto">
                  <div className="flex justify-between items-center mb-3">
                    <div className="text-lg font-bold text-primary">{course.price}</div>
                    <Button size="sm" className="hover:scale-105 transition-transform">
                      수강 신청
                    </Button>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full bg-transparent hover:scale-105 transition-transform"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    GitHub 자료 보기
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-lg font-medium mb-2">검색 결과가 없습니다</h3>
            <p className="text-muted-foreground">다른 검색어나 필터를 시도해보세요</p>
          </div>
        )}
      </div>
    </section>
  )
}
