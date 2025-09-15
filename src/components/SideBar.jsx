import React, { useState } from "react"
import { FileTextIcon, BarChart3Icon, FileBarChartIcon, Settings, XIcon, Upload } from "lucide-react"
import SidebarButton from "./SidebarButton"
import UploadModal from "./UploadModal";

const sidebarItems = [
  { 
    id: 1,
    title: "Contracts",
    href: "/dashboard",
    icon: FileTextIcon
  },
  { 
    id: 2,
    title: "Insights",
    href: "/insights",
    icon: BarChart3Icon
  },
  { 
    id: 3,
    title: "Reports",
    href: "/reports",
    icon: FileBarChartIcon
  },
  { 
    id: 4,
    title: "Settings",
    href: "/settings",
    icon: Settings 
  },
]

function SideBar({ isMobileMenuOpen, setIsMobileMenuOpen }) {
   const [open, setOpen] = useState(false);

  return (
    <>
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <div
        className={`
          fixed z-50 md:z-0 md:relative
          w-64 h-full bg-[#f7fafc] border-r border-gray-300 shadow-md
          transform transition-transform duration-300 ease-in-out
          ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-300">
          <h1 className="text-2xl font-bold text-indigo-600">ContractPro</h1>
          <button className="md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
            <XIcon size={22} />
          </button>
        </div>

       
        <div className="px-2 mt-4">
          <button 
            onClick={() => setOpen(true)}
          className="flex items-center gap-2 w-full px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700">
            <Upload size={18} />
            Upload Contracts
          </button>
          
        </div>
        

       
        <nav className="mt-4 px-2 space-y-2">
          {sidebarItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="block"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <SidebarButton label={item.title} icon={item.icon} />
            </a>
          ))}
        </nav>
      </div>
       <UploadModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  )
}

export default SideBar
