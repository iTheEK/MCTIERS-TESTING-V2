import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      onSearch(value.trim());
    }
  }

  return (
    <div className="pt-search-wrap">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Buscar jugador (Enter)..."
        className="pt-search-input"
      />
    </div>
  );
}
