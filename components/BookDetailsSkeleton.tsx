export default function BookDetailsSkeleton() {
  return (
    <main
      className="book-details"
      role="status"
      aria-label="Loading book details"
    >
      <div className="book-details__wrapper" aria-hidden="true">
        <div className="book-details__content">
          <div className="skeleton details__skeleton--title" />

          <div className="skeleton details__skeleton--title-short" />

          <div className="skeleton details__skeleton--author" />

          <div className="skeleton details__skeleton--subtitle" />

          <div className="book-details__stats">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="skeleton details__skeleton--stat" />
            ))}
          </div>

          <div className="book-details__buttons">
            <div className="skeleton details__skeleton--btn" />
            <div className="skeleton details__skeleton--btn" />
          </div>

          <div className="skeleton details__skeleton--library" />

          <div className="skeleton details__skeleton--heading" />

          <div className="book-details__tags">
            <div className="skeleton details__skeleton--tag" />
            <div className="skeleton details__skeleton--tag" />
          </div>

          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="skeleton details__skeleton--description"
            />
          ))}

          <div className="skeleton details__skeleton--heading" />

          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="skeleton details__skeleton--description"
            />
          ))}
        </div>

        <figure className="book-details__image">
          <div className="skeleton details__skeleton--image" />
        </figure>
      </div>
    </main>
  );
}
