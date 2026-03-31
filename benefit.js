import { ShieldCheck, Brain, Heart, Users, Clock, Award } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Profissionais Verificados",
    description: "Todos possuem registro ativo no CRP e formação específica em TDAH."
  },
  {
    icon: Brain,
    title: "Baseado em Evidências",
    description: "Apenas abordagens com comprovação científica: TCC, DBT e ABA."
  },
  {
    icon: Heart,
    title: "Acolhimento Real",
    description: "Atendimento 100% presencial para uma conexão terapêutica mais profunda."
  },
  {
    icon: Users,
    title: "Especialistas em TDAH",
    description: "Profissionais que entendem as nuances e comorbidades do TDAH."
  },
  {
    icon: Clock,
    title: "Horários Flexíveis",
    description: "Encontre disponibilidade que se encaixa na sua rotina."
  },
  {
    icon: Award,
    title: "Preço Justo",
    description: "Sessões a R$ 132 — psicoterapia de qualidade acessível."
  }
];

export default function Benefits() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-bold uppercase tracking-wider">Por que nos escolher</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-3">
            Tudo o que você precisa para cuidar do seu TDAH
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-card border border-border/50 rounded-3xl p-6 sm:p-8 hover:border-primary/30 hover:shadow-md transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                <b.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">{b.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{b.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}