"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users, ChevronLeft, ChevronRight } from "lucide-react"

const scheduleData = [
  {
    date: "2024-01-15",
    title: "Python 기초 완성",
    time: "19:00-21:00",
    type: "live",
    participants: 24,
    maxParticipants: 30,
    level: "초급",
  },
  {
    date: "2024-01-17",
    title: "머신러닝 실습",
    time: "19:30-21:30",
    type: "live",
    participants: 18,
    maxParticipants: 25,
    level: "중급",
  },
  {
    date: "2024-01-20",
    title: "캐글 대회 전략",
    time: "14:00-17:00",
    type: "workshop",
    participants: 12,
    maxParticipants: 15,
    level: "고급",
  },
  {
    date: "2024-01-22",
    title: "생성형 AI 활용법",
    time: "19:00-21:00",
    type: "live",
    participants: 28,
    maxParticipants: 30,
    level: "중급",
  },
  {
    date: "2024-01-25",
    title: "딥러닝 프로젝트",
    time: "19:30-21:30",
    type: "live",
    participants: 15,
    maxParticipants: 20,
    level: "고급",
  },
  {
    date: "2024-01-27",
    title: "데이터 시각화",
    time: "10:00-12:00",
    type: "workshop",
    participants: 20,
    maxParticipants: 25,
    level: "초급",
  },
]

export function CalendarSection() {
  const [currentWeek, setCurrentWeek] = useState(0)

  const getWeekSchedule = (weekOffset: number) => {
    const today = new Date()
    const startOfWeek = new Date(today)
    startOfWeek.setDate(today.getDate() + weekOffset * 7)

    return scheduleData.filter((item) => {
      const itemDate = new Date(item.date)
      const weekStart = new Date(startOfWeek)
      const weekEnd = new Date(startOfWeek)
      weekEnd.setDate(weekStart.getDate() + 6)

      return itemDate >= weekStart && itemDate <= weekEnd
    })
  }

  const currentSchedule = getWeekSchedule(currentWeek)

  const getTypeColor = (type: string) => {
    switch (type) {
      case "live":
        return "bg-blue-500"
      case "workshop":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case "초급":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "중급":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "고급":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  return (
    <section id="schedule" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Calendar className="h-8 w-8 text-primary mr-3" />
            <h2 className="text-3xl font-bold">강의 일정</h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            다가오는 강의 일정을 확인하고 미리 신청하세요. 실시간 강의와 워크샵을 제공합니다.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Button variant="outline" onClick={() => setCurrentWeek(currentWeek - 1)} className="flex items-center">
              <ChevronLeft className="h-4 w-4 mr-2" />
              이전 주
            </Button>

            <h3 className="text-lg font-semibold">
              {currentWeek === 0 ? "이번 주" : `${Math.abs(currentWeek)}주 ${currentWeek > 0 ? "후" : "전"}`}
            </h3>

            <Button variant="outline" onClick={() => setCurrentWeek(currentWeek + 1)} className="flex items-center">
              다음 주
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>

          <div className="grid gap-4">
            {currentSchedule.length > 0 ? (
              currentSchedule.map((item, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <div className={`w-3 h-3 rounded-full ${getTypeColor(item.type)} mr-3`} />
                          <h3 className="text-lg font-semibold">{item.title}</h3>
                          <Badge className={`ml-2 ${getLevelColor(item.level)}`}>{item.level}</Badge>
                        </div>

                        <div className="flex items-center text-muted-foreground mb-2">
                          <Calendar className="h-4 w-4 mr-2" />
                          <span>{new Date(item.date).toLocaleDateString("ko-KR")}</span>
                          <Clock className="h-4 w-4 ml-4 mr-2" />
                          <span>{item.time}</span>
                        </div>

                        <div className="flex items-center text-muted-foreground">
                          <Users className="h-4 w-4 mr-2" />
                          <span>
                            {item.participants}/{item.maxParticipants}명 참여
                          </span>
                          <Badge variant="outline" className="ml-2">
                            {item.type === "live" ? "실시간" : "워크샵"}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex flex-col items-end">
                        <Button className="mb-2" disabled={item.participants >= item.maxParticipants}>
                          {item.participants >= item.maxParticipants ? "마감" : "신청하기"}
                        </Button>
                        <div className="text-sm text-muted-foreground">
                          {item.maxParticipants - item.participants}자리 남음
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="p-8 text-center">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">이 주에는 예정된 강의가 없습니다.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
