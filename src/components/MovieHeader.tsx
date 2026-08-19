interface MovieHeaderProps {
  title: string;
  count: number;
}

function MovieHeader({ title, count }: MovieHeaderProps) {
  return (
    <h1>
      {title} ({count} movies)
    </h1>
  );
}

export default MovieHeader;
