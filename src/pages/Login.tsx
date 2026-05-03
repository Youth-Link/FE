import { useState } from "react";

function Login() {
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");

  const handleLogin = () => {
    console.log("아이디:", id);
    console.log("비밀번호:", pw);
  };

  return (
    <div>
      <h2>로그인</h2>

      <input
        type="text"
        placeholder="아이디"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />

      <br />

      <input
        type="password"
        placeholder="비밀번호"
        value={pw}
        onChange={(e) => setPw(e.target.value)}
      />

      <br />

      <button onClick={handleLogin}>로그인</button>
    </div>
  );
}

export default Login;