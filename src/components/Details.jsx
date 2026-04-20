import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

const Details = () => {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({
    username: "",
    rating: 5,
    comment: "",
  });

  useEffect(() => {
    api.get(`/books/${id}`).then((res) => setBook(res.data));
    api.get(`/books/${id}/reviews`).then((res) => setReviews(res.data));
  }, [id]);

  const submit = async () => {
    await api.post("reviews", {
      ...form,
      book_id: Number(id),
    });
    const res = await api.get(`/books/${id}/reviews`);
    setReviews(res.data);
  };

  const stars = (num) => "⭐".repeat(num);

  if (!book) return <div className="p-6">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto">
        {/* Books */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h1 className="text-2xl font-bold">{book.title}</h1>
          <p className="text-gray-500">{book.description}</p>
        </div>
        {/* Reviews */}
        <div className="mt-6">
          <h2 className="font-bold text-lg mb-2">Reviews</h2>
          {reviews.map((r) => (
            <div key={r.id} className="bg-white p-3 rounded-lg shadow mb-2">
              <p className="font-semibold">
                {r.user_name} {stars(r.rating)}
              </p>
              <p className="text-gray-600">{r.comment}</p>
            </div>
          ))}
        </div>
        {/* Add Review */}
        <div className="bg-white p-4 mt-6 rounded-2xl shadow">
          <h3 className="font-bold mb-2">Add Review</h3>

          <input
            placeholder="Your name"
            className="border p-2 w-full mb-2 rounded"
            onChange={(e) => setForm({ ...form, user_name: e.target.value })}
          />

          <div className="flex gap-1 mb-3">
            {[1, 2, 3, 4, 5].map((stars) => (
              <span
                key={stars}
                onClick={() => setForm({ ...form, rating: stars })}
                className={`text-2xl cursor-pointer ${
                  stars <= form.rating ? "text-yellow-400" : "text-gray-300"
                }`}
              >
                ★
              </span>
            ))}
          </div>

          <textarea
            placeholder="Comment"
            className="border p-2 w-full mb-2 rounded"
            onChange={(e) => setForm({ ...form, comment: e.target.value })}
          />

          <button
            onClick={submit}
            className="bg-green-500 text-white px-4 py-2 rounded-lg"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default Details;
