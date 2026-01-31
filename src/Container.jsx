import './App.css';
import { Routes, Route, Link } from 'react-router-dom';
import Contact from './Contact';
import Home from './Home';
import User from './User';

function Container() {
  return (
    <div className="App-container">
      <header className="App-header">
        <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/user">UserDetails</Link> |{" "}
          <Link to="/contact">Contact</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user" element={<User />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default Container;
