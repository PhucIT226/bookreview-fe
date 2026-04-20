import React, { useEffect, useState } from "react";
import api from "../api/api";
import { Link } from "react-router-dom";

const Home = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    api.get("/books").then((res) => setBooks(res.data));
  }, []);
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl">Book Review</h1>
          <Link
            to="/add"
            className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow"
          >
            + Add Book
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {books.map((b) => (
            <Link key={b.id} to={`/book/${b.id}`}>
              <div className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition">
                <h2 className="text-xl font-semibold">{b.title}</h2>
                <p className="text-gray-500">{b.author}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
