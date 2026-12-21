"use client";

import { useState, useEffect } from "react";
import { AiOutlineSearch, AiOutlineMenu, AiOutlineClose } from "react-icons/ai";

import useDebounce from "@/hooks/useDebounce";
import type { Book } from "@/types/book";
import Link from "next/link";
import SearchSkeleton from "@/components/SearchSkeleton";
import AudioDuration from "@/components/AudioDuration";


interface SearchBarProps {
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
}

export default function SearchBar({
  onToggleSidebar,
  isSidebarOpen,
}: SearchBarProps) {
  // Search states
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);

  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch books from the API
  useEffect(() => {
    const controller = new AbortController();

    async function fetchBooks() {
      if (!debouncedSearch.trim()) {
        setBooks([]);
        setLoading(false);
        setError("");
        return;
      }

      setLoading(true);
      setError("");
      setBooks([]);

      try {
        const response = await fetch(
          `https://us-central1-summaristt.cloudfunctions.net/getBooksByAuthorOrTitle?search=${encodeURIComponent(debouncedSearch.trim())}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch books");
        }

        const data: Book[] = await response.json();

        if (!controller.signal.aborted) {
          setBooks(data);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError("Unable to fetch books. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBooks();

    return () => controller.abort();
  }, [debouncedSearch]);

  // SearchBar interface
  return (
    <div className="search__wrapper">
      <div className="search__content">
        {/* Mobile hamburger menu */}
        <button
          type="button"
          className="sidebar__toggle"
          onClick={onToggleSidebar}
          aria-label={isSidebarOpen ? "Close menu" : "Open menu"}
          aria-expanded={isSidebarOpen}
          aria-controls="dashboard-sidebar"
        >
          {isSidebarOpen ? <AiOutlineClose /> : <AiOutlineMenu />}
        </button>

        {/* Search input */}
        <div className="search__input--wrapper">
          <input
            className="search__input"
            type="text"
            placeholder="Search for books"
            aria-label="Search for books"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <div className="search__icon">
            <AiOutlineSearch />
          </div>

          {/* Search results dropdown */}
          {search.trim() && search === debouncedSearch && (
            <div className="search__results">
              {/* Skeleton loading */}
              {loading && (
                <div role="status" aria-label="Searching for books">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <SearchSkeleton key={index} />
                  ))}
                </div>
              )}

              {/* Error message */}
              {error && (
                <p className="search__message" role="alert">
                  {error}
                </p>
              )}

              {/* No results */}
              {!loading && !error && books.length === 0 && (
                <p className="search__message">No books found.</p>
              )}

              {/* Dynamic book results */}
              {!loading &&
                !error &&
                books.map((book) => (
                  <Link
                    key={book.id}
                    href={`/book/${book.id}`}
                    className="search__book"
                    onClick={() => setSearch("")}
                  >
                    <figure className="search__book--image">
                      <img src={book.imageLink} alt={book.title} />
                    </figure>

                    <div className="search__book--details">
                      <div className="search__book--title">{book.title}</div>

                      <div className="search__book--author">{book.author}</div>

                      <AudioDuration audioLink={book.audioLink} />
                    </div>
                  </Link>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
