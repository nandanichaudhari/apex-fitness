import React, { useState } from 'react';
import { blogPosts } from '../data';
import { BlogPost } from '../types';
import { BookOpen, Calendar, Clock, ArrowRight, User, Sparkles, X } from 'lucide-react';

export default function BlogHub() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [displayedPosts, setDisplayedPosts] = useState<BlogPost[]>(blogPosts.slice(0, 3));
  const [loading, setLoading] = useState(false);
  const [allLoaded, setAllLoaded] = useState(false);

  // Simulated Load More Posts with skeletal loaders
  const handleLoadMore = () => {
    setLoading(true);
    setTimeout(() => {
      // Append remaining posts
      setDisplayedPosts(blogPosts);
      setLoading(false);
      setAllLoaded(true);
    }, 1200);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Training': return { border: 'border-brand-cyan/30', bg: 'bg-brand-cyan/15', text: 'text-brand-cyan' };
      case 'Nutrition': return { border: 'border-brand-green/30', bg: 'bg-brand-green/15', text: 'text-brand-green' };
      case 'Recovery': return { border: 'border-purple-500/30', bg: 'bg-purple-500/15', text: 'text-purple-400' };
      default: return { border: 'border-brand-gold/30', bg: 'bg-brand-gold/15', text: 'text-brand-gold' };
    }
  };

  return (
    <section
      id="blog"
      className="relative w-full py-24 md:py-32 bg-void-black overflow-hidden"
    >
      {/* Background blurs */}
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-brand-cyan/2 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-heading text-xs uppercase tracking-[0.3em] text-brand-cyan font-bold mb-4">
            THE KNOWLEDGE
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-wider uppercase leading-none">
            FUEL YOUR MIND
          </h2>
          <p className="font-sans text-sm md:text-base text-neutral-400 max-w-lg mt-4 leading-relaxed">
            Acquire scientifically grounded, athletic-tier literature covering progressive tension, nutrition, biochemistry, and cognitive focus.
          </p>
        </div>

        {/* Master Column Grid: Left Column Featured post, Right list */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12 select-none text-left">
          
          {/* FEATURED MAIN ARTICLE (Spans Col 7) */}
          <div 
            onClick={() => setSelectedPost(blogPosts[0])}
            className="lg:col-span-7 flex flex-col justify-between bg-midnight/30 border border-white/5 hover:border-brand-cyan/20 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:scale-101 shadow-2xl group relative h-full min-h-[460px]"
          >
            {/* Ambient image background */}
            <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
              <img
                src={blogPosts[0].image}
                alt={blogPosts[0].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-104 filter brightness-[0.35] group-hover:brightness-[0.45]"
              />
            </div>

            {/* Dark Linear overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-void-black/50 to-transparent z-10 pointer-events-none" />

            {/* Content area */}
            <div className="relative z-20 p-6 md:p-8 flex flex-col justify-end h-full flex-1">
              
              {/* Category tag */}
              <div className="self-start mb-4">
                <span className="px-3 py-1 rounded-full border border-brand-cyan/30 bg-brand-cyan/15 font-heading text-[9px] font-extrabold tracking-widest text-brand-cyan uppercase">
                  FEATURED RESEARCH • {blogPosts[0].category}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display text-2xl md:text-4xl text-white tracking-wide uppercase leading-tight mb-4 group-hover:text-brand-cyan transition-colors">
                {blogPosts[0].title}
              </h3>

              {/* Excerpt */}
              <p className="font-sans text-xs md:text-sm text-neutral-300 max-w-xl leading-relaxed mb-6">
                {blogPosts[0].excerpt}
              </p>

              {/* Specs footer */}
              <div className="flex items-center justify-between border-t border-white/5 pt-4 text-neutral-400 text-xs">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-brand-cyan" />
                    <span>{blogPosts[0].date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-brand-gold" />
                    <span>{blogPosts[0].readTime} min read</span>
                  </div>
                </div>
                
                <span className="font-heading text-[10px] tracking-widest text-brand-cyan font-bold uppercase flex items-center gap-1 group-hover:translate-x-1.5 transition-transform duration-300">
                  READ ARTICLE
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>

            </div>

          </div>

          {/* RIGHT COLUMN GRID LIST (Spans Col 5) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Display list of non-featured articles */}
            {displayedPosts.slice(1).map((post) => {
              const catTheme = getCategoryColor(post.category);

              return (
                <div
                  key={post.id}
                  onClick={() => setSelectedPost(post)}
                  className="glass-panel hover:border-brand-cyan/20 p-5 rounded-2xl flex items-center gap-5 cursor-pointer transition-all duration-300 hover:scale-102 group border border-white/5"
                >
                  {/* Aspect 4:3 small image */}
                  <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                    />
                  </div>

                  {/* Text panel */}
                  <div className="flex-1 min-w-0">
                    <span className={`px-2 py-0.5 rounded text-[8px] font-heading font-extrabold tracking-widest uppercase border ${catTheme.border} ${catTheme.bg} ${catTheme.text}`}>
                      {post.category}
                    </span>
                    <h4 className="font-display text-lg text-white tracking-wider uppercase mt-2.5 truncate group-hover:text-brand-cyan transition-colors">
                      {post.title}
                    </h4>
                    
                    <div className="flex items-center gap-4 text-[10px] text-neutral-500 mt-2.5">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{post.readTime} mins</span>
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}

            {/* Simulated Skeleton Loader state cards */}
            {loading && (
              <div className="space-y-4">
                {[1, 2].map(skeleton => (
                  <div key={skeleton} className="glass-panel p-5 rounded-2xl flex items-center gap-5 border border-white/5 animate-pulse">
                    <div className="w-24 h-24 bg-neutral-900 rounded-xl shrink-0" />
                    <div className="flex-1 space-y-3">
                      <div className="h-4 bg-neutral-900 rounded w-1/4" />
                      <div className="h-5 bg-neutral-900 rounded w-4/5" />
                      <div className="h-3 bg-neutral-900 rounded w-2/5" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Load more trigger button */}
            {!allLoaded && (
              <button
                onClick={handleLoadMore}
                disabled={loading}
                className="w-full h-12 border border-white/5 bg-white/3 hover:bg-brand-cyan/15 hover:border-brand-cyan/30 text-white hover:text-brand-cyan text-xs font-bold uppercase tracking-widest rounded-xl cursor-pointer transition-all duration-300"
                id="blog-load-more-btn"
              >
                {loading ? 'HOLOGRAPHIC COMPRESSION IN IN PROGRESS...' : 'CALCULATE REMAINING POSTS'}
              </button>
            )}

          </div>

        </div>

      </div>

      {/* FULL ARTICLE POPUP VIEW DETAILS MODAL */}
      {selectedPost && (
        <div
          className="fixed inset-0 bg-black/90 z-[9999] flex items-center justify-center p-4 backdrop-blur-md animate-[fadeIn_0.25s_ease-out_forwards]"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-midnight border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh] select-none scale-95 animate-[scaleIn_0.3s_cubic-bezier(0.175,0.885,0.32,1.2)_forwards]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header banner Image */}
            <div className="relative h-48 md:h-64 shrink-0">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-transparent pointer-events-none" />
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 z-50 p-2 text-neutral-400 hover:text-brand-cyan border border-white/5 hover:border-brand-cyan/20 rounded-full cursor-pointer bg-black/50 transition-colors"
                aria-label="Close article modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Category badge */}
              <div className="absolute bottom-4 left-6">
                <span className="px-3 py-1 rounded-full border border-brand-cyan/30 bg-brand-cyan/15 text-brand-cyan font-heading text-[10px] font-extrabold tracking-widest uppercase">
                  {selectedPost.category.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Scrollable body content */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-4 text-left">
              
              <div className="flex items-center gap-4 text-neutral-500 text-xs font-semibold">
                <div className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  <span>AUTHOR: {selectedPost.author.toUpperCase()}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>DATE: {selectedPost.date.toUpperCase()}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>READ TIME: {selectedPost.readTime} MINS</span>
                </div>
              </div>

              <h3 className="font-display text-2xl md:text-3.5xl text-white tracking-wide uppercase leading-tight pt-2 border-b border-white/5 pb-4">
                {selectedPost.title}
              </h3>

              <div className="font-sans text-sm md:text-base text-neutral-300 leading-relaxed pt-2 space-y-4">
                <p className="font-semibold text-white italic">
                  "{selectedPost.excerpt}"
                </p>
                
                {/* Simulated extensive article paragraph blocks */}
                <p>
                  {selectedPost.content}
                </p>

                <p>
                  To apply this scientific knowledge effectively to your routine, we recommend consulting our accredited fitness architects during your next gym session block. Proper timing, progressive loading models, and hormonal safety matrices are essential pillars of sustained athletic growth.
                </p>
              </div>

            </div>

            {/* Footer buttons close */}
            <div className="p-6 border-t border-white/5 shrink-0 bg-void-black/40">
              <button
                onClick={() => setSelectedPost(null)}
                className="w-full h-12 bg-neutral-900 hover:bg-neutral-800 text-white font-sans font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer transition-all border border-white/5"
                id="close-article-btn"
              >
                DISMISS RESEARCH ARTICLE
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Styles */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </section>
  );
}
