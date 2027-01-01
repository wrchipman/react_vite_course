type Format = "paper" | "ebook" | "audio";

interface Book {
  title: string;
  pages: number;
  format: Format;
  borrower?: string;
}

const books: Book[] = [
  { title: "Dracula", pages: 418, format: "paper" },
  { title: "Emma", pages: 474, format: "ebook", borrower: "Lena" },
  { title: "Walden", pages: 312, format: "audio" },
];

function availableTitles(list: Book[]): string[] {
  return list.filter((book) => !book.borrower).map((book) => book.title);
}

function describe(book: Book): string {
  if (book.borrower) {
    return `${book.title} (with ${book.borrower})`;
  }
  return book.title;
}

console.log(availableTitles(books));
console.log(books.map(describe));
