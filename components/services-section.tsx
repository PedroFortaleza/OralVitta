import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, Shield, Heart, Zap } from "lucide-react"

const services = [
  {
    icon: Sparkles,
    title: "Clareamento Dental",
    description: "Tecnologia avançada para um sorriso mais branco e radiante.",
  },
  {
    icon: Shield,
    title: "Implantes Dentários",
    description: "Soluções permanentes com materiais de alta qualidade.",
  },
  {
    icon: Heart,
    title: "Odontologia Estética",
    description: "Transforme seu sorriso com procedimentos estéticos modernos.",
  },
  {
    icon: Zap,
    title: "Tratamento Ortodôntico",
    description: "Aparelhos e alinhadores para corrigir seu sorriso.",
  },
]

export function ServicesSection() {
  return (
    <section id="servicos" className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance text-[#201652]">Nossos Serviços</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty">
            Oferecemos uma ampla gama de tratamentos odontológicos com tecnologia de ponta
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="border-2 hover:border-[#201652] transition-colors bg-white">
              <CardContent className="pt-6">
                <div className="w-14 h-14 rounded-lg bg-[#201652]/10 flex items-center justify-center mb-4">
                  <service.icon className="w-7 h-7 text-[#201652]" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-[#201652]">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
