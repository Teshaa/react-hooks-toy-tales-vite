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

  function handleClick() {
    setShowForm((showForm) => !showForm);
  }

  return (
    <>
      <Header />
      {showForm ? <ToyForm /> : null}
      <div className="buttonContainer">
        <button onClick={handleClick}>Add a Toy</button>
      </div>
      {/* pass the toys down so ToyContainer can render them */}
      <ToyContainer toys={toys} />
    </>
  );
}

export default App;