import React from 'react';

function AnimalItem({ image, name, description }) {
  const seeMore = () => {
    alert("Go to Google for more information!");
  };

  return (
    <div className="card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>{description}</p>
      <button onClick={seeMore}>See More</button>
    </div>
  );
}

export default AnimalItem;