import React, { useState } from "react";
import { Amplify } from "aws-amplify";
import { generateClient } from "aws-amplify/data";
import outputs from "../amplify_outputs.json";
import type { Schema } from "../amplify/data/resource"; 

Amplify.configure(outputs);

const client = generateClient<Schema>();

export default function App() {
  const [ingredients, setIngredients] = useState("");
  const [recipe, setRecipe] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const response = await client.queries.askBedrock({
        ingredients: ingredients.split(","),
      });
      setRecipe(response.data.body);
    } catch (error) {
      setRecipe("Error generating recipe. Try again!");
    }
    setLoading(false);
  };

  return (
    <div className="app-container">
      <h1 className="main-header">
        🍳 AI <span className="highlight">Recipe Generator</span>
      </h1>

      <div className="form-container">
        <input
          className="wide-input"
          type="text"
          placeholder="Enter ingredients (comma separated)"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
        />
        <button className="search-button" onClick={handleGenerate}>
          {loading ? "Generating..." : "Generate Recipe"}
        </button>
      </div>

      {recipe && <div className="result">{recipe}</div>}
    </div>
  );
}
