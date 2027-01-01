import type { Ref } from "react";

interface MovieHeaderProps {
  title: string;
  count: number;
  ref?: Ref<HTMLHeadingElement>;
}

function MovieHeader({ title, count, ref }: MovieHeaderProps) {
  return (
    <h1 ref={ref}>
      {title} ({count} movies)
    </h1>
  );
}

export default MovieHeader;
