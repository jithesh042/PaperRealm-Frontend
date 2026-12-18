<<<<<<< HEAD

import React from "react";
import { useNavigate } from "react-router-dom";
import "./Card.css";

const Card = ({ item }) => {
=======
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CardGrid.css';

export default function CardGrid({ item }) {
>>>>>>> c8c6af1760d4649f6f5db3109903cae19542b742
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/details/${item._id}`);
  };

  const imageUrl = item.coverImage?.startsWith('http')
    ? item.coverImage
    : `${import.meta.env.VITE_URL}/${item.coverImage}`;

  return (
    <div className="card" onClick={handleClick}>
<<<<<<< HEAD
      <img
        src={item.image}
        alt={item.title}
        className="card-img"
        onError={(e) => {
          console.error("Image loading failed:", item.image);
          e.currentTarget.src = "/no-image.png";
        }}
      />

=======
      <img src={imageUrl} alt={item.title} className="card-img" />
>>>>>>> c8c6af1760d4649f6f5db3109903cae19542b742
      <h3 className="card-title">{item.title}</h3>

      <p className="card-author">By {item.author}</p>
    </div>
  );
};
<<<<<<< HEAD

export default Card;
=======
>>>>>>> c8c6af1760d4649f6f5db3109903cae19542b742
