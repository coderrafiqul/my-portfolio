import { Route, Routes } from "react-router-dom";
import Navbar from "./componens/Navbar";
import Home from "./pages/Home";

function app() {
  return (
    <div className="">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  );
}

export default app;
