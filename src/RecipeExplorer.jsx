import React, { useState } from 'react';
import useFetch from './useFetch';

const RecipeExplorer = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const apiUrl = searchTerm ? `https://themealdb.com/api/json/v1/1/search.php?s=${searchTerm}` : 'https://themealdb.com/api/json/v1/1/search.php?f=c';
  const { data, error } = useFetch(apiUrl);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  if (error) {
    return <div className="text-center">Error: {error}</div>;
  }

  if (!data) {
    return <div className="text-center">Loading recipes...</div>;
  }

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Recipe Explorer</h2>
      <div className="row mb-4">
        <div className="col-md-6 offset-md-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search for meals..."
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>
      </div>
      <div className="row">
        {data.meals ? data.meals.map((meal) => (
          <div key={meal.idMeal} className="col-md-4 mb-4">
            <div className="card h-100">
              <img src={meal.strMealThumb} className="card-img-top" alt={meal.strMeal} />
              <div className="card-body">
                <h5 className="card-title">{meal.strMeal}</h5>
                <p className="card-text">
                  <strong>Category:</strong> {meal.strCategory}<br />
                  <strong>Cuisine:</strong> {meal.strArea}
                </p>
              </div>
            </div>
          </div>
        )) : (
          <div className="col-12 text-center">
            <p>No meals found for "{searchTerm}". Try a different search term.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeExplorer;
