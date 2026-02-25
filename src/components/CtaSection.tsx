import { Phone, Mail } from "lucide-react";

const CtaSection = () => {
  return (
    <section id="contato" className="section-padding">
      <div className="max-w-4xl mx-auto cta-gradient rounded-3xl px-8 py-16 md:px-16 text-center text-primary-foreground">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-4 leading-tight">
          Se sua organização busca reduzir riscos e preservar o valor patrimonial.
        </h2>
        <p className="opacity-90 mb-8">
          Entre em contato com nossos especialistas e solicite uma avaliação técnica preliminar.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-8">
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4" />
            <span className="text-sm font-medium">(85) 98509-7622</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4" />
            <span className="text-sm font-medium">contato@ccaengenharia.com.br</span>
          </div>
        </div>

        <a
          href="mailto:contato@ccaengenharia.com.br"
          className="inline-block bg-background text-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
        >
          Falar com Especialista
        </a>
      </div>
    </section>
  );
};

export default CtaSection;
