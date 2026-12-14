import React, { useState } from "react";

// ToyForm: form to create a new toy
// props: onAddToy (function from App that saves the toy)
function ToyForm({ onAddToy }) {
  // STATE: what the user types in each input
  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  // runs when the form is submitted
  function handleSubmit(e) {
    e.preventDefault(); // stop the page from refreshing
    onAddToy({ name, image, likes: 0 }); // new toys start with 0 likes
    setName(""); // clear the form
    setImage("");
  }

  return (
    <div className="container">
      <form className="add-toy-form" onSubmit={handleSubmit}>
        <h3>Create a toy!</h3>
        <input
          type="text"
          name="name"
          placeholder="Enter a toy's name..."
          className="input-text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <input
          type="text"
          name="image"
          placeholder="Enter a toy's image URL..."
          className="input-text"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <br />
        <input
          type="submit"
          name="submit"
          value="Create New Toy"
          className="submit"
        />
      </form>
    </div>
  );
}

export default ToyForm;