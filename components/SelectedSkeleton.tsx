export default function SelectedSkeleton() {
  return (
    <div className="selected__book" aria-hidden="true">
      <div className="selected__book--subtitle">
        <div className="skeleton selected__skeleton--subtitle" />
        <div className="skeleton selected__skeleton--subtitle" />
        <div className="skeleton selected__skeleton--short" />
      </div>

      <div className="selected__book--line" />

      <div className="selected__book--content">
        <div className="skeleton selected__book--image" />

        <div className="selected__book--details">
          <div className="skeleton selected__skeleton--title" />
          <div className="skeleton selected__skeleton--author" />

          <div className="selected__book--duration">
            <div className="skeleton selected__skeleton--play" />
            <div className="skeleton selected__skeleton--time" />
          </div>
        </div>
      </div>
    </div>
  );
}