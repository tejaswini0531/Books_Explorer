import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

import {
  addFavorite
} from "../features/favoriteSlice";

function BookCard({ book, onDelete }) {

  const dispatch = useDispatch();

  function handleFavorite() {

    const user = JSON.parse(
      localStorage.getItem("user")
    );

    if (!user) {

      toast.error(
        "Please Login First"
      );

      return;

    }

    dispatch(
      addFavorite(book)
    );

    toast.success(
      "Added To Favorites"
    );

  }

  return (

    <div className="card">

      <img
        src={book.image}
        alt={book.title}
      />

      <h3>{book.title}</h3>

      <p>{book.author}</p>

      <p>{book.genre}</p>

      <p>⭐ {book.rating}</p>

      <div className="card-actions">

        <Link
          className="view-btn"
          to={`/books/${book.id}`}
        >
          View
        </Link>

        <button
  className="edit-btn"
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

    window.location.href =
      `/edit-book/${book.id}`;

  }}
>
  Edit
</button>



        <button
  className="delete-btn"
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

    onDelete(book.id);

  }}
>
  Delete
</button>



      </div>

      <button
        className="favorite-btn"
        onClick={handleFavorite}
      >
        ❤ Add To Favorites
      </button>

    </div>

  );

}

export default BookCard;