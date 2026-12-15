import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { POSTS } from "@/content/posts";

const TITLE = "Blog IPTV Premiere — Guias de futebol ao vivo 4K, 60fps e Smart TV";
const DESCRIPTION =
  "Blog oficial do IPTV Premiere: guias práticos sobre baixa latência, configuração 4K na Smart TV, futebol no celular 4G/5G, estabilidade em clássicos e esportes ao vivo.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/blog" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Artigos do Blog IPTV Premiere",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          ],
        }),
      },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Blog" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Blog IPTV Premiere"
          title={
            <>
              Guias técnicos para <span className="gradient-text">assistir ao vivo</span> sem travar
            </>
          }
          description="Tutoriais práticos de imagem, rede, 60fps e dispositivos preparados por nossa equipe para você curtir cada rodada no máximo desempenho."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="group stadium-card flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#A3E635]/50"
            >
              <div className="aspect-[16/9] overflow-hidden bg-[#061A10]">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  title={post.title}
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={675}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="font-display text-xs font-bold uppercase tracking-wider text-[#A3E635]">
                  {post.category}
                </span>
                <h2 className="mt-2 font-display text-lg font-extrabold leading-snug text-[#F2FBF5] group-hover:text-[#A3E635] transition-colors">
                  {post.title}
                </h2>
                <p className="mt-2 flex-1 line-clamp-2 text-sm text-[#9BB8A8]">
                  {post.description}
                </p>
                <div className="mt-4 flex items-center gap-3 text-xs text-[#9BB8A8]">
                  <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                  <span aria-hidden="true">•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3.5" aria-hidden="true" /> {post.readTime}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
