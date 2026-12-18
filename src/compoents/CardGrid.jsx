
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Card.css";

const Card = ({ item }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/details/${item._id}`);
  };

  const imageUrl = item.coverImage?.startsWith("http")
    ? item.coverImage
    : `${import.meta.env.VITE_URL}/${item.coverImage}`;

  return (
    <div className="card" onClick={handleClick}>
      <img
        src={imageUrl}
        alt={item.title}
        className="card-img"
        onError={(e) => {
          console.error("Image loading failed:", imageUrl);
          e.currentTarget.src = "/no-image.png";
        }}
      />

      <h3 className="card-title">{item.title}</h3>

      <p className="card-author">By {item.author}</p>
    </div>
  );
};

export default Card;
