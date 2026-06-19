import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {

  const favorites = useSelector(
    state => state.favorites
  );

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return (
    <nav>

      <Link to="/">Home</Link>

      <Link to="/books">Books</Link>

      {user && (
        <Link to="/favorites">
          Favorites ({favorites.length})
        </Link>
      )}

      <div className="auth-links">

        {!user && (
          <>
            <Link to="/register">
              Register
            </Link>

            <Link to="/login">
              Login
            </Link>
          </>
        )}

        {user && (
          <Link to="/logout">
            Logout
          </Link>
        )}

      </div>

    </nav>
  );
}

export default Navbar;