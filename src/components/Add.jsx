import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

const Add = () => {
  const [form, setForm] = useState({});
  const nav = useNavigate();

  const submit = async () => {
    await api.post("books", form);
    nav("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-2xl shadow w-96">
        <h2 className="text-xl font-bold mb-4">Add Book</h2>

        <input
          placeholder="Title"
          className="border p-2 w-full mb-3 rounded"
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          placeholder="Author"
          className="border p-2 w-full mb-3 rounded"
          onChange={(e) => setForm({ ...form, author: e.target.value })}
        />

        <textarea
          placeholder="Description"
          className="border p-2 w-full mb-3 rounded"
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <button
          onClick={submit}
          className="bg-blue-500 text-white w-full py-2 rounded-lg"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default Add;
