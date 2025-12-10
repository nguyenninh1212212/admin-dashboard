import { useState, useEffect } from "react";
import AppDialog from "./WindowModal";
import userApi from "../api/auth"; // tự tạo phần API
import { usePostData } from "../useHook/useData";

interface CreateAccountDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function CreateAccountDialog({
  open,
  onClose,
}: CreateAccountDialogProps) {
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [roleName, setRoleName] = useState("user"); // default value

  // reset khi mở
  useEffect(() => {
    if (open) {
      setUsername("");
      setName("");
      setPassword("");
      setEmail("");
      setRoleName("user");
    }
  }, [open]);

  const mutate = usePostData<{
    username: string;
    name: string;
    password: string;
    email: string;
    roleName: string;
  }>({
    api: async ({ username, name, password, email, roleName }) =>
      await userApi.createUser({ username, name, password, email, roleName }),
    queryKey: "create account",
    onSuccess: () => alert("create account success"),
    onError: (err) => alert("Create account fail " + err),
  });

  const handleSubmit = async () => {
    await mutate.mutateAsync({ username, name, password, email, roleName });
    onClose();
  };

  return (
    <AppDialog
      open={open}
      onClose={onClose}
      title="Create New Account"
      footer={
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-gray-700/30 text-gray-300"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-400 to-blue-500 text-white hover:opacity-90"
          >
            Create
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        <Input label="Username" value={username} onChange={setUsername} />
        <Input label="Full Name" value={name} onChange={setName} />
        <Input label="Email" value={email} onChange={setEmail} />
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
        />

        <Select
          label="Role"
          value={roleName}
          onChange={setRoleName}
          options={["user", "staff"]}
        />
      </div>
    </AppDialog>
  );
}

function Input({ label, value, type = "text", onChange }) {
  return (
    <div className="space-y-1">
      <label className="text-gray-400 text-sm">{label}</label>
      <input
        type={type}
        className="w-full px-4 py-2 rounded-xl bg-[#0F1829] border border-gray-800/50 text-white"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <div className="flex flex-col space-y-1">
      <label className="text-sm text-gray-400">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-[#0B1220] border border-gray-700 rounded-lg px-3 py-2 text-white"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt.toUpperCase()}
          </option>
        ))}
      </select>
    </div>
  );
}
