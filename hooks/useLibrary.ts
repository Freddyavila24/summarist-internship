"use client";

import { useState, useEffect } from "react";

import { collection, onSnapshot, query, orderBy } from "firebase/firestore";

import { db } from "@/firebase/Configs";
import { useAppSelector } from "@/redux/hooks";
import type { Book } from "@/types/book";

export type LibraryBook = Pick<
  Book,
  | "id"
  | "title"
  | "author"
  | "subTitle"
  | "imageLink"
  | "audioLink"
  | "averageRating"
  | "subscriptionRequired"
>;

export default function useLibrary() {
  const user = useAppSelector((state) => state.auth.user);

  const authLoading = useAppSelector((state) => state.auth.loading);

  const [books, setBooks] = useState<LibraryBook[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loadedUid, setLoadedUid] = useState<string | null>(null);

  const uid = user?.uid;

  // Retrieve saved books from Firebase
  useEffect(() => {
    setBooks([]);
    setError("");
    setLoadedUid(null);

    if (authLoading) {
      setLoading(true);
      return;
    }

    if (!uid) {
      setLoading(false);
      return;
    }

    setLoading(true);

    const libraryRef = collection(db, "users", uid, "library");

    const libraryQuery = query(libraryRef, orderBy("savedAt", "desc"));

    // Listen for real-time library updates
    const unsubscribe = onSnapshot(
      libraryQuery,
      (snapshot) => {
        const savedBooks = snapshot.docs.map(
          (document) => document.data() as LibraryBook,
        );

        setBooks(savedBooks);
        setLoadedUid(uid);
        setLoading(false);
      },
      () => {
        setBooks([]);
        setLoadedUid(uid);
        setError("Unable to load your library.");
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, [uid, authLoading]);

  return {
    books: uid && loadedUid === uid ? books : [],
    loading: authLoading || loading || Boolean(uid && loadedUid !== uid),
    error: uid && loadedUid === uid ? error : "",
  };
}
