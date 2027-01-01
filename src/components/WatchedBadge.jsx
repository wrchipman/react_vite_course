function WatchedBadge({ watched }) {
  return (
    <span className={watched ? "badge-watched" : "badge-unwatched"}>
      {watched ? "Watched" : "Unwatched"}
    </span>
  );
}

export default WatchedBadge;
