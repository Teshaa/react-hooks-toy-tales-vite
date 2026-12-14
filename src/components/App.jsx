import React, { useState, useEffect } from "react";

import Header from "./Header";
import ToyForm from "./ToyForm";
import ToyContainer from "./ToyContainer";

function App() {
  const [showForm, setShowForm] = useState(false);
  // STATE: the list of toys from the backend
  const [toys, setToys] = useState([]);

  // GET: when the page loads, fetch all toys and store them in state
  useEffect(() => {
    fetch("http://localhost:3001/toys")
      .then((res) => res.json())
      .then((data) => {
        console.log("Toys loaded:", data); // debug
        setToys(data);
      });
  }, []);

  // POST: when the form is submitted, save the toy, then add it to state
  function handleAddToy(newToy) {
    fetch("http://localhost:3001/toys", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newToy),
    })
      .then((res) => res.json())
      .then((savedToy) => {
        console.log("Toy saved:", savedToy); // debug
        setToys([...toys, savedToy]); // old toys + the new one
      });
  }

  function handleClick() {
    setShowForm((showForm) => !showForm);
  }

  return (
    <>
      <Header />
      {showForm ? <ToyForm onAddToy={handleAddToy} /> : null}
      <div className="buttonContainer">
        <button onClick={handleClick}>Add a Toy</button>
      </div>
      <ToyContainer toys={toys} />
    </>
  );
}

export default App;