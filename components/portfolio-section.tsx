"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useState } from "react"
import { Eye, TrendingUp } from "lucide-react"

const projects = [
  {
    title: "스마트 제조 AI 시스템",
    client: "대한제철",
    category: "제조업",
    description: "생산 라인의 품질 관리를 위한 컴퓨터 비전 기반 불량품 검출 시스템 구축",
    technologies: ["Computer Vision", "PyTorch", "OpenCV", "AWS"],
    results: ["불량률 85% 감소", "검사 시간 70% 단축", "연간 12억원 비용 절감"],
    image: "/smart-manufacturing-ai-system.jpg",
  },
  {
    title: "고객 서비스 챗봇",
    client: "KB국민은행",
    category: "금융",
    description: "자연어 처리 기술을 활용한 지능형 고객 상담 챗봇 개발 및 도입",
    technologies: ["NLP", "BERT", "Transformer", "Azure"],
    results: ["상담 처리율 90% 향상", "고객 만족도 4.7/5", "운영비용 60% 절감"],
    image: "/banking-chatbot-ai-system.jpg",
  },
  {
    title: "의료 영상 진단 AI",
    client: "서울대병원",
    category: "의료",
    description: "X-ray 영상에서 폐렴을 자동 진단하는 딥러닝 모델 개발",
    technologies: ["Deep Learning", "CNN", "Medical Imaging", "TensorFlow"],
    results: ["진단 정확도 94%", "진단 시간 80% 단축", "의료진 업무 효율성 향상"],
    image: "/medical-ai-diagnosis-system.jpg",
  },
  {
    title: "추천 시스템 고도화",
    client: "쿠팡",
    category: "이커머스",
    description: "개인화된 상품 추천을 위한 하이브리드 추천 시스템 구축",
    technologies: ["Recommendation System", "Collaborative Filtering", "Deep Learning", "Spark"],
    results: ["클릭률 35% 증가", "구매 전환율 28% 향상", "매출 15% 증가"],
    image: "/ecommerce-recommendation-system.png",
  },
  {
    title: "자율주행 인지 시스템",
    client: "현대자동차",
    category: "자동차",
    description: "자율주행을 위한 실시간 객체 탐지 및 경로 예측 시스템 개발",
    technologies: ["Computer Vision", "YOLO", "Sensor Fusion", "ROS"],
    results: ["객체 인식률 98%", "반응 시간 50ms 이하", "안전성 테스트 통과"],
    image: "/autonomous-driving-ai-system.jpg",
  },
  {
    title: "스마트 농업 솔루션",
    client: "농림축산식품부",
    category: "농업",
    description: "IoT와 AI를 결합한 스마트팜 작물 생육 관리 시스템",
    technologies: ["IoT", "Time Series Analysis", "Computer Vision", "Edge AI"],
    results: ["수확량 25% 증가", "물 사용량 40% 절약", "농약 사용 30% 감소"],
    image: "/smart-farming-ai-system.jpg",
  },
]

interface PortfolioSectionProps {
  searchQuery?: string
}

export function PortfolioSection({ searchQuery = "" }: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState("전체")
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null)

  const categories = ["전체", "제조업", "금융", "의료", "이커머스", "자동차", "농업"]

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === "전체" || project.category === selectedCategory
    const matchesSearch =
      searchQuery === "" ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()))

    return matchesCategory && matchesSearch
  })

  return (
    <section id="portfolio" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">💼 프로젝트 포트폴리오</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            다양한 산업 분야에서 AI 기술을 성공적으로 적용한 실제 프로젝트 사례들
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="hover:scale-105 transition-transform"
            >
              {category}
            </Button>
          ))}
        </div>

        {searchQuery && (
          <div className="text-center mb-8">
            <p className="text-muted-foreground">
              "{searchQuery}" 검색 결과: {filteredProjects.length}개 프로젝트
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group cursor-pointer"
            >
              <div className="aspect-video bg-muted relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg?height=200&width=400&query=AI project thumbnail"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Badge className="absolute top-4 left-4 group-hover:scale-110 transition-transform" variant="secondary">
                  {project.category}
                </Badge>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        size="sm"
                        className="bg-white/90 text-black hover:bg-white"
                        onClick={() => setSelectedProject(project)}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        자세히 보기
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="text-2xl">{selectedProject?.title}</DialogTitle>
                      </DialogHeader>
                      {selectedProject && (
                        <div className="space-y-6">
                          <img
                            src={
                              selectedProject.image || "/placeholder.svg?height=300&width=600&query=AI project detail"
                            }
                            alt={selectedProject.title}
                            className="w-full aspect-video object-cover rounded-lg"
                            loading="lazy"
                          />
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <h3 className="font-semibold mb-2">프로젝트 정보</h3>
                              <div className="space-y-2 text-sm">
                                <div>
                                  <strong>클라이언트:</strong> {selectedProject.client}
                                </div>
                                <div>
                                  <strong>분야:</strong> {selectedProject.category}
                                </div>
                              </div>
                            </div>
                            <div>
                              <h3 className="font-semibold mb-2">기술 스택</h3>
                              <div className="flex flex-wrap gap-2">
                                {selectedProject.technologies.map((tech, techIndex) => (
                                  <Badge key={techIndex} variant="outline" className="text-xs">
                                    {tech}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                          <div>
                            <h3 className="font-semibold mb-2">프로젝트 설명</h3>
                            <p className="text-muted-foreground">{selectedProject.description}</p>
                          </div>
                          <div>
                            <h3 className="font-semibold mb-2">주요 성과</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              {selectedProject.results.map((result, resultIndex) => (
                                <div key={resultIndex} className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
                                  <TrendingUp className="w-4 h-4 text-green-500" />
                                  <span className="text-sm">{result}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-lg text-balance group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
                <p className="text-sm text-primary font-medium">{project.client}</p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 text-pretty">{project.description}</p>

                <div className="mb-4">
                  <h4 className="text-sm font-medium mb-2">기술 스택</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.technologies.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-medium mb-2">주요 성과</h4>
                  <div className="text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-3 h-3 text-green-500" />
                      {project.results[0]}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-lg font-medium mb-2">검색 결과가 없습니다</h3>
            <p className="text-muted-foreground">다른 검색어나 카테고리를 시도해보세요</p>
          </div>
        )}
      </div>
    </section>
  )
}
