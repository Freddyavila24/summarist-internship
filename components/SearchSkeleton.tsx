export default function SearchSkeleton() {
  return (
    <div className="search__skeleton" aria-hidden="true">
      <div className="skeleton search__skeleton--image" />

      <div className="search__skeleton--details">
        <div className="skeleton search__skeleton--title" />
        <div className="skeleton search__skeleton--author" />
      </div>
    </div>
  );
}