function Header() {
  const header = {
    alignItems: "center",
    backgroundColor: "#333",
    color: "#fff",
    display: "flex",
    fontWeight: 700,
    justifyContent: "space-between",
    padding: "24px",
  };
  const headerlink = {
    color: "#fff",
    textDecoration: "none",
  };
  return (
    <header style={header}>
      <a style={headerlink}>Blog</a>
      <a style={headerlink}>お問い合わせ</a>
    </header>
  );
}

export default Header;
