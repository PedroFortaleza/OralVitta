import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/50 py-12 px-4 border-t">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">Oral Vitta</h3>
            <p className="text-muted-foreground mb-4">Cuidando do seu sorriso com excelência e dedicação</p>
            <div className="flex items-start gap-2 text-sm text-muted-foreground mb-2">
              <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
              <span>
                Q. 104 Norte Rua NE 1, 6 - nº 05, conjunto 02
                <br />
                Palmas - TO, 77006-016
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Horário de Atendimento</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>Segunda a Sexta: 8h às 18h</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>Sábado: 8h às 12h</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Contato</h4>
            <div className="space-y-3 text-sm">
              <a
                href="tel:+5563992385660"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>(63) 99238-5660</span>
              </a>
              <a
                href="mailto:contato@oralvitta.com.br"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>contato@oralvitta.com.br</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Oral Vitta Clínica Odontológica. Todos os direitos reservados.
          </p>
          <p className="text-xs text-muted-foreground mt-2">CRO-TO: Registro Profissional</p>
        </div>
      </div>
    </footer>
  )
}
