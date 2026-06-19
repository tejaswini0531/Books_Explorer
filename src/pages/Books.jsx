import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../services/api";
import BookCard from "../components/BookCard";

function Books() {

  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [genre, setGenre] = useState("All Genres");
  const [ratingSort, setRatingSort] = useState("");
  const [costSort, setCostSort] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getBooks();
  }, []);

  async function getBooks() {

    try {

      setLoading(true);

      const response =
        await api.get("/books");

      setBooks(response.data);

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to Load Books"
      );

    } finally {

      setLoading(false);

    }
  }

  async function deleteBook(id) {

    const user =
      JSON.parse(
        localStorage.getItem("user")
      );

    if (!user) {

      navigate("/login");

      return;
    }

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this book?"
      );

    if (!confirmDelete) return;

    try {

      await api.delete(
        `/books/${id}`
      );

      setBooks(
        books.filter(
          (book) =>
            book.id !== id
        )
      );

      toast.success(
        "Book Deleted Successfully"
      );

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed To Delete Book"
      );
    }
  }

  let filteredBooks =
    books.filter((book) => {

      const matchesSearch =
        book.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesGenre =
        genre === "All Genres" ||
        book.genre === genre;

      return (
        matchesSearch &&
        matchesGenre
      );
    });

  if (ratingSort === "high") {

    filteredBooks.sort(
      (a, b) =>
        b.rating - a.rating
    );

  } else if (
    ratingSort === "low"
  ) {

    filteredBooks.sort(
      (a, b) =>
        a.rating - b.rating
    );
  }

  if (costSort === "low") {

    filteredBooks.sort(
      (a, b) =>
        a.price - b.price
    );

  } else if (
    costSort === "high"
  ) {

    filteredBooks.sort(
      (a, b) =>
        b.price - a.price
    );
  }

  if (loading) {

    return (
      <h2
        style={{
          textAlign: "center",
          marginTop: "50px"
        }}
      >
        Loading Books...
      </h2>
    );
  }

  return (
    <>
      <h1>POPULAR BOOKS</h1>

      <div className="add-book-container">

        <button
  className="add-btn"
  onClick={() => {

    const user = JSON.parse(
      localStorage.getItem("user")
    );

    if (!user) {

      toast.error(
        "Please Login First"
      );

      return;

    }

    navigate("/add-book");

  }}
>
  ADD BOOK
</button>

</div>



<div className="filters">

  <input
    type="text"
    placeholder="Search Book..."
    value={search}
    onChange={(e) =>
      setSearch(e.target.value)
    }
  />

  <select
    value={genre}
    onChange={(e) =>
      setGenre(e.target.value)
    }
  >
    <option>All Genres</option>
    <option>Fiction</option>
    <option>Fantasy</option>
    <option>Biography</option>
    <option>Self Help</option>
  </select>

  <select
    value={ratingSort}
    onChange={(e) =>
      setRatingSort(e.target.value)
    }
  >
    <option value="">
      Sort By Rating
    </option>
    <option value="high">
      High To Low
    </option>
    <option value="low">
      Low To High
    </option>
  </select>

  <select
    value={costSort}
    onChange={(e) =>
      setCostSort(e.target.value)
    }
  >
    <option value="">
      Sort By Price
    </option>
    <option value="low">
      Low To High
    </option>
    <option value="high">
      High To Low
    </option>
  </select>

</div>

      

      <div className="books">

        {filteredBooks.length > 0 ? (

          filteredBooks.map(
            (book) => (

              <BookCard
                key={book.id}
                book={book}
                onDelete={
                  deleteBook
                }
              />

            )
          )

        ) : (

          <h2>
            No Books Found
          </h2>

        )}

      </div>
    </>
  );
}

export default Books;