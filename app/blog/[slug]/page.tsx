import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { posts } from "@/lib/data";
import { constructMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema, generateArticleSchema } from "@/lib/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock, Share2, User, Phone, CheckCircle2, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};

  return constructMetadata({
    title: `${post.title} | Shree Ananda Varahi Developers`,
    description: post.excerpt,
    image: post.image,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const otherPosts = posts.filter((p) => p.slug !== slug);

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Blogs", url: "/blog" },
    { name: post.title, url: `/blog/${post.slug}` },
  ]);
  const articleSchema = generateArticleSchema(post);

  return (
    <>
      <JsonLd data={[breadcrumbSchema, articleSchema]} />

      <article className="py-16 bg-stone-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Top Bar */}
          <div className="flex items-center justify-between">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Blogs & Guides
            </Link>
            <Badge variant="outline" className="border-amber-500/30 text-amber-400">
              Shree Ananda Varahi Guide
            </Badge>
          </div>

          {/* Editorial Title Block */}
          <div className="space-y-6 text-center sm:text-left">
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100 leading-tight">
              {post.title}
            </h1>

            <p className="text-stone-300 text-base sm:text-lg font-light leading-relaxed">
              {post.excerpt}
            </p>

            {/* Author & Meta Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-y border-stone-800/80 py-4 text-xs text-stone-400">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-amber-400 font-bold text-sm">
                  {post.author.name[0]}
                </div>
                <div>
                  <span className="font-semibold text-stone-200 block">{post.author.name}</span>
                  <span className="text-[10px] text-stone-500 block">{post.author.role}</span>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <span className="flex items-center gap-1.5 text-stone-400">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1.5 text-stone-400">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  {post.readTime}
                </span>
              </div>
            </div>
          </div>

          {/* Hero Feature Image */}
          <div className="relative h-[360px] sm:h-[480px] w-full rounded-3xl overflow-hidden border border-stone-800 bg-stone-900 shadow-2xl">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-cover"
            />
          </div>

          {/* Key Insights Banner */}
          <div className="p-6 sm:p-8 rounded-2xl bg-stone-900/80 border border-amber-500/30 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              <span>Key Takeaway</span>
            </div>
            <p className="text-stone-200 text-sm sm:text-base font-light italic leading-relaxed">
              "Selecting a residence in Narsingi offers the optimal balance of ORR connectivity, proximity to Gachibowli Financial District, and long-term asset value."
            </p>
          </div>

          {/* Article Body Content */}
          <div className="space-y-6 text-stone-300 text-base leading-relaxed font-light pt-4 border-b border-stone-800 pb-12">
            {post.body.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? "first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-amber-400 first-letter:float-left first-letter:mr-3 first-letter:leading-none text-stone-200"
                    : ""
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Call to Action Box */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-stone-900 via-stone-950 to-stone-900 border border-amber-500/30 text-center space-y-6">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-100">
              Luxury 2 & 3 BHK Apartments Across West Hyderabad
            </h3>
            <p className="text-stone-300 text-sm font-light max-w-xl mx-auto leading-relaxed">
              Discover active luxury residential developments featuring high quality construction, Vastu compliance, and premium amenities.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <a
                href="tel:9848448474"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 fill-stone-950" />
                <span>Call Sales: 984-844-8474</span>
              </a>
              <Button asChild variant="outline" className="w-full sm:w-auto rounded-full border-stone-700 bg-stone-900 text-stone-200">
                <Link href="/contact">Book a Site Visit</Link>
              </Button>
            </div>
          </div>

          {/* Related Articles */}
          {otherPosts.length > 0 && (
            <div className="pt-12 space-y-8">
              <h3 className="font-serif text-2xl font-bold text-stone-100">Related Articles</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {otherPosts.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/blog/${other.slug}`}
                    className="group p-6 rounded-2xl bg-stone-900 border border-stone-800 hover:border-amber-500/40 transition-colors space-y-3 block"
                  >
                    <div className="flex items-center gap-2 text-xs text-amber-400 font-medium">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{other.readTime}</span>
                    </div>
                    <h4 className="font-serif text-lg font-bold text-stone-100 group-hover:text-amber-400 transition-colors line-clamp-2">
                      {other.title}
                    </h4>
                    <span className="text-xs text-stone-400 font-semibold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform pt-2">
                      Read Article <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  );
}
