import { useState } from "react";
import {
  Search,
  CheckCircle,
  Eye,
  Edit,
  Users,
  Ban,
  Check,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { useData, usePostData } from "../useHook/useData";
import artistApi from "../api/artist";
import admin from "../api/admin";
import { useQueryClient } from "@tanstack/react-query";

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

export function ArtistsManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [verifiedFilter, setVerifiedFilter] = useState<string>("all");
  const [selectedArtist, setSelectedArtist] = useState<any | null>(null);
  const [showDialog, setShowDialog] = useState(false);
  const { data, isLoading } = useData({
    api: artistApi.getArtists,
    queryKey: "artists",
  });
  const queryClient = useQueryClient();

  const mutate = usePostData<{ isBan: boolean; id: string }>({
    api: async ({ isBan, id }) =>
      await admin.ban({ ban: "ban-artist", isBan: !isBan, id }),

    queryKey: "ban-artist",

    onSuccess: () => {
      alert("Success");
      queryClient.invalidateQueries({ queryKey: ["artists"] });
    },

    onError: () => {
      alert("Failed");
      queryClient.invalidateQueries({ queryKey: ["artists"] });
    },
  });

  const datas = data ? data : [];
  const filteredArtists = datas.filter((artist: any) => {
    const matchesSearch = artist.stageName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesVerified =
      verifiedFilter === "all" ||
      (verifiedFilter === "true" && artist.isBan) ||
      (verifiedFilter === "false" && !artist.isBan);
    return matchesSearch && matchesVerified;
  });

  const handleViewProfile = (artist: Artist) => {
    setSelectedArtist(artist);
    setShowDialog(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-white text-2xl mb-2">Quản lý ca sĩ</h1>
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
          <option value="all">Tất cả nghệ sĩ</option>
          <option value="true">Ban</option>
          <option value="false">Tài khoản thường</option>
        </select>
      </div>

      {/* Artists Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArtists.map((artist: any) => (
          <div
            key={artist.id}
            className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6 hover:border-teal-500/30 transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <img
                  src={artist.avatarUrl}
                  alt=""
                  className="w-24 h-24 rounded-lg border"
                />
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
            <p className="text-gray-400 text-sm mb-4 line-clamp-2">
              {artist.bio}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-gray-400 text-xs mb-1">Người sở hữu</p>
                <p className="text-white">{artist.owner.name}</p>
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
                <img
                  src={selectedArtist.avatarUrl}
                  alt=""
                  className="w-24 h-24"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-white text-xl">
                      {selectedArtist.stageName}
                    </h3>
                    {selectedArtist.verified && (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    )}
                  </div>
                  <p className="text-gray-400 mb-4">{selectedArtist.bio}</p>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B1220] border border-gray-800/30">
                      <span className="text-white">
                        Người sở hữu:
                        <p>Tên: {selectedArtist.owner.name}</p>
                        <p>Email: {selectedArtist.owner.email}</p>
                        <p>
                          ID:{" "}
                          <span className="w-24 h-24 bg-red-500 ">
                            {selectedArtist.owner.id}
                          </span>
                        </p>
                        <p></p>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-white mb-3">Top Songs</h4>
                <div className="space-y-2">
                  {selectedArtist.songs.map((song: any, idx: number) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-[#0B1220] border border-gray-800/30 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          className="w-10 h-10 rounded-lg"
                          src={song.coverImage}
                        />
                        <div>
                          <p className="text-white">{song.title}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                {
                  <button
                    onClick={() =>
                      mutate.mutateAsync({
                        isBan: selectedArtist.isBan,
                        id: selectedArtist.id,
                      })
                    }
                    className={`flex-1 px-4 py-3 gap-2 justify-center flex item-center rounded-xl transition-colors cursor-pointer ${
                      selectedArtist.isBan
                        ? "bg-green-500/10 border border-green-500/20 text-green-400 hover:bg-green-500/20 "
                        : "bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 "
                    }`}
                  >
                    {!selectedArtist.isBan ? (
                      <>
                        <Ban /> <p>Ban</p>
                      </>
                    ) : (
                      <>
                        <Check /> <p>UnBan</p>
                      </>
                    )}
                  </button>
                }
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
