const books = [
  { id: "b1", title: "Dracula", copies: 2 },
  { id: "b2", title: "Emma", copies: 1 },
  { id: "b3", title: "Walden", copies: 0 },
  { id: "b4", title: "Utopia", copies: 5 },
];

export default function LibraryShelf() {
  const available = books.filter((book) => book.copies > 0);

  if (available.length === 0) {
    return <p>Shelf is empty</p>;
  }

  return (
    <ul>
      {available.map((book) => (
        <li key={book.id}>
          {book.title}: {book.copies}
          {book.copies === 1 && <strong> Last one</strong>}
        </li>
      ))}
    </ul>
  );
}
