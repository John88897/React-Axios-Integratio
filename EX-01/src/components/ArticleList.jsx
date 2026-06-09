import { useEffect, useState } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
export default function ArticleList() {
  const [articles, setArticles] = useState([]);
  // Fetch all articles when component mounts
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();
  const showToast =(msg, type = 'success')=>{
    setToast({msg, type});
    setTimeout(() => setToast(null, 3000))
  };
  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    // Fetch articles from the API
    try {
      const res = await axios.get('http://localhost:5000/articles');
      setArticles(res.data);
    } catch (error) {
      setError('Failed to load articles');
      console.error(error);
    }finally{
      setLoading(false);
    }
  };

  const deleteArticle = async (id) => {
    // Delete an article by ID
    if(!confirm('Delete this article?')) return;
    try {
      await axios.delete(`http://localhost:5000/articles/${id}`);
      setArticles(prev => prev.filter(a => a.id !== id));
      showToast('Article deleted');
    } catch{
      showToast('Fail to delete article', 'error');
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
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <ul>
        {articles.map(article => (
          <li key={article.id}>
            <strong>{article.title}</strong> <br />
            <small>By Journalist #{article.journalistId} | Category #{article.categoryId}</small><br />
            <button onClick={() => deleteArticle(article.id)}>Delete</button>
            <button onClick={() => {
              // Navigate to update article form with article ID /articles/update/${article.id}
            navigate(`/articles/update/${article.id}`)
            }}>Update</button>
            <button onClick={() => {
              // Navigate to view article details with article ID /articles/${article.id}
            navigate(`/article/${article.id}`)
            }}>View</button>
          </li>
        ))}
      </ul>
      {toast && (
        <div style={{
          position: 'fixed', bottom: '20px', right: '20px',
          background: toast.type === 'error' ? '#e74c3c' : '#2ecc71',
          color: 'white', padding: '12px 20px', borderRadius: '6px'
        }}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}