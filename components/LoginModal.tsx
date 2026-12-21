"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Google from "@/public/assets/google.png";
import { AiOutlineClose } from "react-icons/ai";
import { FaUser } from "react-icons/fa";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { closeModal } from "@/redux/slices/modalSlice";
import { auth, googleProvider } from "@/firebase/Configs";

import {
  signInWithPopup,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";

export default function LoginModal() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const isOpen = useAppSelector((state) => state.modal.isOpen);

  // React states
  const [isSignUp, setIsSignUp] = useState(false);
  const [isResetPassword, setIsResetPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // Close and reset modal
  function handleClose() {
    setIsSignUp(false);
    setIsResetPassword(false);
    setEmail("");
    setPassword("");
    setError("");
    setSuccess("");
    dispatch(closeModal());
  }

  // Redirect ONLY after successful authentication
  function handleAuthSuccess() {
    handleClose();
    router.push("/for-you");
  }

  // Google Login
  async function handleGoogleLogin() {
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      await signInWithPopup(auth, googleProvider);

      handleAuthSuccess();
    } catch {
      setError("Unable to sign in with Google.");
    } finally {
      setLoading(false);
    }
  }

  // Guest Login
  async function handleGuestLogin() {
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      await signInWithEmailAndPassword(auth, "guest@gmail.com", "guest123");

      handleAuthSuccess();
    } catch {
      setError("Unable to sign in as a guest.");
    } finally {
      setLoading(false);
    }
  }

  // Create an account
  async function handleSignUp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isSignUp || loading) return;

    setError("");
    setLoading(true);

    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password);

      handleAuthSuccess();
    } catch {
      setError("Unable to create account. Please check your details.");
    } finally {
      setLoading(false);
    }
  }

  // Email and Password Login
  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);

      handleAuthSuccess();
    } catch {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // Reset Password
  async function handleResetPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await sendPasswordResetEmail(auth, email.trim());

      setSuccess("If an account exists, a password reset link will be sent.");
    } catch {
      setError("Unable to reset password. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (!isOpen) return null;

  return (
    <div className="auth__wrapper">
      <div
        className="auth__overlay"
        onClick={() => {
          if (!loading) handleClose();
        }}
      />

      <div
        className="auth"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
      >
        <button
          type="button"
          className="auth__close--btn"
          onClick={handleClose}
          disabled={loading}
          aria-label="Close login modal"
        >
          <AiOutlineClose />
        </button>

        {/* Dynamic Title */}
        <div className="auth__title" id="auth-title">
          {isResetPassword
            ? "Reset your password"
            : isSignUp
              ? "Sign up to Summarist"
              : "Log in to Summarist"}
        </div>

        {/* Guest Login */}
        {!isSignUp && !isResetPassword && (
          <>
            <button
              type="button"
              className="btn auth__guest--btn"
              onClick={handleGuestLogin}
              disabled={loading}
            >
              <FaUser />
              Login as a Guest
            </button>

            <div className="auth__separator">
              <span>or</span>
            </div>
          </>
        )}

        {/* Google Login */}
        {!isResetPassword && (
          <>
            <button
              type="button"
              className="btn auth__google--btn"
              onClick={handleGoogleLogin}
              disabled={loading}
            >
              <div className="auth__google--icon">
                <Image src={Google} alt="Google" width={24} height={24} />
              </div>

              {isSignUp ? "Sign up with Google" : "Login with Google"}
            </button>

            <div className="auth__separator">
              <span>or</span>
            </div>
          </>
        )}

        {/* Authentication Form */}
        <form
          className="auth__form"
          onSubmit={
            isResetPassword
              ? handleResetPassword
              : isSignUp
                ? handleSignUp
                : handleLogin
          }
        >
          <input
            className="auth__input"
            type="email"
            placeholder="Email Address"
            aria-label="Email Address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            disabled={loading}
            required
          />

          {!isResetPassword && (
            <input
              className="auth__input"
              type="password"
              placeholder="Password"
              aria-label="Password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete={isSignUp ? "new-password" : "current-password"}
              minLength={isSignUp ? 6 : undefined}
              disabled={loading}
              required
            />
          )}

          {/* Error Message */}
          {error && (
            <p className="auth__error" role="alert">
              {error}
            </p>
          )}

          {/* Success Message */}
          {success && (
            <p className="auth__success" role="status">
              {success}
            </p>
          )}

          {/* Submit Button */}
          <button className="btn" type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : isResetPassword
                ? "Send reset password link"
                : isSignUp
                  ? "Sign up"
                  : "Login"}
          </button>
        </form>

        {/* Forgot Password */}
        {!isSignUp && !isResetPassword && (
          <button
            type="button"
            className="auth__forgot--password"
            disabled={loading}
            onClick={() => {
              setIsResetPassword(true);
              setError("");
              setSuccess("");
              setPassword("");
            }}
          >
            Forgot your password?
          </button>
        )}

        {/* Switch Modal */}
        <button
          type="button"
          className="auth__switch--btn"
          disabled={loading}
          onClick={() => {
            if (isResetPassword) {
              setIsResetPassword(false);
              setIsSignUp(false);
            } else {
              setIsSignUp(!isSignUp);
            }

            setError("");
            setSuccess("");
            setPassword("");
          }}
        >
          {isResetPassword
            ? "Back to login"
            : isSignUp
              ? "Already have an account?"
              : "Don't have an account?"}
        </button>
      </div>
    </div>
  );
}
