"use client";

import Image from "next/image";
import { signOut } from "firebase/auth";
import Logo from "@/public/assets/logo.png";

import { auth } from "@/firebase/Configs";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { openModal } from "@/redux/slices/modalSlice";

export default function Navbar() {
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.auth.user);
  const loading = useAppSelector((state) => state.auth.loading);

  // Open login modal
  function handleLogin() {
    dispatch(openModal());
  }

  // Logout
  async function handleLogout() {
    try {
      await signOut(auth);
    } catch {
      window.alert("Unable to log out. Please try again.");
    }
  }

  return (
    <nav className="nav">
      <div className="nav__wrapper">
        <figure className="nav__img--mask">
          <Image
            src={Logo}
            alt="Summarist Logo"
            className="nav__img"
            priority
          />
        </figure>

        <ul className="nav__list--wrapper">
          {!loading && (
            <li>
              <button
                type="button"
                className="nav__list nav__list--login"
                onClick={user ? handleLogout : handleLogin}
              >
                {user ? "Logout" : "Login"}
              </button>
            </li>
          )}

          <li className="nav__list nav__list--mobile">About</li>

          <li className="nav__list nav__list--mobile">Contact</li>

          <li className="nav__list nav__list--mobile">Help</li>
        </ul>
      </div>
    </nav>
  );
}
