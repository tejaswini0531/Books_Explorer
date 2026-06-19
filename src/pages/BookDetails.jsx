import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

function BookDetails() {

  const { id } = useParams();

  const [book, setBook] =
    useState(null);

  useEffect(() => {
    getBook();
  }, []);

  async function getBook() {

    try {

      const response =
        await api.get(`/books/${id}`);

      setBook(response.data);

    } catch (error) {

      console.log(error);

    }
  }

  if (!book) {
    return <h2>Loading...</h2>;
  }
  return (
  <div className="details">

    <img
      src={book.image}
      alt={book.title}
    />

    <h1>{book.title}</h1>

    <p>{book.description}</p>

    <h3>Author</h3>
    <p>{book.author}</p>

    <h3>Genre</h3>
    <p>{book.genre}</p>

    <h3>Published Year</h3>
    <p>{book.publishedYear}</p>

    <h3>Language</h3>
    <p>{book.language}</p>

    <h3>Pages</h3>
    <p>{book.pages}</p>

    <h3>Publisher</h3>
    <p>{book.publisher}</p>

    <h3>Mood</h3>
    <p>{book.mood}</p>

    <h3>Price</h3>
    <p>₹ {book.price}</p>

    <h3>Rating</h3>
    <p>{book.rating}</p>

  </div>
);
}
export default BookDetails;