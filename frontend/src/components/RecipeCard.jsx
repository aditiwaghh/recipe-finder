import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { deleteRecipe } from '../services/api';


const RecipeCard = ({ recipe }) => {
  const navigate = useNavigate();
  const description =
    recipe.instructions?.length > 120
      ? `${recipe.instructions.slice(0, 117)}...`
      : recipe.instructions;

      const handleDelete = async (id) => {
        const confirmDelete = confirm("Are you sure you want to delete this recipe?");
        if (!confirmDelete) return;
      
        try {
          await deleteRecipe(id);
          alert("Recipe deleted!");
          window.location.reload();  // refresh list
        } catch (error) {
          alert("Failed to delete recipe");
        }
      };
      

  return (
    <article className="recipe-card">
      <div className="recipe-card__image">
        <img
          src={recipe.imageUrl || 'https://placehold.co/600x400?text=Recipe'}
          alt={recipe.title}
        />
      </div>
      <div className="recipe-card__body">
        <h3>{recipe.title}</h3>
        <p>{description || 'Delicious recipe with simple steps.'}</p>
        <button
          type="button"
          className="btn"
          onClick={() => navigate(`/recipe/${recipe._id}`)}
        >
          View Details
        </button>
        <button
  className="btn-delete"
  onClick={() => handleDelete(recipe._id)}
>
  Delete
</button>

      </div>
    </article>
  );
};

RecipeCard.propTypes = {
  recipe: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    instructions: PropTypes.string,
    imageUrl: PropTypes.string,
  }).isRequired,
};

export default RecipeCard;


