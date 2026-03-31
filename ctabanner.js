import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CTABanner() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-primary rounded-3xl p-8 sm:p-12 lg:p-16 text-center text-primary-foreground relative overflow-hidden"
        >
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Sua jornada de transformação{" "}
              <br className="hidden sm:block" />
              começa com um passo
            </h2>
            <p className="text-lg opacity-80 mt-4 max-w-xl mx-auto">
              Encontre agora um psicólogo especializado em TDAH e comece a construir as estratégias que vão mudar sua vida.
            </p>
            <Link to="/busca">
              <Button
                size="lg"
                variant="secondary"
                className="rounded-full px-10 font-bold text-base mt-8 gap-2"
              >
                Encontrar Meu Psicólogo
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}