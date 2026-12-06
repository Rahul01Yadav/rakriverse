import React from "react";
export default function Category({
  category,
  questions,
  startQuiz,
  onSelectSubcategory,
  back
}) {
  if (!category) return null;

  // Main category: display its subcategories.
  if (category.subs) {
    return (
      <section className="section-block">
        <button className="text-button" onClick={back}>
          ← All categories
        </button>

        <div className="category-intro">
          <span>{category.icon}</span>

          <div>
            <p className="eyebrow">EXPLORE CATEGORY</p>

            <h1 className="page-title">
              {category.name}
            </h1>

            <p className="muted">
              Choose one of the {category.subs.length} topics below.
            </p>
          </div>
        </div>

        <div className="subcategory-grid">
          {category.subs.map(sub => (
            <button
              key={sub.id}
              className="subcategory-card"
              onClick={() => onSelectSubcategory(sub, category)}
            >
              <span>{sub.icon}</span>
              <b>{sub.name}</b>
              <small>Explore questions →</small>
            </button>
          ))}
        </div>
      </section>
    );
  }

  // Subcategory: display quiz information.
  return (
    <section className="section-block">
      <button className="text-button" onClick={back}>
        ← Back to {category.group}
      </button>

      <div className="category-intro">
        <span>{category.icon}</span>

        <div>
          <p className="eyebrow">{category.group}</p>

          <h1 className="page-title">
            {category.name}
          </h1>

          <p className="muted">
            {questions.length} questions currently available.
          </p>
        </div>
      </div>

      {questions.length > 0 ? (
        <div className="mode-card">
          <div>
            <h2>Solo challenge</h2>
            <p className="muted">
              Play up to five random questions.
            </p>
          </div>

          <button
            className="primary-button"
            onClick={() => startQuiz(category)}
          >
            Play now →
          </button>
        </div>
      ) : (
        <div className="mode-card">
          <div>
            <h2>Questions coming soon!</h2>
            <p className="muted">
              We're preparing questions for this topic.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
