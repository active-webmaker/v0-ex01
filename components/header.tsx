"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ModeToggle } from "@/components/mode-toggle"
import { Search, Menu, X } from "lucide-react"

interface HeaderProps {
  onSearch: (query: string) => void
}

export function Header({ onSearch }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(searchQuery)
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-bold text-primary">Daniel</h1>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => scrollToSection("expertise")}
              className="text-sm hover:text-primary transition-colors"
            >
              전문분야
            </button>
            <button onClick={() => scrollToSection("books")} className="text-sm hover:text-primary transition-colors">
              출간도서
            </button>
            <button onClick={() => scrollToSection("courses")} className="text-sm hover:text-primary transition-colors">
              클래스
            </button>
            <button
              onClick={() => scrollToSection("portfolio")}
              className="text-sm hover:text-primary transition-colors"
            >
              포트폴리오
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="text-sm hover:text-primary transition-colors"
            >
              후기
            </button>
            <button onClick={() => scrollToSection("contact")} className="text-sm hover:text-primary transition-colors">
              연락처
            </button>
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          {/* Search Form */}
          <form onSubmit={handleSearch} className="hidden sm:flex items-center space-x-2">
            <Input
              type="text"
              placeholder="클래스, 프로젝트 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-48"
            />
            <Button type="submit" size="sm" variant="ghost">
              <Search className="h-4 w-4" />
            </Button>
          </form>

          <ModeToggle />

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <div className="container py-4 space-y-4">
            <form onSubmit={handleSearch} className="flex items-center space-x-2">
              <Input
                type="text"
                placeholder="클래스, 프로젝트 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" size="sm" variant="ghost">
                <Search className="h-4 w-4" />
              </Button>
            </form>

            <nav className="flex flex-col space-y-2">
              <button
                onClick={() => scrollToSection("expertise")}
                className="text-left py-2 hover:text-primary transition-colors"
              >
                전문분야
              </button>
              <button
                onClick={() => scrollToSection("books")}
                className="text-left py-2 hover:text-primary transition-colors"
              >
                출간도서
              </button>
              <button
                onClick={() => scrollToSection("courses")}
                className="text-left py-2 hover:text-primary transition-colors"
              >
                클래스
              </button>
              <button
                onClick={() => scrollToSection("portfolio")}
                className="text-left py-2 hover:text-primary transition-colors"
              >
                포트폴리오
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="text-left py-2 hover:text-primary transition-colors"
              >
                후기
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-left py-2 hover:text-primary transition-colors"
              >
                연락처
              </button>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
