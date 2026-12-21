"use client";

import { useState, useEffect } from "react";
import type { Book } from "@/types/book";
import BookCard from "@/components/BookCard";
import BookSkeleton from "@/components/BookSkeleton";

export default function SuggestedBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchSuggestedBooks() {
      try {
        const response = await fetch(
          "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=suggested",
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch suggested books");
        }

        const data: Book[] = await response.json();

        if (!controller.signal.aborted) {
          setBooks(data);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError("Unable to load suggested books.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchSuggestedBooks();

    return () => controller.abort();
  }, []);

  return (
    <section className="suggested">
      <h2 className="for-you__title">Suggested Books</h2>

      <p className="for-you__subtitle">Browse those books</p>

      {error && <p role="alert">{error}</p>}

      {!loading && !error && books.length === 0 && (
        <p>No suggested books available.</p>
      )}

      <div className="books__wrapper">
        {loading
          ? Array.from({ length: 5 }).map((_, index) => (
              <BookSkeleton key={index} />
            ))
          : books.map((book) => <BookCard key={book.id} book={book} />)}
      </div>
    </section>
  );
}
