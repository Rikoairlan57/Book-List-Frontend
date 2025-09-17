import BookList from "../componets/BookList";

export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Books</h1>
      <BookList />
    </div>
  );
}
