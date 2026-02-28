import React from "react";
import "./MovieCard.css";

const MovieCard = ({ title, imageUrl }) => {
  return (
    <div className="movie-card">
      <div className="image-wrapper">
        <img src={imageUrl} alt={title} />
      </div>
      <div className="movie-info">
        <span className="movie-title">{title}</span>
      </div>
    </div>
  );
};

export default MovieCard;
