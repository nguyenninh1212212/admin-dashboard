import { useState } from 'react';
import { Search, CheckCircle, Eye, Edit, Users } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface Artist {
  id: string;
  stageName: string;
  verified: boolean;
  bio: string;
  followers: string;
  totalSongs: number;
  totalStreams: string;
  joinDate: string;
}

const mockArtists: Artist[] = [
  { 
    id: 'A001', 
    stageName: 'Luna Wave', 
    verified: true, 
    bio: 'Electronic music producer creating dreamy soundscapes and ambient beats...', 
    followers: '245K', 
    totalSongs: 24,
    totalStreams: '12.5M',
    joinDate: '2024-02-20'
  },
  { 
    id: 'A002', 
    stageName: 'Neon Pulse', 
    verified: true, 
    bio: 'Synthwave artist bringing retro vibes to the modern era...', 
    followers: '189K', 
    totalSongs: 18,
    totalStreams: '9.8M',
    joinDate: '2024-01-08'
  },
  { 
    id: 'A003', 
    stageName: 'Solar Echo', 
    verified: true, 
    bio: 'Indie pop musician crafting catchy melodies with heartfelt lyrics...', 
    followers: '156K', 
    totalSongs: 32,
    totalStreams: '8.2M',
    joinDate: '2023-11-15'
  },
  { 
    id: 'A004', 
    stageName: 'Nova Sound', 
    verified: false, 
    bio: 'Experimental producer pushing boundaries of electronic music...', 
    followers: '78K', 
    totalSongs: 12,
    totalStreams: '4.5M',
    joinDate: '2024-04-10'
  },
  { 
    id: 'A005', 
    stageName: 'Stellar Beats', 
    verified: true, 
    bio: 'Hip-hop producer with a cosmic twist, blending trap and space sounds...', 
    followers: '312K', 
    totalSongs: 45,
    totalStreams: '18.9M',
    joinDate: '2023-09-22'
  },
  { 
    id: 'A006', 
    stageName: 'Midnight Muse', 
    verified: false, 
    bio: 'Singer-songwriter creating intimate acoustic performances...', 
    followers: '45K', 
    totalSongs: 8,
    totalStreams: '2.1M',
    joinDate: '2024-05-03'
  },
];

export function ArtistsManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [verifiedFilter, setVerifiedFilter] = useState<string>('all');
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);
  const [showDialog, setShowDialog] = useState(false);

  const filteredArtists = mockArtists.filter(artist => {
    const matchesSearch = artist.stageName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesVerified = verifiedFilter === 'all' || 
                            (verifiedFilter === 'verified' && artist.verified) ||
                            (verifiedFilter === 'unverified' && !artist.verified);
    return matchesSearch && matchesVerified;
  });

  const handleViewProfile = (artist: Artist) => {
    setSelectedArtist(artist);
    setShowDialog(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-white text-2xl mb-2">Artists Management</h1>
        <p className="text-gray-400">Manage artist profiles and verification status</p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by stage name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-[#0F1829] border border-gray-800/50 text-white placeholder-gray-400 focus:outline-none focus:border-teal-500/50 transition-colors"
          />
        </div>
        
        <select
          value={verifiedFilter}
          onChange={(e) => setVerifiedFilter(e.target.value)}
          className="px-4 py-3 rounded-xl bg-[#0F1829] border border-gray-800/50 text-white focus:outline-none focus:border-teal-500/50 transition-colors"
        >
          <option value="all">All Artists</option>
          <option value="verified">Verified Only</option>
          <option value="unverified">Unverified Only</option>
        </select>
      </div>

      {/* Artists Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArtists.map((artist) => (
          <div key={artist.id} className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6 hover:border-teal-500/30 transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <span className="text-white">{artist.stageName[0]}</span>
                </div>
                {artist.verified && (
                  <div className="p-1 rounded-full bg-green-500/10">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  </div>
                )}
              </div>
              <span className="px-3 py-1 rounded-lg border bg-gray-500/10 text-gray-400 border-gray-500/20 text-xs">
                {artist.id}
              </span>
            </div>

            <h3 className="text-white mb-2">{artist.stageName}</h3>
            <p className="text-gray-400 text-sm mb-4 line-clamp-2">{artist.bio}</p>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-gray-400 text-xs mb-1">Followers</p>
                <p className="text-white">{artist.followers}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs mb-1">Total Songs</p>
                <p className="text-white">{artist.totalSongs}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={() => handleViewProfile(artist)}
                className="flex-1 px-4 py-2 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 hover:bg-teal-500/20 transition-colors flex items-center justify-center gap-2"
              >
                <Eye className="w-4 h-4" />
                View Profile
              </button>
              <button className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20 transition-colors">
                <Edit className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Artist Profile Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="bg-[#0F1829] border border-gray-800/50 text-white max-w-3xl">
          <DialogHeader>
            <DialogTitle>Artist Profile</DialogTitle>
          </DialogHeader>
          {selectedArtist && (
            <div className="space-y-6">
              <div className="flex items-start gap-6">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-3xl">{selectedArtist.stageName[0]}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-white text-xl">{selectedArtist.stageName}</h3>
                    {selectedArtist.verified && (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    )}
                  </div>
                  <p className="text-gray-400 mb-4">{selectedArtist.bio}</p>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B1220] border border-gray-800/30">
                      <Users className="w-4 h-4 text-teal-400" />
                      <span className="text-white">{selectedArtist.followers}</span>
                      <span className="text-gray-400 text-sm">followers</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-[#0B1220] border border-gray-800/30">
                  <p className="text-gray-400 text-sm mb-1">Total Songs</p>
                  <p className="text-white text-xl">{selectedArtist.totalSongs}</p>
                </div>
                <div className="p-4 rounded-xl bg-[#0B1220] border border-gray-800/30">
                  <p className="text-gray-400 text-sm mb-1">Total Streams</p>
                  <p className="text-white text-xl">{selectedArtist.totalStreams}</p>
                </div>
                <div className="p-4 rounded-xl bg-[#0B1220] border border-gray-800/30">
                  <p className="text-gray-400 text-sm mb-1">Join Date</p>
                  <p className="text-white text-xl">{selectedArtist.joinDate}</p>
                </div>
              </div>

              <div>
                <h4 className="text-white mb-3">Top Songs</h4>
                <div className="space-y-2">
                  {['Midnight Dreams', 'Stellar Journey', 'Cosmic Vibes'].map((song, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-[#0B1220] border border-gray-800/30 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-500"></div>
                        <div>
                          <p className="text-white">{song}</p>
                          <p className="text-gray-400 text-sm">{(Math.random() * 2 + 1).toFixed(1)}M streams</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                {!selectedArtist.verified && (
                  <button className="flex-1 px-4 py-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 hover:bg-green-500/20 transition-colors">
                    Verify Artist
                  </button>
                )}
                <button className="flex-1 px-4 py-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20 transition-colors">
                  Edit Profile
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
