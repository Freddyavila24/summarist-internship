export default function PlayerSkeleton() {
  return (
    <main className="player" role="status" aria-label="Loading book summary">
      <div className="player__summary" aria-hidden="true">
        <div className="skeleton player__skeleton--title" />

        {Array.from({ length: 18 }).map((_, index) => (
          <div key={index} className="skeleton player__skeleton--text" />
        ))}
      </div>

      <div className="audio-player" aria-hidden="true">
        <div className="audio-player__book">
          <div className="skeleton player__skeleton--image" />

          <div className="audio-player__details">
            <div className="skeleton player__skeleton--name" />
            <div className="skeleton player__skeleton--author" />
          </div>
        </div>

        <div className="audio-player__controls">
          <div className="skeleton player__skeleton--skip" />
          <div className="skeleton player__skeleton--play" />
          <div className="skeleton player__skeleton--skip" />
        </div>

        <div className="audio-player__progress">
          <div className="skeleton player__skeleton--progress" />
        </div>
      </div>
    </main>
  );
}
