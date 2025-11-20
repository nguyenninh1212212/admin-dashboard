import { useState } from 'react';
import { Search, Play, Edit, Trash2, Eye } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

interface Song {
  id: string;
  coverImage: string;
  title: string;
  artist: string;
  duration: string;
  status: 'PUBLISHED' | 'DRAFT';
  streams: string;
  releaseDate: string;
}

const mockSongs: Song[] = [
  { 
    id: 'S001', 
    coverImage: 'https://images.unsplash.com/photo-1644855640845-ab57a047320e?w=100&h=100&fit=crop', 
    title: 'Midnight Dreams', 
    artist: 'Luna Wave', 
    duration: '3:45', 
    status: 'PUBLISHED', 
    streams: '2.4M',
    releaseDate: '2024-05-15'
  },
  { 
    id: 'S002', 
    coverImage: 'https://images.unsplash.com/photo-1644855640845-ab57a047320e?w=100&h=100&fit=crop', 
    title: 'Electric Hearts', 
    artist: 'Neon Pulse', 
    duration: '4:12', 
    status: 'PUBLISHED', 
    streams: '2.1M',
    releaseDate: '2024-04-22'
  },
  { 
    id: 'S003', 
    coverImage: 'https://images.unsplash.com/photo-1644855640845-ab57a047320e?w=100&h=100&fit=crop', 
    title: 'Summer Nights', 
    artist: 'Solar Echo', 
    duration: '3:28', 
    status: 'PUBLISHED', 
    streams: '1.9M',
    releaseDate: '2024-06-01'
  },
  { 
    id: 'S004', 
    coverImage: 'https://images.unsplash.com/photo-1644855640845-ab57a047320e?w=100&h=100&fit=crop', 
    title: 'Lost in Time', 
    artist: 'Nova Sound', 
    duration: '5:03', 
    status: 'DRAFT', 
    streams: '0',
    releaseDate: '2024-07-10'
  },
  { 
    id: 'S005', 
    coverImage: 'https://images.unsplash.com/photo-1644855640845-ab57a047320e?w=100&h=100&fit=crop', 
    title: 'Crystal Sky', 
    artist: 'Stellar Beats', 
    duration: '3:55', 
    status: 'PUBLISHED', 
    streams: '1.5M',
    releaseDate: '2024-03-18'
  },
  { 
    id: 'S006', 
    coverImage: 'https://images.unsplash.com/photo-1644855640845-ab57a047320e?w=100&h=100&fit=crop', 
    title: 'Neon Nights', 
    artist: 'Neon Pulse', 
    duration: '4:20', 
    status: 'PUBLISHED', 
    streams: '1.3M',
    releaseDate: '2024-05-05'
  },
  { 
    id: 'S007', 
    coverImage: 'https://images.unsplash.com/photo-1644855640845-ab57a047320e?w=100&h=100&fit=crop', 
    title: 'Whispers', 
    artist: 'Midnight Muse', 
    duration: '2:58', 
    status: 'DRAFT', 
    streams: '0',
    releaseDate: '2024-07-20'
  },
  { 
    id: 'S008', 
    coverImage: 'https://images.unsplash.com/photo-1644855640845-ab57a047320e?w=100&h=100&fit=crop', 
    title: 'Cosmic Waves', 
    artist: 'Luna Wave', 
    duration: '4:35', 
    status: 'PUBLISHED', 
    streams: '1.8M',
    releaseDate: '2024-04-10'
  },
];

export function SongsManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredSongs = mockSongs.filter(song => {
    const matchesSearch = song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          song.artist.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || song.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadgeColor = (status: string) => {
    return status === 'PUBLISHED' 
      ? 'bg-green-500/10 text-green-400 border-green-500/20'
      : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-white text-2xl mb-2">Songs Management</h1>
        <p className="text-gray-400">Manage all songs and their publishing status</p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by title or artist..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-[#0F1829] border border-gray-800/50 text-white placeholder-gray-400 focus:outline-none focus:border-teal-500/50 transition-colors"
          />
        </div>
        
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-3 rounded-xl bg-[#0F1829] border border-gray-800/50 text-white focus:outline-none focus:border-teal-500/50 transition-colors"
        >
          <option value="all">All Status</option>
          <option value="PUBLISHED">Published</option>
          <option value="DRAFT">Draft</option>
        </select>
      </div>

      {/* Songs Table */}
      <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800/50">
                <th className="text-left px-6 py-4 text-gray-400 text-sm">Cover</th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">Title</th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">Artist</th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">Duration</th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">Status</th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">Streams</th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">Release Date</th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSongs.map((song) => (
                <tr key={song.id} className="border-b border-gray-800/30 hover:bg-[#0B1220] transition-colors">
                  <td className="px-6 py-4">
                    <ImageWithFallback 
                      src={song.coverImage}
                      alt={song.title}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                  </td>
                  <td className="px-6 py-4 text-white">{song.title}</td>
                  <td className="px-6 py-4 text-gray-400">{song.artist}</td>
                  <td className="px-6 py-4 text-gray-400">{song.duration}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-lg border text-xs ${getStatusBadgeColor(song.status)}`}>
                      {song.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-teal-400">{song.streams}</td>
                  <td className="px-6 py-4 text-gray-400">{song.releaseDate}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400 hover:bg-teal-500/20 transition-colors">
                        <Play className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
          <p className="text-gray-400 text-sm mb-2">Total Songs</p>
          <p className="text-white text-2xl">{mockSongs.length}</p>
        </div>
        <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
          <p className="text-gray-400 text-sm mb-2">Published</p>
          <p className="text-white text-2xl">{mockSongs.filter(s => s.status === 'PUBLISHED').length}</p>
        </div>
        <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
          <p className="text-gray-400 text-sm mb-2">Drafts</p>
          <p className="text-white text-2xl">{mockSongs.filter(s => s.status === 'DRAFT').length}</p>
        </div>
      </div>
    </div>
  );
}
