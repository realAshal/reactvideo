import React, { useState } from "react";
import "./SearchBox.css";

export default function SearchBox() {
  const [query, setQuery] = useState("");
  return (
    <div className="search-container">
      <h2>Search Box</h2>
      <input
        type="text"
        placeholder="Type something..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <p>Searching for: {query}</p>
    </div>
  );
}