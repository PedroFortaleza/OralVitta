"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => scrollToSection("inicio")}
            className="text-2xl font-bold text-[#201652] hover:text-accent transition-colors"
          >
            Oral Vitta
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("inicio")}
              className="text-[#201652] hover:text-accent transition-colors font-medium"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("servicos")}
              className="text-[#201652] hover:text-accent transition-colors font-medium"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection("sobre")}
              className="text-[#201652] hover:text-accent transition-colors font-medium"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection("equipe")}
              className="text-[#201652] hover:text-accent transition-colors font-medium"
            >
              Equipe
            </button>
            <Button onClick={() => scrollToSection("contato")} size="lg">
              Contato
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-[#201652]" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("inicio")}
                className="text-[#201652] hover:text-accent transition-colors font-medium text-left"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection("servicos")}
                className="text-[#201652] hover:text-accent transition-colors font-medium text-left"
              >
                Serviços
              </button>
              <button
                onClick={() => scrollToSection("sobre")}
                className="text-[#201652] hover:text-accent transition-colors font-medium text-left"
              >
                Sobre
              </button>
              <button
                onClick={() => scrollToSection("equipe")}
                className="text-[#201652] hover:text-accent transition-colors font-medium text-left"
              >
                Equipe
              </button>
              <Button onClick={() => scrollToSection("contato")} className="w-full">
                Contato
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
