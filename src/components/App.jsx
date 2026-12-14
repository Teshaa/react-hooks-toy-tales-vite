import { useState, useEffect } from "react";
import Header from "./Header";
import ToyForm from "./ToyForm";
import ToyContainer from "./ToyContainer";

const API_URL = "http://localhost:3001/toys";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [toys, setToys] = useState([]);

  // GET: load all toys once on mount
  useEffect(() => {
    fetch(API_URL)
      .then((r) => r.json())
      .then(setToys);
  }, []);

  // POST result: add the server's new toy to state
  function handleAddToy(newToy) {
    setToys((toys) => [...toys, newToy]);
  }

  // DELETE: remove the toy on the server, then from state
  function handleDonateToy(id) {
    fetch(`${API_URL}/${id}`, { method: "DELETE" }).then(() => {
      setToys((toys) => toys.filter((toy) => toy.id !== id));
    });
  }

  // PATCH: increase likes on the server, then replace that toy in state
  function handleLikeToy(toy) {
    fetch(`${API_URL}/${toy.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ likes: toy.likes + 1 }),
    })
      .then((r) => r.json())
      .then((updatedToy) => {
        setToys((toys) =>
          toys.map((t) => (t.id === updatedToy.id ? updatedToy : t))
        );
      });
  }

  function handleClick() {
    setShowForm((showForm) => !showForm);
  }

  return (
    <>
      <Header />
      {showForm ? <ToyForm onAddToy={handleAddToy} apiUrl={API_URL} /> : null}
      <div className="buttonContainer">
        <button onClick={handleClick}>Add a Toy</button>
      </div>
      <ToyContainer
        toys={toys}
        onDonateToy={handleDonateToy}
        onLikeToy={handleLikeToy}
      />
    </>
  );
}

export default App;