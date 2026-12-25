import React from "react";
import Link from "next/link";
import Image from "next/image";
import { posts } from "@/lib/data";
import { constructMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Calendar, Clock, ArrowRight, BookOpen, User, Sparkles } from "lucide-react";

export const metadata = constructMetadata({
  title: "Blogs & Real Estate Guides | Shree Ananda Varahi Developers",
  description: "Read our latest articles on Narsingi luxury real estate trends, 2 & 3 BHK home buying tips, amenity guides, and architectural planning insights.",
  path: "/blog",
});

export default function BlogIndexPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Blogs", url: "/blog" },
  ]);

  const featuredPost = posts[0];
  const remainingPosts = posts.slice(1);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Hero Header */}
      <section className="relative py-20 bg-stone-950 border-b border-stone-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <ScrollReveal direction="down">
            <Badge variant="accent" className="px-4 py-1.5 rounded-full border-amber-500/30 bg-amber-500/10 text-amber-300">
              Shree Ananda Varahi Journal
            </Badge>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl sm:text-6xl font-serif font-bold text-stone-100 max-w-4xl mx-auto leading-tight">
              Real Estate Insights & <span className="gold-gradient-text">Living Guides</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-stone-300 text-base sm:text-lg font-light max-w-2xl mx-auto leading-relaxed">
              Expert articles on luxury living in Narsingi, 2 & 3 BHK home selection advice, construction quality standards, and urban lifestyle trends.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-20 bg-stone-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Featured Article Card */}
          {featuredPost && (
            <ScrollReveal>
              <div className="relative group rounded-3xl overflow-hidden bg-stone-950 border border-stone-800 hover:border-amber-500/50 transition-all duration-500 shadow-2xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-[480px] w-full bg-stone-900 overflow-hidden">
                    <Image
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent lg:hidden" />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-amber-500 text-stone-950 font-bold px-3 py-1">
                        Featured Article
                      </Badge>
                    </div>
                  </div>

                  <div className="lg:col-span-5 p-8 sm:p-12 space-y-6">
                    <div className="flex items-center gap-4 text-xs text-stone-400">
                      <span className="flex items-center gap-1.5 text-amber-400 font-medium">
                        <Calendar className="w-3.5 h-3.5" />
                        {featuredPost.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1.5 text-stone-400">
                        <Clock className="w-3.5 h-3.5" />
                        {featuredPost.readTime}
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl sm:text-4xl font-bold text-stone-100 group-hover:text-amber-400 transition-colors leading-tight">
                      <Link href={`/blog/${featuredPost.slug}`}>
                        {featuredPost.title}
                      </Link>
                    </h2>

                    <p className="text-stone-300 text-sm leading-relaxed font-light line-clamp-4">
                      {featuredPost.excerpt}
                    </p>

                    <div className="pt-4 flex items-center justify-between border-t border-stone-800">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-stone-800 border border-stone-700 flex items-center justify-center text-amber-400 font-bold text-xs">
                          {featuredPost.author.name[0]}
                        </div>
                        <div>
                          <span className="text-xs font-semibold text-stone-200 block">{featuredPost.author.name}</span>
                          <span className="text-[10px] text-stone-500 block">{featuredPost.author.role}</span>
                        </div>
                      </div>

                      <Button asChild variant="secondary" className="rounded-full gap-2 font-semibold">
                        <Link href={`/blog/${featuredPost.slug}`}>
                          <span>Read Story</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          )}

          {/* Grid of Other Articles */}
          {remainingPosts.length > 0 && (
            <div className="space-y-8">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <h3 className="font-serif text-2xl font-bold text-stone-100 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-amber-400" />
                  <span>Latest Articles & Guides</span>
                </h3>
                <span className="text-xs text-stone-400">{remainingPosts.length} Articles</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {remainingPosts.map((post, idx) => (
                  <ScrollReveal key={post.slug} delay={idx * 0.1}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="group flex flex-col h-full bg-stone-950 rounded-2xl overflow-hidden border border-stone-800 hover:border-amber-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/5"
                    >
                      <div className="relative h-56 w-full bg-stone-900 overflow-hidden">
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 right-3 bg-stone-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-stone-800 text-[11px] text-amber-400 font-medium flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </div>
                      </div>

                      <div className="p-6 flex flex-col flex-1 justify-between space-y-6">
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-xs text-stone-400">
                            <Calendar className="w-3.5 h-3.5 text-amber-400" />
                            <span>{post.date}</span>
                          </div>
                          <h3 className="font-serif text-xl font-bold text-stone-100 group-hover:text-amber-400 transition-colors leading-snug line-clamp-2">
                            {post.title}
                          </h3>
                          <p className="text-stone-400 text-xs sm:text-sm leading-relaxed font-light line-clamp-3">
                            {post.excerpt}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-stone-900 flex items-center justify-between text-xs">
                          <span className="text-stone-400 font-medium">{post.author.name}</span>
                          <span className="text-amber-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                            Read Guide <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}

          {/* Newsletter / Consultation Box */}
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-amber-950/40 via-stone-950 to-stone-950 border border-amber-500/30 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="font-serif text-2xl font-bold text-stone-100">Looking for 2 & 3 BHK Luxury Apartments?</h3>
              <p className="text-stone-400 text-sm font-light">Explore our ongoing project floor plans, pricing, and lifestyle amenities.</p>
            </div>
            <Button asChild variant="secondary" size="lg" className="rounded-full shrink-0">
              <Link href="/contact">Book Site Consultation</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
