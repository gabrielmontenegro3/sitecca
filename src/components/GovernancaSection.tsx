import { CheckCircle, BarChart3, Link2, AlertTriangle } from "lucide-react";
import governanceImage from "@/assets/governance-image.jpg";

const features = [
  {
    icon: BarChart3,
    title: "Suporte à Tomada de Decisão",
    desc: "Dados técnicos consolidados que transformam vistorias em inteligência estratégica para o corpo diretivo.",
  },
  {
    icon: Link2,
    title: "Integração Diagnóstica",
    desc: "Elo vital entre o diagnóstico de campo e as decisões de investimento (CAPEX/OPEX) da planta.",
  },
  {
    icon: AlertTriangle,
    title: "Priorização de Intervenções",
    desc: "Metodologia baseada em matriz de risco para otimizar recursos e focar no que é verdadeiramente crítico.",
  },
];

const GovernancaSection = () => {
  return (
    <section id="governanca" className="dark-section section-padding">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-10">
            Governança Técnica do{" "}
            <span className="text-primary">Ativo Construído</span>
          </h2>
          <div className="space-y-8">
            {features.map((f) => (
              <div key={f.title} className="flex items-start gap-4">
                <div className="icon-circle-blue shrink-0">
                  <f.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base mb-1">{f.title}</h3>
                  <p className="text-sm leading-relaxed opacity-70">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <img
            src={governanceImage}
            alt="Governança técnica"
            className="rounded-2xl w-full object-cover aspect-[3/4] shadow-xl"
          />
          <div className="absolute bottom-6 right-6 bg-primary text-primary-foreground px-6 py-4 rounded-xl text-center">
            <p className="text-3xl font-extrabold">100%</p>
            <p className="text-xs uppercase tracking-widest font-semibold mt-1">Rastreabilidade Técnica</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GovernancaSection;
