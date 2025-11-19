import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createRecipe } from '../services/api';

const defaultForm = {
  title: '',
  imageUrl: '',
  ingredients: '',
  instructions: '',
};

const AddRecipe = () => {
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    const payload = {
      title: form.title.trim(),
      imageUrl: form.imageUrl.trim(),
      ingredients: form.ingredients
        .split('\n')
        .map((item) => item.trim())
        .filter(Boolean),
      instructions: form.instructions.trim(),
    };

    try {
      await createRecipe(payload);
      setForm(defaultForm);
      navigate('/');
    } catch (err) {
      setError('Unable to save recipe. Please check the form and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page">
      <div className="page-header">
        <h1>Add a new recipe</h1>
        <p>Share your best dishes with the community.</p>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Title
          <input
            type="text"
            value={form.title}
            onChange={handleChange('title')}
            required
          />
        </label>
        <label>
          Image URL
          <input
            type="url"
            value={form.imageUrl}
            onChange={handleChange('imageUrl')}
            placeholder="https://example.com/image.jpg"
          />
        </label>
        <label>
          Ingredients (one per line)
          <textarea
            rows="4"
            value={form.ingredients}
            onChange={handleChange('ingredients')}
            placeholder="1 cup flour&#10;2 eggs&#10;1 tsp salt"
            required
          />
        </label>
        <label>
          Instructions
          <textarea
            rows="6"
            value={form.instructions}
            onChange={handleChange('instructions')}
            placeholder="Step 1: ..."
            required
          />
        </label>
        {error && <p className="error-text">{error}</p>}
        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Saving...' : 'Save Recipe'}
        </button>
      </form>
    </section>
  );
};

export default AddRecipe;


