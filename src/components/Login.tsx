import { useState, useContext } from "react";
import { AuthContext } from "../useHook/useAuth";

export default function LoginPage() {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      setError("Email và mật khẩu không được bỏ trống");
      return;
    }
    setError("");
    login(form); // gọi vào mutation
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0B1220] px-4 w-2/3">
      <div className="bg-[#0F1829] p-8 rounded-2xl shadow-xl  max-w-md border border-gray-800/50">
        <h1 className="text-2xl font-bold text-white mb-6 text-center">
          Login to MusicAdmin
        </h1>

        {error && (
          <div className="text-red-400 text-sm mb-4 text-center">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-gray-300 text-sm">Email</label>
            <input
              type="text"
              className="w-full p-3 mt-1 rounded-lg bg-gray-900 text-white border border-gray-700 focus:border-teal-500 outline-none"
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
          </div>

          <div>
            <label className="text-gray-300 text-sm">Password</label>
            <input
              type="password"
              className="w-full p-3 mt-1 rounded-lg bg-gray-900 text-white border border-gray-700 focus:border-teal-500 outline-none"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-lg font-medium transition-all"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
