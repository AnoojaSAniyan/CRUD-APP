import React, { useState, useEffect } from 'react';
import { api } from '../api';
import { useNavigate, useParams } from 'react-router-dom';

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', body: '', author: '' });

  
  useEffect(() => {
    api.get(`/posts/${id}`).then(res => {
      setForm({
        title: res.data.title,
        body: res.data.body,
        author: res.data.author
      });
    });
  }, [id]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    await api.put(`/posts/${id}`, form);
    navigate('/');
  };

  return (
    <div>
      <h1>Edit Post</h1>
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
        />
        <textarea
          name="body"
          placeholder="Body"
          value={form.body}
          onChange={handleChange}
        ></textarea>
        <input
          name="author"
          placeholder="Author"
          value={form.author}
          onChange={handleChange}
        />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}
