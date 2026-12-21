"use client";

import { useState } from "react";
import { BsBookmark, BsBookmarkCheckFill } from "react-icons/bs";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";

import { openModal } from "@/redux/slices/modalSlice";

import { addToLibrary, removeFromLibrary } from "@/lib/library";

import useLibrary from "@/hooks/useLibrary";
import type { Book } from "@/types/book";

interface LibraryButtonProps {
  book: Book;
}

export default function LibraryButton({ book }: LibraryButtonProps) {
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.auth.user);

  const { books, loading, error: libraryError } = useLibrary();

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Check if the book is already saved
  const isSaved = books.some((savedBook) => savedBook.id === book.id);

  // Add or remove a book
  async function handleLibrary() {
    if (saving || loading || libraryError) return;

    if (!user) {
      dispatch(openModal());
      return;
    }

    setSaving(true);
    setError("");

    try {
      if (isSaved) {
        await removeFromLibrary(user.uid, book.id);
      } else {
        await addToLibrary(user.uid, book);
      }
    } catch {
      setError("Unable to update your library.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="library__action">
      <button
        type="button"
        className="library__toggle"
        onClick={handleLibrary}
        aria-pressed={isSaved}
        disabled={saving || loading || Boolean(libraryError)}
      >
        {isSaved ? <BsBookmarkCheckFill /> : <BsBookmark />}

        {saving
          ? "Please wait..."
          : isSaved
            ? "Remove from My Library"
            : "Add title to My Library"}
      </button>

      {(error || libraryError) && (
        <p className="library__error" role="alert">
          {error || libraryError}
        </p>
      )}
    </div>
  );
}
