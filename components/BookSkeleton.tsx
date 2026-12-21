export default function BookSkeleton() {
  return (
    <div className="book__card" aria-hidden="true">
      <div className="skeleton book__image" />

      <div className="skeleton book__skeleton--title" />

      <div className="skeleton book__skeleton--author" />

      <div className="skeleton book__skeleton--subtitle" />

      <div className="skeleton book__skeleton--subtitle" />

      <div className="book__stats">
        <div className="skeleton book__skeleton--duration" />
        <div className="skeleton book__skeleton--rating" />
      </div>
    </div>
  );
}