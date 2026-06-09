import { useState } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
export default function ArticleForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    content: '',
    journalistId: '',
    categoryId: '',
  });

  const [error, setError] = useState('');
  const [loading,  setLoading] = useState(false);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validate form data
    if(!form.title.trim() || !form.journalistId || !form.categoryId){
      setError('All fields are required');
      return;
    }
    setError('');
    setLoading(true);

    try {
      await axios.post('http://localhost:5000/articles', {
        title: form.title,
        content: form.content,
        journalistId: Number(form.journalistId),
        categoryId: Number(form.categoryId),
      });
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add article');
    }finally{
      setLoading(false);
    }
  };

  return (

    <div>
      {/* Navigation Links */}
      <nav style={{ marginBottom: '20px' }}>
        <Link to="/" style={{ marginRight: '10px' }}>📄 View Articles</Link>
        <Link to="/add"> ➕ Add Article</Link>
      </nav>

      <h2>Articles</h2>
      <form onSubmit={handleSubmit}>
        <h3>Add New Article</h3>
        {error && <p style={{color: 'red'}}>{error}</p>}
        <input name="title" value={form.title} onChange={handleChange} placeholder="Title" required /><br />
        <textarea name="content" value={form.content} onChange={handleChange} placeholder="Content" required /><br />
        <input name="journalistId" value={form.journalistId} onChange={handleChange} placeholder="Journalist ID" required /><br />
        <input name="categoryId" value={form.categoryId} onChange={handleChange} placeholder="Category ID" required /><br />
        <button type="submit" disabled={loading}>{loading ? 'Adding...' : 'Add'}</button>
      </form>

    </div>
  );
}
