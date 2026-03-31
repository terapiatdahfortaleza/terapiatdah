import { useState } from "react";
import { blogPosts } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Calendar, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const categories = [...new Set(blogPosts.map((p) => p.categoria))];

const blogImages = [
  "https://media.base44.com/images/public/69cb2faff38b5186cda86f0b/c7d2ab40f_generated_b509a513.png",
  "https://media.base44.com/images/public/69cb2faff38b5186cda86f0b/3083d0386_generated_2dd4ab2b.png",
  "https://media.base44.com/images/public/69cb2faff38b5186cda86f0b/40417c9d3_generated_ee86c4ee.png",
  "https://media.base44.com/images/public/69cb2faff38b5186cda86f0b/3170ea2f5_generated_8cf7657c.png",
  "https://media.base44.com/images/public/69cb2faff38b5186cda86f0b/4fd4e7178_generated_92f86dde.png",
  "https://media.base44.com/images/public/69cb2faff38b5186cda86f0b/c7d2ab40f_generated_b509a513.png",
];

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const featured = blogPosts.find((p) => p.destaque);
  const regular = blogPosts.filter((p) => !p.destaque);
  const filtered = selectedCategory
    ? regular.filter((p) => p.categoria === selectedCategory)
    : regular;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="text-primary text-sm font-bold uppercase tracking-wider">Blog & Recursos</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold mt-3">
          Conhecimento que transforma
        </h1>
        <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
          Artigos sobre TDAH, abordagens terapêuticas e dicas práticas para o dia a dia.
        </p>
      </div>

      {/* Featured */}
      {featured && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="bg-card border border-border/50 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-0">
            <img
              src={blogImages[0]}
              alt={featured.titulo}
              className="w-full h-64 lg:h-full object-cover"
            />
            <div className="p-6 sm:p-10 flex flex-col justify-center">
              <Badge variant="secondary" className="rounded-full w-fit text-xs mb-4">
                {featured.categoria}
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight mb-3">
                {featured.titulo}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {featured.resumo}
              </p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                <Calendar className="w-4 h-4" />
                {featured.data}
              </div>
              <button className="text-primary font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all w-fit">
                Ler artigo completo <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1 order-2 lg:order-1">
          <div className="bg-card border border-border/50 rounded-3xl p-6 sticky top-32">
            <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">
              Categorias
            </h3>
            <div className="space-y-2">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`block w-full text-left text-sm py-2 px-3 rounded-xl transition-colors ${
                  !selectedCategory
                    ? "bg-accent text-primary font-semibold"
                    : "hover:bg-secondary text-muted-foreground"
                }`}
              >
                Todas
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                  className={`block w-full text-left text-sm py-2 px-3 rounded-xl transition-colors ${
                    selectedCategory === cat
                      ? "bg-accent text-primary font-semibold"
                      : "hover:bg-secondary text-muted-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="mt-8">
              <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">
                Destaques
              </h3>
              <div className="space-y-3">
                {blogPosts.slice(0, 3).map((post) => (
                  <div key={post.id} className="group cursor-pointer">
                    <p className="text-sm font-medium leading-snug group-hover:text-primary transition-colors">
                      {post.titulo}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{post.data}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Posts Grid */}
        <div className="lg:col-span-3 order-1 lg:order-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filtered.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-card border border-border/50 rounded-3xl overflow-hidden group hover:border-primary/30 hover:shadow-md transition-all cursor-pointer"
              >
                <img
                  src={blogImages[i + 1] || blogImages[0]}
                  alt={post.titulo}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-5">
                  <Badge variant="secondary" className="rounded-full text-xs mb-3">
                    {post.categoria}
                  </Badge>
                  <h3 className="font-bold text-base leading-snug mb-2 group-hover:text-primary transition-colors">
                    {post.titulo}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-3">
                    {post.resumo}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.data}
                    </span>
                    <span className="text-primary text-xs font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                      Ler mais <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}