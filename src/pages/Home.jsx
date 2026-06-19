function Home() {
  return (
    <main>

      <section className="hero">

        <h1>📚 BOOKS EXPLORER</h1>

        <div className="hero-line"></div>

        <p>
          Discover amazing books, explore different genres,
          improve your knowledge, and find your next favorite read.
        </p>

        <div className="hero-buttons">

          <a href="#about">About</a>

          <a href="#features">Features</a>

          <a href="#categories">Categories</a>

          <a href="#benefits">Benefits</a>

        </div>

      </section>

      <section id="about" className="scroll-section">

        <h2>About the Book Store</h2>

        <p>
          Books Explorer is a modern online platform designed for book lovers.
          It allows users to browse books from various genres and learn detailed
          information about each book before choosing what to read.
        </p>

        <br />

        <p>
          The application provides details such as title, author, genre,
          rating, price, publisher, language, and book descriptions.
          Users can easily explore books and discover new reading interests.
        </p>

        <br />

        <p>
          Whether you enjoy self-help books, finance books, fantasy novels,
          biographies, or fiction stories, Books Explorer helps you find
          books that match your interests and reading goals.
        </p>



      </section>

      <section id="features" className="scroll-section">

        <h2>Features</h2>

        <ul>
          <li>Browse a collection of books from different genres.</li>

          <li>View detailed information about each book.</li>

          <li>Check ratings and prices.</li>

          <li>Explore books written by popular authors.</li>

          <li>Add books to your favorites list.</li>

          <li>Register and Login functionality.</li>

          <li>Responsive and user-friendly interface.</li>

          <li>Easy navigation between pages.</li>

          <li>Discover books based on your interests.</li>

          <li>Manage your favorite books easily.</li>
        </ul>

      </section>


        <br />
        <br />
        <br />

      <section id="categories" className="scroll-section">

        <h2>Popular Categories</h2>

        <div className="category-grid">

          <div className="category-card">
            📚 Self Help
          </div>

          <div className="category-card">
            💰 Finance
          </div>

          <div className="category-card">
            🧙 Fantasy
          </div>

          <div className="category-card">
            📖 Fiction
          </div>

          <div className="category-card">
            👤 Biography
          </div>

        </div>

        <br />

        <p>
          These categories contain some of the most popular books among readers.
          Each category offers unique knowledge, entertainment, and inspiration.
        </p>
        <br />
        <br />
        <br />
        <br />

      </section>

      <section id="benefits" className="scroll-section">

        <h2>Benefits of Reading</h2>

        <p>
          Reading books regularly helps improve concentration,
          vocabulary, communication skills, and creativity.
        </p>

        <br />

        <p>
          It reduces stress, strengthens memory, improves focus,
          and develops critical thinking abilities.
        </p>

        <br />

        <p>
          Books provide knowledge from experts and allow readers
          to learn from experiences, ideas, and stories from around
          the world.
        </p>

        <br />

        <p>
          Developing a reading habit can help students improve
          academic performance and gain valuable life skills.
        </p>
                <br />
        <br />
        <br />

      </section>

    </main>
  );
}

export default Home;