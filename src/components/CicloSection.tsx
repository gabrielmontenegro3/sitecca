import { Search, ScanSearch, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: Search,
    num: "1.",
    title: "Inspeção",
    desc: "Mapeamento minucioso para identificação de falhas, manifestações patológicas e não conformidades em relação aos requisitos técnicos.",
  },
  {
    icon: ScanSearch,
    num: "2.",
    title: "Diagnóstico",
    desc: "Definição da criticidade e dos mecanismos de degradação. Avaliação técnica de desempenho e análise causal de anomalias detectadas.",
  },
  {
    icon: TrendingUp,
    num: "3.",
    title: "Prognóstico",
    desc: "Estimativa da evolução da degradação, redução da vida útil e avaliação do risco funcional para embasar o planejamento de manutenção.",
  },
];

const CicloSection = () => {
  return (
    <section id="aplicacoes" className="section-padding bg-secondary">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
          O Ciclo de Atuação
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Nossa metodologia de Engenharia Diagnóstica é estruturada em três pilares fundamentais para garantir a longevidade do ativo.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        {steps.map((step) => (
          <div key={step.title} className="bg-card rounded-2xl p-8 shadow-sm border">
            <div className="icon-circle-blue mb-6">
              <step.icon className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-1">
              <span className="text-primary">{step.num}</span> {step.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mt-3">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CicloSection;
