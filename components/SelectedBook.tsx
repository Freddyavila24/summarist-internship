"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FaPlay } from "react-icons/fa";
import type { Book } from "@/types/book";
import useAudioDuration from "@/hooks/useAudioDuration";
import SelectedSkeleton from "@/components/SelectedSkeleton";

export default function SelectedBook() {
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const duration = useAudioDuration(book?.audioLink ?? "");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchSelectedBook() {
      try {
        const response = await fetch(
          "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=selected",
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch selected book");
        }

        const data: Book[] = await response.json();

        if (!controller.signal.aborted) {
          setBook(data[0] ?? null);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError("Unable to load selected book.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchSelectedBook();

    return () => controller.abort();
  }, []);

  const [minutes, seconds] = duration.split(":");

  return (
    <section className="selected">
      <h2 className="for-you__title">Selected just for you</h2>

      {loading && (
        <div role="status" aria-label="Loading selected book">
          <SelectedSkeleton />
        </div>
      )}

      {error && <p role="alert">{error}</p>}

      {!loading && !error && !book && <p>No selected book available.</p>}

      {!loading && !error && book && (
        <Link href={`/book/${book.id}`} className="selected__book">
          <div className="selected__book--subtitle">{book.subTitle}</div>

          <div className="selected__book--line" />

          <div className="selected__book--content">
            <figure className="selected__book--image">
              <img src={book.imageLink} alt={book.title} />
            </figure>

            <div className="selected__book--details">
              <div className="selected__book--title">{book.title}</div>

              <div className="selected__book--author">{book.author}</div>

              <div className="selected__book--duration">
                <div className="selected__book--play">
                  <FaPlay />
                </div>

                <span>
                  {seconds
                    ? `${Number(minutes)} mins ${Number(seconds)} secs`
                    : "—"}
                </span>
              </div>
            </div>
          </div>
        </Link>
      )}
    </section>
  );
}
