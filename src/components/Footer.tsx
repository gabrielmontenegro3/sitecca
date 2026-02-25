import { Zap } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 text-primary" />
          <span className="font-bold text-sm text-foreground">CCA ENGENHARIA</span>
        </div>
        <p className="text-xs text-muted-foreground">
          © 2026 CCA Engenharia. Todos os direitos reservados.
        </p>
        <div className="flex items-center gap-4">
          <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">LinkedIn</a>
          <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Instagram</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
