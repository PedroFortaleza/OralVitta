import { Award, Users, Clock } from "lucide-react"

const stats = [
  {
    icon: Award,
    value: "15+",
    label: "Anos de experiência",
  },
  {
    icon: Users,
    value: "5000+",
    label: "Pacientes atendidos",
  },
  {
    icon: Clock,
    value: "100%",
    label: "Dedicação e cuidado",
  },
]

export function AboutSection() {
  return (
    <section id="sobre" className="py-20 px-4 bg-[#201652]">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance text-white">Sobre a Oral Vitta</h2>
            <p className="text-lg text-gray-200 mb-6 leading-relaxed">
              A Oral Vitta é uma clínica odontológica moderna localizada em Palmas, Tocantins, dedicada a proporcionar
              cuidados dentários de excelência com tecnologia de ponta e uma equipe altamente qualificada.
            </p>
            <p className="text-lg text-gray-200 mb-8 leading-relaxed">
              Nossa missão é transformar sorrisos e promover a saúde bucal com atendimento humanizado, conforto e
              resultados excepcionais. Cada paciente é único e merece um tratamento personalizado.
            </p>

            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-accent mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-accent/20 to-white/10 flex items-center justify-center">
              <img
                src="/modern-dental-clinic.png"
                alt="Clínica Oral Vitta"
                className="rounded-2xl w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
