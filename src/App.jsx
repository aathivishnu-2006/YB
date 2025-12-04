import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import EditForm from "./pages/EditForm";
import { UserProvider } from "./context/UserContext";
import "./App.css";

function App() {
  return (
    <UserProvider>
      <div className="container">
        <nav className="navbar">
          <Link to="/">Home</Link>
          <Link to="/about">About Me</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/edit" element={<EditForm />} />
        </Routes>
      </div>
    </UserProvider>
  );
}

export default App;
