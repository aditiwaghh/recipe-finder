const express = require('express');
const Recipe = require('../models/Recipe');

const router = express.Router();

// GET ALL recipes + SEARCH
router.get('/', async (req, res) => {
  try {
    const search = req.query.search || "";

    let query = {};

    if (search) {
      query = {
        $or: [
          { title: { $regex: search, $options: "i" } }, // search title
          { ingredients: { $elemMatch: { $regex: search, $options: "i" } } }, // search ingredient array
        ],
      };
    }

    const recipes = await Recipe.find(query);
    res.json(recipes);

  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ message: 'Failed to fetch recipes' });
  }
});

// GET one recipe
router.get('/:id', async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });

    res.json(recipe);

  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch recipe' });
  }
});

// CREATE recipe
router.post('/', async (req, res) => {
  try {
    const recipe = await Recipe.create(req.body);
    res.status(201).json(recipe);

  } catch (error) {
    res.status(400).json({ message: 'Failed to create recipe' });
  }
});

// DELETE recipe
router.delete('/:id', async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndDelete(req.params.id);

    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });

    res.json({ message: 'Recipe deleted successfully' });

  } catch (error) {
    res.status(500).json({ message: 'Failed to delete recipe' });
  }
});

module.exports = router;
