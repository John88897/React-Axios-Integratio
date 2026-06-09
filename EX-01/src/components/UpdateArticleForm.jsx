import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
export default function UpdateArticleForm() {
  const {id} = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    content: '',
    journalistId: '',
    categoryId: '',
  });

const [loading, setLoading] = useState(true);
const [error, setError] = useState('');
  // Fetch to prefill a form and update an existing article
  useEffect(() => {
    axios.get(`http://localhost:5000/articles/${id}`)
    .then(res => setForm({
      title: res.data.title,
      content: res.data.content,
      journalistId: res.data.journalistId,
    }))
    .catch(err => setError(err.message))
    .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Update article with axios
    try{
      await axios.put(`http://localhost:5000/articles/${id}`,{
        tilte: form.title,
        content: form.content,
        journalistId: Number(form.journalistId),
        categoryId: Number(form.categoryId),
      });
      navigate(`/articles/${id}`);
    }catch(err){
      setError(err.reponse?.data?.message || 'failed to update article');
    }
  };
if (loading) return <div>Loading article...</div>;
  return (
    <form onSubmit={handleSubmit}>
      <h3>Update Article</h3>
      {error && <p style={{color: 'red'}}>{error}</p>}
      <input name="title" value={form.title} onChange={handleChange} placeholder="Title" required /><br />
      <textarea name="content" value={form.content} onChange={handleChange} placeholder="Content" required /><br />
      <input name="journalistId" value={form.journalistId} onChange={handleChange} placeholder="Journalist ID" required /><br />
      <input name="categoryId" value={form.categoryId} onChange={handleChange} placeholder="Category ID" required /><br />
      <button type="submit">Update</button>
    </form>
  );
}
