import { useEffect, useState } from 'react';
import axios from 'axios';
export default function ArticleFilterByJournalist() {
  const [articles, setArticles] = useState([]);
  const [journalists, setJournalists] = useState([]);
  const [selectedJournalist, setSelectedJournalist] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  // Fetch all articles when component mounts
  useEffect(() => {
    fetchArticles();
    fetchJournalists();

  }, []);

  const fetchArticles = async () => {
    // Fetch articles from the API
    try {
      const res = await axios.get('http://localhost:5000/articles');
      setArticles(res.data);
    } catch (err) {
      setError('Failed to load articles.');
      console.error(err);
    }
  };

  const fetchJournalists = async () => {
    // Fetch journalists from the API
    try {
      const res = await axios.get('http://localhost:5000/journalists');
      setJournalists(res.data);
    } catch (err) {
      console.error('Failed to load journalists.', err);
    }
  };

  const applyFilters = async () => {
    setLoading(true);
    setError('');
    try {
      if (selectedJournalist) {
        const res = await axios.get(`http://localhost:5000/journalists/${selectedJournalist}/articles`);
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
    setSelectedJournalist('');
    fetchArticles();
  };
  return (
    <div>
      <h2>Articles</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <label htmlFor="journalistFilter">Filter by Journalist:</label>
        <select id="journalistFilter">
          <option value="">All Journalists</option>
          {/* Options for journalists */}
          {journalists.map(j => (
            <option key={j.id} value={j.id}>{j.name}</option>
          ))}
        </select>

        <button onClick={applyFilters} disabled={loading}>
          {loading ? 'Filtering...' : 'Apply Filters'}
        </button>
        <button onClick={resetFilters}>Reset Filters</button>
      </div>
      {loading && <p>Loading...</p>}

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