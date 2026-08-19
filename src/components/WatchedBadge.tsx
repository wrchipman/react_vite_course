interface WatchedBadgeProps {
  watched: boolean;
}

function WatchedBadge({ watched }: WatchedBadgeProps) {
  return (
    <span className={watched ? "badge-watched" : "badge-unwatched"}>
      {watched ? "Watched" : "Unwatched"}
    </span>
  );
}

export default WatchedBadge;
