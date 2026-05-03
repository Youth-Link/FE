function RagSection() {
  return (
    <section style={{ textAlign: "center", padding: "60px" }}>
      <h2>RAG 기술이란?</h2>
      <p>검색 증강 생성으로 정책 정보를 제공합니다.</p>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "30px",
        marginTop: "30px"
      }}>
        <div>1. 검색</div>
        <div>2. 증강</div>
        <div>3. 생성</div>
      </div>
    </section>
  );
}

export default RagSection;