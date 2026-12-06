import React from "react";

import { useState } from "react";
import { Search } from "lucide-react";

import CategoryCard from "../components/CategoryCard";
import { categories } from "../data/questions";

export default function Explore({ startCategory }) {
  const [search, setSearch] = useState("");

  const filteredCategories = categories.filter(category => {
    const mainMatch = category.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const subMatch = category.subs.some(sub =>
      sub.name.toLowerCase().includes(search.toLowerCase())
    );

    return mainMatch || subMatch;
  });

  return (
    <section className="section-block">
      <p className="eyebrow">FIND YOUR NEXT CHALLENGE</p>

      <h1 className="page-title">
        Explore the universe
      </h1>

      <p className="muted">
        Choose your favourite category and explore its topics.
      </p>

      <div className="search-box">
        <Search />

        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search categories or subcategories..."
        />
      </div>

      <div className="category-grid">
        {filteredCategories.map(category => (
          <CategoryCard
            key={category.id}
            category={category}
            onClick={startCategory}
          />
        ))}
      </div>

      {filteredCategories.length === 0 && (
        <p className="empty-state">
          No categories found.
        </p>
      )}
    </section>
  );
}
