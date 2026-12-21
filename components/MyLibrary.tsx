"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { BsBookmark, BsTrash } from "react-icons/bs";
import { AiOutlineStar } from "react-icons/ai";

import LoginImage from "@/public/assets/login.png";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";

import { openModal } from "@/redux/slices/modalSlice";
import { removeFromLibrary } from "@/lib/library";

import useLibrary from "@/hooks/useLibrary";
import AudioDuration from "@/components/AudioDuration";
import BookSkeleton from "@/components/BookSkeleton";

export default function MyLibrary() {
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.auth.user);

  const { books, loading, error } = useLibrary();

  const [removingId, setRemovingId] = useState<string | null>(null);

  const [removeError, setRemoveError] = useState("");

  // Remove a saved book
  async function handleRemove(bookId: string) {
    if (!user || removingId) return;

    setRemovingId(bookId);
    setRemoveError("");

    try {
      await removeFromLibrary(user.uid, bookId);
    } catch {
      setRemoveError("Unable to remove this book.");
    } finally {
      setRemovingId(null);
    }
  }

  // Skeleton loading state
  if (loading) {
    return (
      <main className="library">
        <h1 className="library__title">My Library</h1>

        <div className="library__grid">
          {Array.from({ length: 5 }).map((_, index) => (
            <BookSkeleton key={index} />
          ))}
        </div>
      </main>
    );
  }

  // Logged-out state
  if (!user) {
    return (
      <main className="library">
        <div className="library__login">
          <figure className="library__login--image">
            <Image src={LoginImage} alt="Account login illustration" priority />
          </figure>

          <h1 className="library__login--title">
            Log in to your account to see your library.
          </h1>

          <button
            type="button"
            className="btn library__login--btn"
            onClick={() => dispatch(openModal())}
          >
            Login
          </button>
        </div>
      </main>
    );
  }

  // Firebase error state
  if (error) {
    return (
      <main className="library">
        <h1 className="library__title">My Library</h1>

        <p className="library__error" role="alert">
          {error}
        </p>
      </main>
    );
  }

  // Authenticated library
  return (
    <main className="library">
      <h1 className="library__title">My Library</h1>

      <h2 className="library__subtitle">Saved Books</h2>

      <p className="library__count">
        {books.length} {books.length === 1 ? "item" : "items"}
      </p>

      {removeError && (
        <p className="library__error" role="alert">
          {removeError}
        </p>
      )}

      {/* Empty library */}
      {books.length === 0 ? (
        <div className="library__empty">
          <BsBookmark />

          <h2>Save your favorite books</h2>

          <p>Books you save will appear here.</p>

          <Link href="/for-you" className="btn library__browse">
            Discover Books
          </Link>
        </div>
      ) : (
        /* Saved books */
        <div className="library__grid">
          {books.map((book) => (
            <article className="library__card" key={book.id}>
              <Link href={`/book/${book.id}`} className="book__card">
                {book.subscriptionRequired && (
                  <div className="book__premium">Premium</div>
                )}

                <figure className="book__image">
                  <img src={book.imageLink} alt={book.title} />
                </figure>

                <div className="book__title">{book.title}</div>

                <div className="book__author">{book.author}</div>

                <div className="book__subtitle">{book.subTitle}</div>

                <div className="book__stats">
                  <AudioDuration audioLink={book.audioLink} />

                  <div className="book__rating">
                    <AiOutlineStar />
                    <span>{book.averageRating}</span>
                  </div>
                </div>
              </Link>

              <button
                type="button"
                className="library__remove"
                onClick={() => handleRemove(book.id)}
                disabled={Boolean(removingId)}
                aria-label={`Remove ${book.title} from library`}
              >
                <BsTrash />

                {removingId === book.id ? "Removing..." : "Remove"}
              </button>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
