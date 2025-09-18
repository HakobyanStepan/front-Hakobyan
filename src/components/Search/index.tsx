import { useState } from "react";
import "./style.css";
import { IconSearch } from "../../assets/SearchIcon";

export const Search = ({
  searchQuery,
  setSearchQuery,
}: {
  searchQuery: string;
  setSearchQuery: (v: string) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="search-box">
      <IconSearch onClick={() => setIsOpen(!isOpen)} />
      <input
        type="text"
        placeholder="Поиск..."
        className={`search-input ${isOpen ? "open" : ""}`}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
};
