import BookForm from "../componets/BookForm";

export default function AddBook() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Add New Book</h1>
      <BookForm />
    </div>
  );
}
