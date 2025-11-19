import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getRecipe } from '../services/api';

const RecipeDetails = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRecipe = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await getRecipe(id);
        setRecipe(response.data);
      } catch (err) {
        setError('Unable to load the recipe.');
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  if (loading) {
    return (
      <section className="page">
        <p className="info-text">Loading recipe...</p>
      </section>
    );
  }

  if (error || !recipe) {
    return (
      <section className="page">
        <p className="error-text">{error || 'Recipe not found.'}</p>
        <Link to="/" className="btn secondary">
          Back to Home
        </Link>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="recipe-detail">
        <img
          src={recipe.imageUrl || 'https://placehold.co/800x500?text=Recipe'}
          alt={recipe.title}
          className="recipe-detail__image"
        />
        <div className="recipe-detail__content">
          <h1>{recipe.title}</h1>
          <h2>Ingredients</h2>
          <ul>
            {recipe.ingredients?.length ? (
              recipe.ingredients.map((item, index) => (
                <li key={`${item}-${index}`}>{item}</li>
              ))
            ) : (
              <li>No ingredients provided.</li>
            )}
          </ul>
          <h2>Instructions</h2>
          <p>{recipe.instructions || 'No instructions provided.'}</p>
        </div>
      </div>
      <Link to="/" className="btn secondary">
        Back to Home
      </Link>
    </section>
  );
};

export default RecipeDetails;


