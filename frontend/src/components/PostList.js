import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { useNavigate } from 'react-router-dom';

export default function PostList() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate(); // ✅ for programmatic navigation

  useEffect(() => {
    api.get('/posts').then(res => setPosts(res.data));
  }, []);

  const deletePost = async (id) => {
    try {
      await api.delete(`/posts/${id}`);
      setPosts(posts.filter((post) => post._id !== id)); 
    } catch (error) {
      console.error(error);
    }
  };

  const editPost = (id) => {
    navigate(`/edit/${id}`); // ✅ navigate to edit page
  };

  return (
    <div>
      <h1>All Posts</h1>
      <button onClick={() => navigate('/create')}>Create New Post</button>
      {posts.map(post => (
        <div className="post-card" key={post._id}>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
          <small>By {post.author}</small>
          <div className="post-actions">
            <button onClick={() => editPost(post._id)}>Edit</button> {/* ✅ Edit button */}
            <button onClick={() => deletePost(post._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
