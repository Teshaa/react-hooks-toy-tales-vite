import React from "react";
import ToyCard from "./ToyCard";

// ToyContainer: renders one ToyCard for every toy it receives
function ToyContainer({ toys }) {
  return (
    <div id="toy-collection">
      {toys.map((toy) => (
        <ToyCard key={toy.id} toy={toy} />
      ))}
    </div>
  );
}

export default ToyContainer;