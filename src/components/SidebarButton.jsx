import { FileText } from "lucide-react"; // or any icon library
import React from "react";
function SidebarButton({ label, icon: Icon }) {
  return (
    <button
      className="flex items-center gap-2 w-full px-4 py-2 rounded-lg bg-gray-200 text-black cursor-pointer hover:bg-[#0d6efd] transition-colors hover:text-white"
    >
      {Icon && <Icon size={18} />}
      <span className="font-medium">{label}</span>
    </button>
  );
}

export default SidebarButton;
