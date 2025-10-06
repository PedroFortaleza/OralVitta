import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap } from "lucide-react"
import Image from "next/image"

const team = [
  {
    name: "Dr. Vitor Luiz",
    specialty: "Cirurgião-Dentista",
    description:
      "Especialista em implantodontia e reabilitação oral com mais de 10 anos de experiência.",
    image: "/professional-male-dentist.png",
  },
  {
    name: "Dra. Mônica Amaral",
    specialty: "Cirurgiã-Dentista",
    description:
      "Especialista em odontologia estética e ortodontia, dedicada a criar sorrisos perfeitos.",
    image: "/professional-female-dentist.png",
  },
]

export function TeamSection() {
  return (
    <section id="equipe" className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance text-[#201652]">
            Nossa Equipe
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty">
            Profissionais altamente qualificados e comprometidos com sua saúde bucal
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {team.map((member, index) => (
            <Card
              key={index}
              className="overflow-hidden border-2 hover:border-[#201652] transition-colors bg-white"
            >
              <div className="aspect-square relative bg-gradient-to-br from-[#201652]/10 to-accent/10">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
              </div>

              <CardContent className="pt-6">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-[#201652]/10 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-5 h-5 text-[#201652]" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-1 text-[#201652]">
                      {member.name}
                    </h3>
                    <p className="text-accent font-medium">{member.specialty}</p>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">{member.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
