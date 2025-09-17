import { useEffect, useState } from "react";
import api from "../api";
import type { Book } from "../types";

export default function BookList() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBooks = async () => {
    try {
      const res = await api.get<Book[]>("/books");
      console.log("📚 Books fetched:", res.data);
      setBooks(res.data);
    } catch (err) {
      console.error("❌ Error fetching books:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  if (loading) return <p className="mt-4">Loading books...</p>;

  return (
    <div className="grid gap-6 mt-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
      {books.map((book) => (
        <div key={book.id} className="flex flex-col items-center text-center">
          {/* Cover buku */}
          {book.photo ? (
            <img
              src={`http://localhost:8080/${book.photo}`}
              alt={book.title}
              className="w-40 h-60 object-cover rounded-lg shadow-lg"
            />
          ) : (
            <div className="w-40 h-60 flex items-center justify-center bg-gray-200 rounded-lg shadow-lg">
              <span className="text-xs text-gray-500">No Cover</span>
            </div>
          )}

          {/* Title */}
          <h5 className="mt-2 text-sm font-semibold text-black text-center">
            {book.title}
          </h5>
        </div>
      ))}
    </div>
  );
}
