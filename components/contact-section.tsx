"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    alert("Mensagem enviada com sucesso! Entraremos em contato em breve.")
    setFormData({ name: "", email: "", phone: "", message: "" })
  }

  const handleWhatsAppClick = () => {
    window.open("https://api.whatsapp.com/message/QRJIIF7VX4DHO1?autoload=1&app_absent=0", "_blank")
  }

  return (
    <section id="contato" className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance text-[#201652]">Entre em Contato</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty">
            Estamos prontos para cuidar do seu sorriso. Agende sua consulta hoje mesmo!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <Card className="mb-6 bg-white">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-[#201652]/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#201652]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-[#201652]">Endereço</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Q. 104 Norte Rua NE 1, 6 - número 05, conjunto 02
                      <br />
                      Plano Diretor Norte
                      <br />
                      Palmas - TO, 77006-016
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-[#201652]/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-[#201652]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-[#201652]">Telefone</h3>
                    <a href="tel:+5563992385660" className="text-gray-600 hover:text-[#201652] transition-colors">
                      (63) 99238-5660
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-[#201652]">WhatsApp</h3>
                    <Button
                      onClick={handleWhatsAppClick}
                      variant="outline"
                      className="bg-green-500 hover:bg-green-600 text-white border-green-500 hover:border-green-600"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Fale conosco no WhatsApp
                    </Button>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#201652]/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-[#201652]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-[#201652]">E-mail</h3>
                    <a
                      href="mailto:contato@oralvitta.com.br"
                      className="text-gray-600 hover:text-[#201652] transition-colors"
                    >
                      contato@oralvitta.com.br
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="aspect-video rounded-xl overflow-hidden bg-muted">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.8!2d-48.3294766!3d-10.1833618!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9324cbaa0ed10367%3A0xdf978b4373b7b613!2sOral%20Vitta%20Cl%C3%ADnica%20Odontol%C3%B4gica!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <Card className="bg-white">
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2 text-[#201652]">
                    Nome completo
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Seu nome"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2 text-[#201652]">
                    E-mail
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2 text-[#201652]">
                    Telefone
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(00) 00000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2 text-[#201652]">
                    Mensagem
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Como podemos ajudar?"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className="bg-white"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full bg-[#201652] hover:bg-[#2a1d6b] text-white">
                  Enviar mensagem
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
