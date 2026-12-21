"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  AiOutlineStar,
  AiOutlineBulb,
  AiOutlineAudio,
  AiOutlineRead,
  AiOutlineCustomerService,
} from "react-icons/ai";
import LibraryButton from "@/components/LibraryButton";

import type { Book } from "@/types/book";
import AudioDuration from "@/components/AudioDuration";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { openModal } from "@/redux/slices/modalSlice";
import BookDetailsSkeleton from "@/components/BookDetailsSkeleton";
import useSubscription from "@/hooks/useSubscription";

interface BookDetailsProps {
  id: string;
}

export default function BookDetails({ id }: BookDetailsProps) {
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const router = useRouter();
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.auth.user);
  const authLoading = useAppSelector((state) => state.auth.loading);

  // Dynamic subscription status
  const {
    isPremium,
    loading: subscriptionLoading,
    error: subscriptionError,
  } = useSubscription();

  // Fetch individual book details
  useEffect(() => {
    const controller = new AbortController();

    async function fetchBook() {
      setLoading(true);
      setError("");
      setBook(null);

      try {
        const response = await fetch(
          `https://us-central1-summaristt.cloudfunctions.net/getBook?id=${encodeURIComponent(id)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch book");
        }

        const data: Book = await response.json();

        if (!data?.id) {
          throw new Error("Book not found");
        }

        if (!controller.signal.aborted) {
          setBook(data);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError("Unable to load book details.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBook();

    return () => controller.abort();
  }, [id]);

  // Handle Read and Listen buttons
  function handleReadOrListen() {
    if (!book || authLoading) return;

    // Require login
    if (!user) {
      dispatch(openModal());
      return;
    }

    // Verify subscription for premium books
    if (book.subscriptionRequired) {
      if (subscriptionLoading || subscriptionError) {
        return;
      }

      // Redirect only users without a premium subscription
      if (!isPremium) {
        router.push("/choose-plan");
        return;
      }
    }

    // Allow free books and subscribed users
    router.push(`/player/${book.id}`);
  }

  // Skeleton loading state
  if (loading) {
    return <BookDetailsSkeleton />;
  }

  // Error state
  if (error || !book) {
    return (
      <main className="book-details">
        <p role="alert">{error || "Book not found."}</p>
      </main>
    );
  }

  // Wait for subscription verification on premium books
  const accessLoading =
    authLoading ||
    (Boolean(user) && book.subscriptionRequired && subscriptionLoading);

  const accessError =
    Boolean(user) && book.subscriptionRequired && Boolean(subscriptionError);

  return (
    <main className="book-details">
      <div className="book-details__wrapper">
        <div className="book-details__content">
          {/* Book title */}
          <h1 className="book-details__title">
            {book.title}
            {book.subscriptionRequired && " (Premium)"}
          </h1>

          {/* Author */}
          <div className="book-details__author">{book.author}</div>

          {/* Subtitle */}
          <div className="book-details__subtitle">{book.subTitle}</div>

          {/* Book statistics */}
          <div className="book-details__stats">
            <div className="book-details__stat">
              <AiOutlineStar />
              <span>
                {book.averageRating} ({book.totalRating} ratings)
              </span>
            </div>

            <div className="book-details__stat">
              <AudioDuration audioLink={book.audioLink} />
            </div>

            <div className="book-details__stat">
              <AiOutlineAudio />
              <span>{book.type}</span>
            </div>

            <div className="book-details__stat">
              <AiOutlineBulb />
              <span>{book.keyIdeas} Key ideas</span>
            </div>
          </div>

          {/* Read and Listen buttons */}
          <div className="book-details__buttons">
            <button
              type="button"
              className="book-details__btn"
              onClick={handleReadOrListen}
              disabled={accessLoading || accessError}
            >
              <AiOutlineRead />
              Read
            </button>

            <button
              type="button"
              className="book-details__btn"
              onClick={handleReadOrListen}
              disabled={accessLoading || accessError}
            >
              <AiOutlineCustomerService />
              Listen
            </button>
          </div>

          {/* Subscription loading */}
          {accessLoading && <p role="status">Verifying access...</p>}

          {/* Subscription error */}
          {accessError && (
            <p role="alert">
              Unable to verify your subscription. Please refresh and try again.
            </p>
          )}

          {/* Add to My Library */}
          <LibraryButton book={book} />

          {/* About the book */}
          <h2 className="book-details__heading">What's it about?</h2>

          {/* Dynamic category tags */}
          <div className="book-details__tags">
            {book.tags?.map((tag) => (
              <span key={tag} className="book-details__tag">
                {tag}
              </span>
            ))}
          </div>

          <p className="book-details__description">{book.bookDescription}</p>

          {/* About the author */}
          <h2 className="book-details__heading">About the author</h2>

          <p className="book-details__description">{book.authorDescription}</p>
        </div>

        {/* Dynamic book cover */}
        <figure className="book-details__image">
          <img src={book.imageLink} alt={book.title} />
        </figure>
      </div>
    </main>
  );
}
