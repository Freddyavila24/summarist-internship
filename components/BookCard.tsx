import Link from "next/link";
import type { Book } from "@/types/book";
import AudioDuration from "@/components/AudioDuration";
import { AiOutlineStar } from "react-icons/ai";

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <Link
      href={`/book/${book.id}`}
      className="book__card"
    >
      {book.subscriptionRequired && (
        <div className="book__premium">Premium</div>
      )}

      <figure className="book__image">
        <img src={book.imageLink} alt={book.title} />
      </figure>

      <div className="book__title">
        {book.title}
      </div>

      <div className="book__author">
        {book.author}
      </div>

      <div className="book__subtitle">
        {book.subTitle}
      </div>

      <div className="book__stats">
        <AudioDuration audioLink={book.audioLink} />

        <div className="book__rating">
          <AiOutlineStar />
          <span>{book.averageRating}</span>
        </div>
      </div>
    </Link>
  );
}