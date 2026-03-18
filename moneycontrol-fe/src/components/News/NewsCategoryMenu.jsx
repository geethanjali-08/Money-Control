import React from "react";
import { Button } from "react-bootstrap";

const NewsCategoryMenu = ({ categories, selectedCategory, setSelectedCategory }) => {
  return (
    <div className="mb-3 d-flex flex-wrap gap-2">
      {categories.map((cat) => (
        <Button
          key={cat}
          variant={selectedCategory === cat ? "primary" : "outline-primary"}
          size="sm"
          onClick={() => setSelectedCategory(cat)}
        >
          {cat}
        </Button>
      ))}
    </div>
  );
};

export default NewsCategoryMenu;
