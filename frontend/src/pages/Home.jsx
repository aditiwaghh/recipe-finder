import { useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar';
import RecipeCard from '../components/RecipeCard';
import { getRecipes } from '../services/api';

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchRecipes = async (term = '') => {
    setLoading(true);
    setError('');
    try {
      const response = await getRecipes(term);
      setRecipes(response.data || []);
    } catch (err) {
      setError('Unable to load recipes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  const handleSearch = () => {
    fetchRecipes(searchTerm.trim());
  };

  return (
    <section className="page">
      <div className="page-header">
        <h1>Discover your next favorite recipe</h1>
        <p>Search by ingredient or recipe name to get inspired.</p>
      </div>

      <SearchBar
        value={searchTerm}
        onChange={setSearchTerm}
        onSubmit={handleSearch}
        isLoading={loading}
      />

      {error && <p className="error-text">{error}</p>}

      {loading && <p className="info-text">Loading recipes...</p>}

      {!loading && recipes.length === 0 && (
        <p className="info-text">No recipes found. Try another search.</p>
      )}

      <div className="recipes-grid">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe._id} recipe={recipe} />
        ))}
      </div>
    </section>
  );
};

export default Home;


