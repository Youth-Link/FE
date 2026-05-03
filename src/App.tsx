import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import MyPage from "./pages/MyPage";

function App() {
  return (
    <BrowserRouter>
      <h1>유스링크</h1>

      <nav>
        <Link to="/">홈</Link> | <Link to="/login">로그인</Link> |{" "}
        <Link to="/mypage">마이페이지</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/mypage" element={<MyPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;