"use client"

import { Button } from "@/components/ui/button"

export function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contato")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="inicio" className="pt-32 pb-20 px-4 bg-[#201652]">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance text-white">
            Seu sorriso é nossa <span className="text-accent">prioridade</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 text-pretty leading-relaxed">
            Cuidado odontológico de excelência em Palmas. Tecnologia avançada e profissionais especializados para
            transformar seu sorriso.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="text-lg px-8 bg-white text-[#201652] hover:bg-gray-100"
              onClick={scrollToContact}
            >
              Agende sua consulta
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 bg-transparent text-white border-white hover:bg-white/10"
            >
              Conheça nossos serviços
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
