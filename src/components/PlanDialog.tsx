import React, { useState } from "react";
import planApi from "../api/planApi";
import AppDialog from "./WindowModal";
import { usePostData } from "../useHook/useData";
import { on } from "events";
import { useQueryClient } from "@tanstack/react-query";

interface ISubscriptionHandle {
  name: string;
  price: number;
  duration: number;
  type: string;
  id: string;
}
interface ISubscriptionUpdateHandle {
  plan: {
    name: string;
    price: number;
    duration: number;
  };
  id: string;
}

interface PlanDialogProps {
  isOpen: boolean;
  onClose: () => void;
  plan: ISubscriptionHandle | null;
}

const PlanDialog: React.FC<PlanDialogProps> = ({ isOpen, onClose, plan }) => {
  const isEdit = !!plan;

  const [name, setName] = useState(plan?.name || "");
  const [price, setPrice] = useState(plan?.price || 0);
  const [duration, setDuration] = useState(plan?.duration || 0);
  const [type, setType] = useState(plan?.type || "USER");

  React.useEffect(() => {
    setName(plan?.name || "");
    setPrice(plan?.price || 0);
    setDuration(plan?.duration || 0);
    setType(plan?.type || "USER");
  }, [plan]);

  const c = useQueryClient();

  // Create
  const createPlan = usePostData<ISubscriptionHandle>({
    api: ({}) => planApi.createPlan({ name, price, duration, type }),
    queryKey: "plans",
    onSuccess: () => {
      // Reset fields after creation
      setName("");
      setPrice(0);
      setDuration(0);
      setType("USER");
      onClose();
      alert("Create plan successfully!");
      c.invalidateQueries({ queryKey: ["plans"] });
    },
    onError: (error) => {
      console.error("Error creating plan:", error);
    },
  });

  // Update
  const updatePlan = usePostData<ISubscriptionUpdateHandle>({
    api: ({ id, plan: { name, price, duration } }) =>
      planApi.updatePlan(id, { name, price, duration }),
    queryKey: "plans",
    onSuccess: () => {
      onClose();
      alert("Update plan successfully!");
      c.invalidateQueries({ queryKey: ["plans"] });
    },
    onError: (error) => {
      console.error("Error updating plan:", error);
    },
  });

  const handleSubmit = async () => {
    if (isEdit) {
      await updatePlan.mutateAsync({
        id: plan.id,
        plan: { name, price, duration },
      });
    } else {
      console.log(name, price, duration, type);

      await createPlan.mutateAsync({
        name,
        price,
        duration,
        type,
        id: "",
      });
    }
    onClose();
  };

  return (
    <AppDialog
      open={isOpen}
      onClose={onClose}
      title={isEdit ? "Edit Plan" : "Add New Plan"}
      footer={
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-gray-700/30 text-gray-300"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-400 to-blue-500 text-white hover:opacity-90 cursor-pointer transition-opacity"
          >
            {isEdit ? "Update" : "Create"}
          </button>
        </div>
      }
    >
      {/* Inputs */}
      <div className="space-y-4">
        <InputField label="Plan Name" value={name} onChange={setName} />

        <InputField
          label="Price"
          value={price}
          type="number"
          onChange={(val) => setPrice(Number(val))}
        />

        <InputField
          label="Duration (days)"
          value={duration}
          type="number"
          onChange={(val) => setDuration(Number(val))}
        />

        {!isEdit && (
          <SelectField
            label="Type"
            value={type}
            onChange={setType}
            options={["USER", "ARTIST"]}
          />
        )}
      </div>
    </AppDialog>
  );
};

export default PlanDialog;

// ============================
// InputField reusable
// ============================
const InputField = ({
  label,
  value,
  type = "text",
  onChange,
}: {
  label: string;
  value: any;
  type?: string;
  onChange: (v: string) => void;
}) => (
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

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}

function SelectField({ label, value, onChange, options }: SelectFieldProps) {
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
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
