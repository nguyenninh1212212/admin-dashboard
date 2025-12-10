import { useState } from "react";
import { Search, Edit, Trash2 } from "lucide-react";
import { useData, usePostData } from "../useHook/useData";
import songApi from "../api/songs";

export function SongsManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const deleteSong = usePostData<string>({
    api: (id: string) => songApi.deleteSong(id), // dùng id! để chắc chắn nó có
    queryKey: "deleteSong",
    onSuccess: () => alert("Delete song successfully"),
    onError: (error) => alert("Delete song failed" + error),
  });

  const { data, isLoading } = useData({
    api: () => songApi.getSongs(),
    queryKey: "songs",
  });

  if (isLoading) return <div>Loading...</div>;

  // Filter logic theo API thật
  const filteredSongs = data.filter((song: any) => {
    const matchesSearch = song.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "Đã đăng" && song.deletedAt === null) ||
      (statusFilter === "Đã xóa" && song.deletedAt !== null);

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
          <p className="text-gray-400 text-sm mb-2">Tổng</p>
          <p className="text-white text-2xl">{data.length}</p>
        </div>

        <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
          <p className="text-gray-400 text-sm mb-2">Đã đăng</p>
          <p className="text-white text-2xl">
            {data.filter((s: any) => s.deletedAt === null).length}
          </p>
        </div>

        <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
          <p className="text-gray-400 text-sm mb-2">Đã xóa</p>
          <p className="text-white text-2xl">
            {data.filter((s: any) => s.deletedAt !== null).length}
          </p>
        </div>
      </div>

      {/* Title */}
      <div>
        <h1 className="text-white text-2xl mb-2">Quản lý ca khúc</h1>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by title..."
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
          <option value="Đã đăng">Đã đăng</option>
          <option value="Đã xóa">Đã xóa</option>
        </select>
      </div>

      {/* TABLE */}
      <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800/50">
                <th className="text-left px-6 py-4 text-gray-400 text-sm">
                  Title
                </th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">
                  VIP Only
                </th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">
                  Status
                </th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">
                  Created At
                </th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredSongs.map((song: any) => (
                <tr
                  key={song.id}
                  className="border-b border-gray-800/30 hover:bg-[#0B1220] transition-colors"
                >
                  <td className="px-6 py-4 text-white">{song.title}</td>

                  <td className="px-6 py-4">
                    {song.isVipOnly ? (
                      <span className="text-teal-400">Yes</span>
                    ) : (
                      <span className="text-gray-400">No</span>
                    )}
                  </td>

                  <td className="px-6 py-4">
                    {song.deletedAt === null ? (
                      <span className="text-green-400">Đã đăng</span>
                    ) : (
                      <span className="text-red-400">Đã xóa</span>
                    )}
                  </td>

                  <td className="px-6 py-4 text-gray-400">
                    {new Date(song.createdAt).toLocaleDateString()}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-colors"
                        onClick={() => deleteSong.mutate(song.id)}
                      >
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
    </div>
  );
}
