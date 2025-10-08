"use client";
import { useState } from 'react';
import Link from 'next/link';
import { UserCircleIcon } from '@heroicons/react/24/outline';
import useAuth from "@/state/auth";

const UserProfile = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const { user, isAuthenticated, logoutUser } = useAuth();

  const onLogout = () => {
    logoutUser();
    window.location.href = '/';
  };

  return (
    <div className="relative">
      <div onClick={toggleDropdown}>
        {user && isAuthenticated && user.avatar ? (
          <img
            src={user.avatar}
            alt="User Avatar"
            className="h-9 w-9 rounded-full cursor-pointer"
          />
        ) : (
          <UserCircleIcon className="h-9 w-9 text-white cursor-pointer" />
        )}
      </div>

      {isDropdownOpen && (
        <div className="absolute z-30 right-[0.4rem] mt-2 bg-primary text-white rounded shadow-md">
          <ul>
            <li className="px-4 py-2 hover:bg-white hover:text-primary cursor-pointer">
              <Link href="/my-profile">
                <span>Mon compte</span>
              </Link>
            </li>
            <li className="px-4 py-2 hover:bg-white hover:text-primary cursor-pointer">
              <Link href="/mes-pronos">
                <span>Mes Pronos</span> 
              </Link>
            </li>
            <li
              onClick={onLogout}
              className="px-4 py-2 hover:bg-white hover:text-primary cursor-pointer"
            >
              <span>Deconnexion</span>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default UserProfile;
