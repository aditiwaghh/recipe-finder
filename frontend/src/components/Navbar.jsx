import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar__brand">
        <Link to="/">Recipe Finder</Link>
      </div>
      <nav className="navbar__links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/add">Add Recipe</NavLink>
      </nav>
    </header>
  );
};

export default Navbar;


