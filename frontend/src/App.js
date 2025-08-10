import { Routes, Route } from 'react-router-dom';
import './App.css';
import PostList from './components/PostList';
import CreatePost from './components/CreatePost';
import EditPost from './components/EditPost'; 

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PostList />} />
      <Route path="/create" element={<CreatePost />} />
      <Route path="/edit/:id" element={<EditPost />} /> 
    </Routes>
  );
}
