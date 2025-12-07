import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, User, Heart } from 'lucide-react';
import { Character } from '../types';

interface CharacterCardProps {
  character: Character;
}

const CharacterCard: React.FC<CharacterCardProps> = ({ character }) => {
  return (
    <Link
      to={`/chat/${character._id}`}
      className="block glass rounded-2xl overflow-hidden group card-hover border border-white/20"
    >
      <div className="aspect-square relative overflow-hidden">
        <img
          src={character.avatar}
          alt={character.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-white text-sm font-medium line-clamp-2 drop-shadow-lg">
              {character.personality}
            </p>
          </div>
        </div>
        {character.isPublic && (
          <div className="absolute top-3 right-3">
            <span className="px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold rounded-full shadow-lg">
              Public
            </span>
          </div>
        )}
      </div>
      
      <div className="p-5">
        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all">
          {character.name}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-4 leading-relaxed">
          {character.description}
        </p>
        
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-3">
          <div className="flex items-center space-x-3">
            <span className="flex items-center gap-1 px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-lg font-semibold">
              <MessageCircle className="w-3.5 h-3.5" />
              {character.messageCount}
            </span>
            <span className="flex items-center gap-1">
              <User className="w-3.5 h-3.5" />
              {character.createdBy?.username || 'Anonymous'}
            </span>
          </div>
        </div>
        
        {character.tags && character.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {character.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2.5 py-1 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 text-purple-700 dark:text-purple-300 rounded-lg text-xs font-medium border border-purple-200/50 dark:border-purple-700/50"
              >
                {tag}
              </span>
            ))}
            {character.tags.length > 3 && (
              <span className="px-2.5 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-lg text-xs font-medium">
                +{character.tags.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
};

export default CharacterCard;