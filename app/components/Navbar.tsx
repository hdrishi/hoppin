"use client";
import { useUser } from "@/context/UserContext";
import {
  House,
  Megaphone,
  Settings,
  SquareArrowRightExit,
  User,
} from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [userSettingsOpen, setUserSettingsOpen] = useState(false);
  debugger;
  const userContext = useUser();

  return (
    <>
      <nav className="flex items-center justify-between bg-blue-500 p-2">
        <div className="flex-1">
          <House />
        </div>

        <div className="flex-1 text-center font-semibold">Hoppin</div>

        <div className="flex flex-1 justify-end items-center gap-4">
          <Megaphone />

          <div className="relative">
            <img
              src={userContext?.picture || "/default-avatar.png"}
              alt={userContext?.name || "User avatar"}
              className="w-10 h-10 rounded-full object-cover cursor-pointer scale-110"
              onClick={() => setUserSettingsOpen((prev) => !prev)}
            />
            {userSettingsOpen && (
              <div className="absolute right-0 top-12 bg-white rounded-md px-2 text-gray-800 shadow-xl font-medium tracking-wide flex flex-col gap-1 w-40 cursor-pointer z-50">
                <div className="-mx-2 rounded px-2 py-2 hover:bg-gray-500 hover:text-white">
                  <span className="flex items-center gap-2">
                    <Settings size={18} />
                    Settings
                  </span>
                </div>

                <div className="-mx-2 rounded px-2 py-2 hover:bg-gray-500 hover:text-white">
                  <span
                    className="flex items-center gap-2"
                    onClick={() => {
                      window.location.href = "/auth/logout";
                    }}
                  >
                    <SquareArrowRightExit size={18} />
                    Logout
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};
export default Navbar;
