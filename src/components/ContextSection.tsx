import { Thermometer, Activity, Droplets, Network, CheckCircle } from "lucide-react";

const challenges = [
  { icon: Thermometer, title: "Variações Térmicas", desc: "Stress estrutural por ciclos térmicos contínuos em processos industriais." },
  { icon: Activity, title: "Vibrações", desc: "Impacto mecânico e fadiga de materiais em sistemas operacionais." },
  { icon: Droplets, title: "Humidade", desc: "Corrosão e degradação química em ambientes de alta agressividade." },
  { icon: Network, title: "Interfaces", desc: "Complexidade de integração entre infraestrutura e sistemas de processo." },
];

const checkpoints = [
  "Monitoração da degradação acelerada para evitar paradas não programadas.",
  "Análise de risco baseada em dados reais de exposição operacional.",
  "Garantia da segurança estrutural em ambientes de alta criticidade.",
];

const ContextSection = () => {
  return (
    <section id="metodologia" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        <div className="grid grid-cols-2 gap-6">
          {challenges.map((item) => (
            <div key={item.title} className="bg-secondary rounded-2xl p-6">
              <div className="icon-circle mb-4">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-sm text-foreground mb-1">{item.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-2">
            Contexto do <span className="text-primary">Ativo Industrial</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Ativos industriais enfrentam exposição contínua a variáveis críticas que impactam diretamente a integridade funcional.
          </p>
          <div className="space-y-4">
            {checkpoints.map((text, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContextSection;
