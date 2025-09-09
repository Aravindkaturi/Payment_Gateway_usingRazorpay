import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./component/Home";
import Service from "./component/Service/";
import Payment from "./component/Payment/";
import About from "./component/About/";
import bgImage from "./assets/bgi.jpg";

function App() {
  const appStyle = {
    backgroundImage: `url(${bgImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    color: "white",
  };

  const contentBox = {
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    borderRadius: "10px",
    padding: "20px",
    margin: "20px auto",
    maxWidth: "1280px",
  };

  return (
    <BrowserRouter>
      <div style={appStyle}>
        {/* Title */}
        <h1
          style={{
            color: "white",
            backgroundColor: "red",
            textAlign: "center",
            margin: 0,
            padding: "15px",
          }}
        >
          Aravind Enterprises
        </h1>

        <nav style={{ margin: "20px 0", textAlign: "center" }}>
          <Link to="/" style={{ margin: "0 15px", color: "white" }}>
            Home
          </Link>
          <Link to="/about" style={{ margin: "0 15px", color: "white" }}>
            About
          </Link>
          <Link to="/service" style={{ margin: "0 15px", color: "white" }}>
            Service
          </Link>
          <Link to="/payment" style={{ margin: "0 15px", color: "white" }}>
            Payment
          </Link>
        </nav>

        <div style={contentBox}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/service" element={<Service />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
