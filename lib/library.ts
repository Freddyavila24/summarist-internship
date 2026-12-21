import { doc, setDoc, deleteDoc, serverTimestamp } from "firebase/firestore";

import { db } from "@/firebase/Configs";
import type { Book } from "@/types/book";

// Add book to My Library
export async function addToLibrary(userId: string, book: Book) {
  const bookRef = doc(db, "users", userId, "library", book.id);

  await setDoc(bookRef, {
    id: book.id,
    title: book.title,
    author: book.author,
    subTitle: book.subTitle,
    imageLink: book.imageLink,
    audioLink: book.audioLink,
    averageRating: book.averageRating,
    subscriptionRequired: book.subscriptionRequired,
    savedAt: serverTimestamp(),
  });
}

// Remove book from My Library
export async function removeFromLibrary(userId: string, bookId: string) {
  const bookRef = doc(db, "users", userId, "library", bookId);

  await deleteDoc(bookRef);
}
