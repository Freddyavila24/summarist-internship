"use client";

import Image from "next/image";
import LoginImage from "@/public/assets/login.png";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { openModal } from "@/redux/slices/modalSlice";
import SettingsSkeleton from "@/components/SettingsSkeleton";
import useSubscription from "@/hooks/useSubscription";

export default function Settings() {
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.auth.user);
  const loading = useAppSelector((state) => state.auth.loading);

  // Dynamic Stripe subscription
  const { plan, loading: subscriptionLoading, error } = useSubscription();

  // Authentication and subscription loading state
  if (loading || subscriptionLoading) {
    return <SettingsSkeleton />;
  }

  return (
    <main className="settings">
      <h1 className="settings__title">Settings</h1>

      {!user ? (
        <div className="settings__login">
          {/* Login illustration */}
          <figure className="settings__login--image">
            <Image src={LoginImage} alt="Account login illustration" priority />
          </figure>

          <h2 className="settings__login--title">
            Log in to your account to see your details.
          </h2>

          <button
            className="btn settings__login--btn"
            onClick={() => dispatch(openModal())}
          >
            Login
          </button>
        </div>
      ) : (
        <>
          {/* Dynamic subscription plan */}
          <section className="settings__section">
            <h2 className="settings__subtitle">Your Subscription plan</h2>

            <p className="settings__text">
              {error ||
                (plan === "premium-plus"
                  ? "Premium Plus"
                  : plan === "premium"
                    ? "Premium"
                    : "Basic")}
            </p>
          </section>

          {/* Dynamic email */}
          <section className="settings__section">
            <h2 className="settings__subtitle">Email</h2>

            <p className="settings__text">
              {user.email || "No email associated with this account"}
            </p>
          </section>
        </>
      )}
    </main>
  );
}
