import { ArrowRight, ShieldCheck } from "lucide-react";
import heroImage from "@/assets/hero-industrial.jpg";

const HeroSection = () => {
  return (
    <section className="section-padding pt-32 pb-24 bg-background">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-wider">
            Engenharia Diagnóstica Avançada
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold leading-tight text-foreground mb-6">
            Integridade do Ativo Construído em{" "}
            <span className="text-primary">Ambiente Industrial.</span>
          </h1>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8 max-w-lg">
            Inspeção, Diagnóstico e Prognóstico Técnico de Sistemas Construtivos em Operação. Atuação fundamentada na excelência técnica.
          </p>
          <a
            href="#metodologia"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Conhecer Metodologia
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="relative">
          <img
            src={heroImage}
            alt="Planta industrial"
            className="rounded-2xl w-full object-cover aspect-[4/3] shadow-xl"
          />
          <div className="absolute bottom-4 left-4 bg-foreground/90 text-background px-4 py-3 rounded-xl flex items-center gap-3 backdrop-blur-sm">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-muted opacity-70">Certificação Técnica</p>
              <p className="text-sm font-semibold">Padrões Normativos</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
