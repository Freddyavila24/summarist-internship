"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  AiOutlineHome,
  AiOutlineSearch,
  AiOutlineSetting,
  AiOutlineQuestionCircle,
  AiOutlineLogin,
  AiOutlineLogout,
} from "react-icons/ai";

import { BsBookmark, BsPencil } from "react-icons/bs";

import Logo from "@/public/assets/logo.png";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { openModal } from "@/redux/slices/modalSlice";
import { auth } from "@/firebase/Configs";
import { signOut } from "firebase/auth";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.auth.user);
  const loading = useAppSelector((state) => state.auth.loading);

  // Open login modal
  function handleLogin() {
    onClose();
    dispatch(openModal());
  }

  // Firebase logout
  async function handleLogout() {
    try {
      await signOut(auth);
      onClose();
    } catch (error) {
      console.error("Unable to log out:", error);
    }
  }

  return (
    <aside
      id="dashboard-sidebar"
      className={`sidebar ${isOpen ? "sidebar--open" : ""}`}
    >
      {/* Sidebar logo */}
      <div className="sidebar__logo">
        <Link href="/" onClick={onClose}>
          <Image
            src={Logo}
            alt="Summarist"
            className="sidebar__logo--img"
            priority
          />
        </Link>
      </div>

      <div className="sidebar__wrapper">
        {/* Top navigation */}
        <div className="sidebar__top">
          {/* For You */}
          <Link
            href="/for-you"
            onClick={onClose}
            className={`sidebar__link ${
              pathname === "/for-you" ? "sidebar__link--active" : ""
            }`}
          >
            <AiOutlineHome />
            <span>For you</span>
          </Link>

          {/* My Library */}
          {/* My Library */}
          <Link
            href="/library"
            onClick={onClose}
            className={`sidebar__link ${
              pathname === "/library" ? "sidebar__link--active" : ""
            }`}
          >
            <BsBookmark />
            <span>My Library</span>
          </Link>
          {/* Highlights */}
          <button className="sidebar__link" disabled>
            <BsPencil />
            <span>Highlights</span>
          </button>

          {/* Search */}
          <button className="sidebar__link" disabled>
            <AiOutlineSearch />
            <span>Search</span>
          </button>
        </div>

        {/* Bottom navigation */}
        <div className="sidebar__bottom">
          {/* Settings */}
          <Link
            href="/settings"
            onClick={onClose}
            className={`sidebar__link ${
              pathname === "/settings" ? "sidebar__link--active" : ""
            }`}
          >
            <AiOutlineSetting />
            <span>Settings</span>
          </Link>

          {/* Help and Support */}
          <button className="sidebar__link" disabled>
            <AiOutlineQuestionCircle />
            <span>Help & Support</span>
          </button>

          {/* Dynamic Login and Logout */}
          {!loading && (
            <>
              {user ? (
                <button className="sidebar__link" onClick={handleLogout}>
                  <AiOutlineLogout />
                  <span>Logout</span>
                </button>
              ) : (
                <button className="sidebar__link" onClick={handleLogin}>
                  <AiOutlineLogin />
                  <span>Login</span>
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
