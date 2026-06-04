import '../Styles/Animals.css';
import React, { useState } from 'react';

import { BirdList, MammalList } from '../data/AnimalList';
import AnimalItem from '../Components/AnimalItem';

const Animals = () => {
  const [section, setSection] = useState("birds");

  const animalsToShow = section === "birds" ? BirdList : MammalList;

  return (
    <div>
        <h1>Animals Section 🐾</h1>

      <button onClick={() => setSection("birds")}>Birds</button>
      <button onClick={() => setSection("mammals")}>Mammals</button>

      <div className="section">
        {animalsToShow.map((item, index) => (
          <AnimalItem
            key={index}
            image={item.image}
            name={item.name}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
};

export default Animals;