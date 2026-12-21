"use client";

import { useState, useEffect } from "react";
import type { Book } from "@/types/book";
import BookCard from "@/components/BookCard";
import BookSkeleton from "@/components/BookSkeleton";

export default function RecommendedBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchRecommendedBooks() {
      try {
        const response = await fetch(
          "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=recommended",
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch recommended books");
        }

        const data: Book[] = await response.json();

        if (!controller.signal.aborted) {
          setBooks(data);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError("Unable to load recommended books.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchRecommendedBooks();

    return () => controller.abort();
  }, []);

  return (
    <section className="recommended">
      <h2 className="for-you__title">Recommended For You</h2>

      <p className="for-you__subtitle">We think you'll like these</p>

      {error && <p role="alert">{error}</p>}

      {!loading && !error && books.length === 0 && (
        <p>No recommended books available.</p>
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
