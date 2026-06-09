import { useEffect, useState } from 'react';
import axios from 'axios';
export default function ArticleFilterByCategory() {
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  // Fetch all articles when component mounts
  useEffect(() => {
    fetchArticles();
    fetchCategories();
  }, []);

  const fetchArticles = async () => {
    // Fetch articles from the API
    try {
      const res = await axios.get('http://localhost:5000/articles');
      setArticles(res.data);
    } catch (err) {
      setError('failed to load articles');
      console.error(err);
    }
  };

  const fetchCategories = async () => {
    // Fetch categories from the API
   try {
      const res = await axios.get('http://localhost:5000/categories');
      setCategories(res.data);
    } catch (err) {
      console.error('Failed to load categories.', err);
    }
  };

  const applyFilters = async () => {
    setLoading(true);
    setError('');
    try {
      if (selectedCategory) {
        const res = await axios.get(`http://localhost:5000/categories/${selectedCategory}/articles`);
        setArticles(res.data);
      } else {
        fetchArticles();
      }
    } catch (err) {
      setError('Failed to filter articles.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  const resetFilters = () => {
    setSelectedCategory('');
    fetchArticles();
  };

  return (
    <div>
      <h2>Articles</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <label htmlFor="categoryFilter">Filter by Category:</label>
        <select id="categoryFilter">
          <option value="">All Categories</option>
          {/* Options for categories */}
          {categories.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

         <button onClick={applyFilters} disabled={loading}>
          {loading ? 'Filtering...' : 'Apply Filters'}
        </button>
        <button onClick={resetFilters}>Reset Filters</button>
      </div>

      <ul>
        {articles.map(article => (
          <li key={article.id}>
            <strong>{article.title}</strong> <br />
            <small>By Journalist #{article.journalistId} | Category #{article.categoryId}</small><br />
            <button disabled>Delete</button>
            <button disabled>Update</button>
            <button disabled>View</button>
          </li>
        ))}
      </ul>
            {!loading && articles.length === 0 && <p style={{ color: 'gray' }}>No articles found.</p>}

    </div>
  );
}