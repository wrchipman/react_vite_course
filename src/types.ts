export interface Movie {
  id: string | number;
  title: string;
  year?: string;
  poster?: string;
  watched: boolean;
  rating: number;
  genre?: string;
  notes?: string;
}

// Shape of the data AddMovieForm hands back on submit. AddMovieForm itself
// stays .jsx until Lesson 21 (props) and Lesson 22 (internal state) —
// this type just documents what App.tsx expects to receive from it.
export type NewMovieFormData = {
  title: string;
  genre: string;
  watched: boolean;
  notes: string;
};
