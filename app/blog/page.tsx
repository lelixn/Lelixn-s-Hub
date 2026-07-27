"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { SpotlightCard } from "@/components/SpotlightCard";
import { motion } from "framer-motion";
import { BLOG_POSTS, fetchHashnodePosts, BlogPost } from "@/content/blog";

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>(BLOG_POSTS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadHashnode() {
      const livePosts = await fetchHashnodePosts("lelienpanda");
      if (livePosts && livePosts.length > 0) {
        setPosts(livePosts);
      }
      setIsLoading(false);
    }
    loadHashnode();
  }, []);

  const featuredPost = posts.find((p) => p.featured) || posts[0];
  const otherPosts = posts.filter((p) => p.id !== featuredPost?.id);

  return (
    <div className="py-20 px-4">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <div className="space-y-6">
          <div className="space-y-4">
            <h1 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-500">
              Technical Log
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl font-light">
              Thoughts, blueprints, and strategies regarding frontend architectures, scaling databases, and systems design.
            </p>
          </div>

          {/* Retro Status Strip */}
          <div className="flex flex-wrap items-center gap-6 text-[10px] text-slate-500 font-mono border border-white/[0.04] bg-white/[0.01] p-3.5 rounded-xl max-w-2xl">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              GraphQL API: Active
            </span>
            <span>•</span>
            <span className="text-primary">Source: gql.hashnode.com</span>
            <span>•</span>
            <span className="text-accent">Node Gateway: Online</span>
            <span>•</span>
            <span className="text-yellow-500/80">Query: User.publication</span>
          </div>
        </div>

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-center gap-3 text-sm text-slate-500 font-mono">
            <div className="w-4 h-4 border-2 border-slate-700 border-t-primary rounded-full animate-spin" />
            Querying Hashnode Endpoint...
          </div>
        )}

        {/* Featured Post */}
        {!isLoading && featuredPost && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <SpotlightCard spotlightColor="rgba(139, 92, 246, 0.2)">
              <a 
                href={featuredPost.externalUrl || `/blog/${featuredPost.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full group no-underline text-foreground space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                    <span className="bg-primary/80 border border-primary/20 text-white text-[10px] px-3 py-1 rounded-full uppercase tracking-wider">
                      Featured Blueprint
                    </span>
                    <span className="text-slate-500">{featuredPost.date}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-500">{featuredPost.readTime}</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white group-hover:text-primary transition-colors">
                    {featuredPost.title}
                  </h2>
                  <p className="text-slate-400 text-lg leading-relaxed font-light">
                    {featuredPost.excerpt}
                  </p>
                </div>
                
                <div className="flex items-center text-sm font-semibold text-primary group-hover:translate-x-1.5 transition-transform duration-300">
                  Read Article &rarr;
                </div>
              </a>
            </SpotlightCard>
          </motion.div>
        )}

        {/* Other Posts Grid */}
        {!isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {otherPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <SpotlightCard spotlightColor="rgba(6, 182, 212, 0.15)">
                  <a 
                    href={post.externalUrl || `/blog/${post.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group no-underline text-foreground space-y-4 h-full flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-xs font-semibold text-slate-500">
                        <span className="text-primary uppercase tracking-wider">{post.category}</span>
                        <span>•</span>
                        <span>{post.date}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed font-light">
                        {post.excerpt}
                      </p>
                    </div>
                    
                    <div className="pt-4 flex items-center text-xs font-semibold text-primary group-hover:translate-x-1.5 transition-transform duration-300">
                      Read Article &rarr;
                    </div>
                  </a>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
