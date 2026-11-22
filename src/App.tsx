import Login from "./components/Login";
import BlogHomePage from "./components/Homepage";
import { BrowserRouter, Routes, Route } from "react-router";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/blog" element={<BlogHomePage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
