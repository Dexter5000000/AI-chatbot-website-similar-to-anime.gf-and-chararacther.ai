import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, MessageCircle, Heart, User as UserIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import CharacterCard from '../components/CharacterCard';
import { Character } from '../types';

const CharacterLibrary: React.FC = () => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const availableTags = [
    'Friendly', 'Wise', 'Funny', 'Romantic', 'Professional', 
    'Creative', 'Tech', 'Fantasy', 'Historical', 'Mystery'
  ];

  useEffect(() => {
    fetchCharacters();
  }, [search, selectedTags, page]);

  const fetchCharacters = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '12'
      });

      if (search) params.append('search', search);
      if (selectedTags.length > 0) params.append('tags', selectedTags.join(','));

      const response = await fetch(`/api/characters?${params}`);
      const data = await response.json();

      setCharacters(data.characters);
      setTotalPages(data.pagination.pages);
    } catch (error) {
      toast.error('Failed to load characters');
    } finally {
      setLoading(false);
    }
  };

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
    setPage(1);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchCharacters();
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white mb-4">
          Character <span className="gradient-text">Library</span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Discover and chat with amazing AI characters
        </p>
      </div>

      {/* Search and Filters */}
      <div className="glass-strong rounded-2xl p-6 lg:p-8 border border-white/20">
        <form onSubmit={handleSearch} className="mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative group">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-purple-500 w-5 h-5 transition-colors" />
              <input
                type="text"
                placeholder="Search characters..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl bg-white/50 dark:bg-gray-800/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all placeholder:text-gray-400"
              />
            </div>
            <button
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 font-semibold hover:scale-105"
            >
              Search
            </button>
          </div>
        </form>

        {/* Tags Filter */}
        <div>
          <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filter by tags
          </h3>
          <div className="flex flex-wrap gap-2">
            {availableTags.map(tag => (
              <button
                key={tag}
                onClick={() => handleTagToggle(tag)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  selectedTags.includes(tag)
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30 scale-105'
                    : 'bg-white/50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 border border-gray-300 dark:border-gray-600'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Characters Grid */}
      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="glass rounded-2xl h-96 overflow-hidden">
              <div className="animate-pulse">
                <div className="h-64 bg-gradient-to-br from-purple-200 to-pink-200 dark:from-purple-900/30 dark:to-pink-900/30 shimmer"></div>
                <div className="p-5 space-y-3">
                  <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded-lg w-3/4"></div>
                  <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded-lg w-full"></div>
                  <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded-lg w-2/3"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : characters.length === 0 ? (
        <div className="glass-strong rounded-2xl text-center py-16 px-4 border border-white/20">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <MessageCircle className="w-12 h-12 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            No characters found
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Try adjusting your search or filters
          </p>
          <Link
            to="/create-character"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all hover:scale-105"
          >
            <UserIcon className="w-5 h-5" />
            Create your first character
          </Link>
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {characters.map(character => (
              <CharacterCard key={character._id} character={character} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-3 mt-8">
              <button
                onClick={() => setPage(prev => Math.max(1, prev - 1))}
                disabled={page === 1}
                className="px-6 py-3 glass rounded-xl text-gray-700 dark:text-gray-300 font-semibold hover:bg-white/50 dark:hover:bg-white/5 disabled:opacity-50 disabled:cursor-not-allowed transition-all border border-white/20"
              >
                Previous
              </button>
              <span className="px-4 py-3 glass rounded-xl text-gray-700 dark:text-gray-300 font-semibold border border-white/20">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage(prev => Math.min(totalPages, prev + 1))}
                disabled={page === totalPages}
                className="px-6 py-3 glass rounded-xl text-gray-700 dark:text-gray-300 font-semibold hover:bg-white/50 dark:hover:bg-white/5 disabled:opacity-50 disabled:cursor-not-allowed transition-all border border-white/20"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default CharacterLibrary;