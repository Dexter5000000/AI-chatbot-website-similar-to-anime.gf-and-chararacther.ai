import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Send, ArrowLeft, MoreVertical, Trash2 } from 'lucide-react';
import { io, Socket } from 'socket.io-client';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';
import MessageBubble from '../components/MessageBubble';
import { Character, Message } from '../types';

const Chat: React.FC = () => {
  const { characterId } = useParams<{ characterId: string }>();
  const { user, token } = useAuth();
  const [character, setCharacter] = useState<Character | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!characterId || !token) return;

    // Initialize socket
    const newSocket = io(process.env.REACT_APP_SERVER_URL || 'http://localhost:5000', {
      auth: { token }
    });

    newSocket.on('connect', () => {
      console.log('Connected to server');
      newSocket.emit('join-character', characterId);
    });

    newSocket.on('error', (error) => {
      toast.error(error.message);
    });

    newSocket.on('message', (message: Message) => {
      setMessages(prev => [...prev, message]);
      setIsTyping(false);
    });

    newSocket.on('user-typing', (data) => {
      if (data.userId !== user?.id) {
        setIsTyping(data.isTyping);
      }
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, [characterId, token, user?.id]);

  useEffect(() => {
    fetchCharacter();
    fetchMessages();
  }, [characterId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchCharacter = async () => {
    try {
      const response = await fetch(`/api/characters/${characterId}`);
      if (!response.ok) throw new Error('Character not found');
      const data = await response.json();
      setCharacter(data);
    } catch (error) {
      toast.error('Failed to load character');
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async () => {
    try {
      const response = await fetch(`/api/chat/history/${characterId}`);
      const data = await response.json();
      setMessages(data.messages || []);
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !socket) return;

    const messageContent = newMessage.trim();
    setNewMessage('');
    inputRef.current?.focus();

    socket.emit('send-message', {
      characterId,
      content: messageContent
    });

    // Simulate typing indicator
    setIsTyping(true);
  };

  const handleClearHistory = async () => {
    if (!window.confirm('Are you sure you want to clear the chat history?')) return;

    try {
      const response = await fetch(`/api/chat/history/${characterId}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Failed to clear history');
      
      setMessages([]);
      toast.success('Chat history cleared');
    } catch (error) {
      toast.error('Failed to clear chat history');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!character) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Character not found
        </h2>
        <Link
          to="/characters"
          className="text-primary-600 dark:text-primary-400 hover:underline"
        >
          Back to Characters
        </Link>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col glass-strong rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
      {/* Chat Header */}
      <div className="glass-strong border-b border-white/20 p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link
              to="/characters"
              className="p-2.5 hover:bg-white/50 dark:hover:bg-white/5 rounded-xl transition-all duration-300"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </Link>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl blur-md opacity-50"></div>
              <img
                src={character.avatar}
                alt={character.name}
                className="relative w-12 h-12 rounded-2xl ring-2 ring-white/50 dark:ring-white/20"
              />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                {character.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-1">
                {character.description}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleClearHistory}
              className="p-2.5 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 rounded-xl transition-all duration-300 text-gray-600 dark:text-gray-400"
              title="Clear chat history"
            >
              <Trash2 className="w-5 h-5" />
            </button>
            <button className="p-2.5 hover:bg-white/50 dark:hover:bg-white/5 rounded-xl transition-all duration-300 text-gray-600 dark:text-gray-400">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                <span className="text-5xl">💬</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Start a conversation
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Send a message to {character.name} to begin chatting
              </p>
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))
        )}
        
        {isTyping && (
          <div className="flex items-center space-x-3 message-enter">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
              <div className="w-6 h-6 bg-white rounded-xl"></div>
            </div>
            <div className="glass px-5 py-3 rounded-2xl border border-white/20">
              <div className="flex space-x-1.5">
                <div className="w-2.5 h-2.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full typing-indicator"></div>
                <div className="w-2.5 h-2.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full typing-indicator" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2.5 h-2.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full typing-indicator" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="glass-strong border-t border-white/20 p-5">
        <form onSubmit={handleSendMessage} className="flex space-x-3">
          <input
            ref={inputRef}
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder={`Message ${character.name}...`}
            className="flex-1 px-5 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-2xl bg-white/50 dark:bg-gray-800/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all placeholder:text-gray-400"
            maxLength={2000}
          />
          <button
            type="submit"
            disabled={!newMessage.trim()}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl hover:shadow-lg hover:shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 font-semibold hover:scale-105 disabled:hover:scale-100"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chat;