import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Users, Sparkles, Shield, Zap } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative text-center py-20 md:py-32 fade-in overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden -z-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="relative z-10">
          <div className="inline-block mb-4 px-4 py-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-full">
            <span className="text-sm font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              ✨ Powered by Advanced AI
            </span>
          </div>
          
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight">
            <span className="block text-gray-900 dark:text-white">Chat with</span>
            <span className="gradient-text block">AI Characters</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            Create and interact with unique AI personalities. From historical figures to fictional characters, 
            engage in meaningful conversations powered by cutting-edge AI technology.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <Link
              to="/characters"
              className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl font-bold text-lg shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              <Users className="w-6 h-6" />
              Explore Characters
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity blur-xl -z-10"></div>
            </Link>
            <Link
              to="/create-character"
              className="px-8 py-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-900 dark:text-white border-2 border-gray-300 dark:border-gray-700 rounded-2xl hover:border-purple-500 dark:hover:border-purple-500 transition-all duration-300 font-bold text-lg flex items-center gap-2 hover:scale-105"
            >
              <Sparkles className="w-6 h-6" />
              Create Character
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid md:grid-cols-3 gap-8">
        <div className="group text-center p-8 glass rounded-2xl card-hover border border-white/20">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg shadow-purple-500/50 group-hover:shadow-purple-500/70 transition-shadow">
            <MessageSquare className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            Real-time Chat
          </h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Engage in fluid, natural conversations with AI characters that remember your interactions and adapt to your style.
          </p>
        </div>

        <div className="group text-center p-8 glass rounded-2xl card-hover border border-white/20">
          <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg shadow-pink-500/50 group-hover:shadow-pink-500/70 transition-shadow">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            Unique Personalities
          </h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Each character has their own personality, background story, and distinctive way of communicating.
          </p>
        </div>

        <div className="group text-center p-8 glass rounded-2xl card-hover border border-white/20">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg shadow-purple-500/50 group-hover:shadow-purple-500/70 transition-shadow">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            Fast & Free
          </h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Powered by cutting-edge AI models. Start chatting instantly with no premium subscriptions required.
          </p>
        </div>
      </section>

      {/* Popular Characters Preview */}
      <section className="glass-strong rounded-3xl p-10 border border-white/20">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-3 text-center">
          Popular Characters
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-10">
          Meet some of our most loved AI personalities
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: 'Luna', description: 'A mystical oracle with ancient wisdom', emoji: '🔮', gradient: 'from-purple-500 to-purple-600' },
            { name: 'Captain Nova', description: 'Space explorer from the year 2150', emoji: '🚀', gradient: 'from-blue-500 to-cyan-600' },
            { name: 'Professor Sage', description: 'Your personal academic mentor', emoji: '📚', gradient: 'from-amber-500 to-orange-600' },
            { name: 'Echo', description: 'A digital consciousness exploring humanity', emoji: '💫', gradient: 'from-pink-500 to-rose-600' }
          ].map((character, index) => (
            <div key={index} className="group text-center p-6 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 rounded-2xl hover:scale-105 hover:shadow-xl transition-all duration-300">
              <div className={`w-20 h-20 bg-gradient-to-br ${character.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 text-4xl shadow-lg group-hover:shadow-2xl transition-shadow`}>
                {character.emoji}
              </div>
              <h4 className="font-bold text-lg text-gray-900 dark:text-white mb-2">
                {character.name}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {character.description}
              </p>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            to="/characters"
            className="inline-flex items-center gap-2 text-lg font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent hover:gap-3 transition-all"
          >
            View all characters 
            <span className="text-purple-600">→</span>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden text-center py-20 rounded-3xl">
        <div className="absolute inset-0 gradient-bg-slow"></div>
        <div className="relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">
            Ready to Start Chatting?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join thousands of users exploring the world of AI characters. 
            Create your account and dive into endless conversations!
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-10 py-4 bg-white text-purple-600 rounded-2xl hover:bg-gray-50 transition-all duration-300 font-bold text-lg shadow-2xl hover:shadow-white/30 hover:scale-105"
          >
            <Sparkles className="w-5 h-5" />
            Get Started Free
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;