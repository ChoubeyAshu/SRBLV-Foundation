
import React from 'react';
import { useCMS } from '../App';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog: React.FC = () => {
  const { data } = useCMS();

  return (
    <div className="pb-24 bg-white dark:bg-slate-900 min-h-screen">
      {/* Header */}
      <section className="pt-20 pb-12 px-4 border-b dark:border-slate-800">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-amber-500 font-black uppercase tracking-[0.2em] text-xs mb-4 block">Our Journal</span>
          <h1 className="text-4xl md:text-6xl font-black font-serif dark:text-white mb-6">Latest News & Stories</h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Follow our journey as we touch lives and build a better future together.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-16">
            {data.blog.map((post) => (
              <article key={post.id} className="group">
                <div className="relative h-96 rounded-[2.5rem] overflow-hidden mb-8 shadow-2xl">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                  <div className="absolute top-6 left-6">
                    <span className="bg-purple-600 text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-lg">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-6 text-sm text-slate-400 font-medium">
                    <div className="flex items-center space-x-2">
                      <Calendar size={16} className="text-amber-500" />
                      <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <User size={16} className="text-amber-500" />
                      <span>By {post.author}</span>
                    </div>
                  </div>
                  <h2 className="text-3xl font-black dark:text-white group-hover:text-purple-600 transition font-serif leading-tight">
                    {post.title}
                  </h2>
                  <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="pt-4">
                    <button className="flex items-center space-x-2 text-purple-600 font-black text-lg group/btn transition">
                      <span>Read Full Story</span>
                      <ArrowRight size={20} className="group-hover/btn:translate-x-2 transition" />
                    </button>
                  </div>
                </div>
              </article>
            ))}

            {data.blog.length === 0 && (
              <div className="text-center py-20 bg-slate-50 dark:bg-slate-800 rounded-3xl border dark:border-slate-700">
                <p className="text-slate-500">No blog posts found.</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-12">
            {/* Search */}
            <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-[2rem] border dark:border-slate-700 shadow-sm">
              <h4 className="text-xl font-black dark:text-white mb-6">Search Blog</h4>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Keywords..." 
                  className="w-full bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 rounded-2xl p-4 focus:outline-none focus:border-purple-600 dark:text-white transition"
                />
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-purple-900 text-white p-10 rounded-[2rem] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
              <h4 className="text-2xl font-black mb-4 font-serif">Stay Updated</h4>
              <p className="text-purple-300 mb-8 text-sm leading-relaxed">
                Join our monthly newsletter to receive stories of hope and impact directly in your inbox.
              </p>
              <form className="space-y-4">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="w-full bg-white/10 border border-white/20 rounded-xl p-4 text-white placeholder:text-white/40 focus:outline-none focus:bg-white/20 transition"
                />
                <button className="w-full bg-amber-500 hover:bg-amber-600 text-white font-black py-4 rounded-xl shadow-xl shadow-amber-500/20 transition">
                  Subscribe
                </button>
              </form>
            </div>

            {/* Popular Tags */}
            <div className="p-8">
              <h4 className="text-xl font-black dark:text-white mb-6 flex items-center">
                <Tag size={20} className="mr-2 text-purple-600" /> Categories
              </h4>
              <div className="flex flex-wrap gap-3">
                {['Education', 'Health', 'Impact', 'Donation', 'Volunteering', 'Events'].map(tag => (
                  <span key={tag} className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-full text-xs font-bold hover:bg-purple-100 dark:hover:bg-purple-900/30 hover:text-purple-600 cursor-pointer transition">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Blog;
