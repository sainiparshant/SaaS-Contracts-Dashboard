import React, { useEffect, useState } from "react"
import SideBar from "./components/SideBar"
import { MenuIcon } from "lucide-react"
import { useDispatch } from "react-redux"
import {logout} from './store/AuthSlice'
import { useNavigate } from "react-router-dom"

function Layout({ children }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [user, setUser] = useState(null)
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
        try {
            setUser(JSON.parse(storedUser));
        } catch (err) {
            console.error("Invalid user in localStorage", err);
        }
        }
    }, []);

    const handlelogout = () =>{
      dispatch(logout())
      navigate('/');

    }


  return (
    <div className="flex h-screen">
      <SideBar isMobileMenuOpen={isMobileMenuOpen} setIsMobileMenuOpen={setIsMobileMenuOpen} />

      <div className="flex flex-col flex-1">
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-300 bg-white">
          <button
            className="md:hidden mr-3"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <MenuIcon size={24} />
          </button>

          <h2 className="text-lg font-semibold">Dashboard</h2>

          <div className="relative">
           
            <div
              className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center cursor-pointer"
              onClick={() => setOpen(!open)}
            >
              {user?.username.charAt(0).toUpperCase()}
            </div>

           
            {open && (
              <div className="absolute right-0 mt-2 w-40 bg-white  shadow-lg rounded-md z-50 ">
                <div className="px-4 py-2 text-sm text-gray-700">
                  {user?.username}
                </div>
                <button
                 onClick={handlelogout}
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout
