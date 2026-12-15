import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Clock } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { getPost, POSTS } from "@/content/posts";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Artigo não encontrado — IPTV Premiere" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const path = `/blog/${params.slug}`;
    return {
      ...pageMeta({
        title: `${loaderData.title} — Blog IPTV Premiere`,
        description: loaderData.description,
        path,
        image: loaderData.image,
        ogType: "article",
      }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: loaderData.title,
            description: loaderData.description,
            image: loaderData.image.startsWith("http")
              ? loaderData.image
              : `${SITE_URL}${loaderData.image}`,
            datePublished: loaderData.date,
            dateModified: loaderData.date,
            author: { "@type": "Organization", name: loaderData.author, url: SITE_URL },
            publisher: {
              "@type": "Organization",
              name: "IPTV Premiere",
              logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon-512x512.png` },
            },
            mainEntityOfPage: `${SITE_URL}${path}`,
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
              { "@type": "ListItem", position: 3, name: loaderData.title, item: `${SITE_URL}${path}` },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: loaderData.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
      ],
    };
  },
  component: PostPage,
  notFoundComponent: PostNotFound,
});

function PostNotFound() {
  return (
    <div className="pt-28 container-page py-20 text-center">
      <h1 className="font-display text-4xl font-extrabold text-[#F2FBF5]">Artigo não encontrado</h1>
      <p className="mt-3 text-[#9BB8A8]">
        Continue explorando os guias esportivos e tutoriais do blog IPTV Premiere.
      </p>
      <Link to="/blog" className="mt-6 inline-flex items-center gap-2 font-display font-bold text-[#A3E635] hover:underline">
        <ArrowLeft className="size-4" aria-hidden="true" /> Voltar ao blog
      </Link>
    </div>
  );
}

function PostPage() {
  const post = Route.useLoaderData();
  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb
          items={[
            { label: "Início", to: "/" },
            { label: "Blog", to: "/blog" },
            { label: post.title },
          ]}
        />
      </div>

      <header className="container-page">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex rounded-md border border-[#A3E635]/30 bg-[#0C1F15] px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#A3E635]">
            {post.category}
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-[#F2FBF5] sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-[#9BB8A8] leading-relaxed">{post.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-[#9BB8A8]">
            <span className="font-medium text-[#F2FBF5]">{post.author}</span>
            <span aria-hidden="true">•</span>
            <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
            <span aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3.5 text-[#A3E635]" aria-hidden="true" /> {post.readTime}
            </span>
          </div>
        </div>
      </header>

      <figure className="container-page mt-10">
        <div className="mx-auto max-w-4xl aspect-[16/9] overflow-hidden rounded-2xl border border-[#A3E635]/25">
          <img
            src={post.image}
            alt={post.imageAlt}
            title={post.title}
            width={1200}
            height={675}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </figure>

      <div className="container-page mt-10 pb-16">
        <div className="mx-auto max-w-3xl space-y-5 text-base sm:text-lg text-[#C4DBD0] leading-relaxed">
          {post.body.map((paragraph: string, i: number) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-3xl relative overflow-hidden rounded-3xl border border-[#A3E635]/40 bg-gradient-to-br from-[#0F3D22] via-[#0C1F15] to-[#132F0E] p-8 sm:p-10 text-center">
          <h2 className="font-display text-2xl font-extrabold text-[#F2FBF5] sm:text-3xl">
            Pronto para testar o IPTV Premiere em 60fps?
          </h2>
          <p className="mt-2 text-[#D7EDE0]">
            Peça agora seu teste grátis pelo WhatsApp sem cartão e valide o baixo delay na sua tela.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword={`Teste IPTV Premiere via ${post.slug}`}
              label="Fazer Teste Grátis"
              variant="whatsapp"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword={`Assinatura IPTV Premiere via ${post.slug}`}
              label="Assinar Agora"
              variant="lime"
            />
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-3xl">
          <h2 className="font-display text-2xl font-extrabold text-[#F2FBF5] sm:text-3xl">
            Perguntas frequentes sobre o tema
          </h2>
          <div className="mt-6">
            <FaqAccordion items={post.faq} />
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <h2 className="font-display text-2xl font-extrabold text-[#F2FBF5] sm:text-3xl">
            Continue lendo
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="group stadium-card overflow-hidden rounded-2xl transition-all hover:-translate-y-1 hover:border-[#A3E635]/50"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#061A10]">
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    title={p.title}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={675}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="font-display text-[11px] font-bold uppercase tracking-wider text-[#A3E635]">
                    {p.category}
                  </span>
                  <h3 className="mt-1.5 font-display font-bold text-[#F2FBF5] group-hover:text-[#A3E635] transition-colors">
                    {p.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
