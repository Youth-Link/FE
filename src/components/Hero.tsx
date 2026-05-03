function Hero() {
  return (
    <section style={{
      display: "flex",
      alignItems: "center",
      padding: "60px 40px",
      gap: "40px"
    }}>

      <div style={{ flex: 1 }}>
        <h1 style={{ fontSize: "40px" }}>
          청년과 정책을 <br />
          <span style={{ color: "#4F46E5" }}>완벽하게</span> 연결
        </h1>

        <p style={{ marginTop: "20px", color: "#555" }}>
          복잡한 정부 지원책부터 지자체 혜택까지,<br />
          유스링크 AI가 가장 필요한 정책을 제공합니다.
        </p>

        <button style={{
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "#4F46E5",
          color: "white",
          border: "none",
          borderRadius: "20px"
        }}>
          시작하기 →
        </button>
      </div>

      <div style={{ flex: 1 }}>
        <img src="/main.png" style={{ width: "100%" }} />
      </div>

    </section>
  );
}

export default Hero;