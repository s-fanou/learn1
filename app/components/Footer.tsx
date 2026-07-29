// 🟢 REACT: A component with NO props.
// Not every component needs props - some are just reusable UI blocks.

export default function Footer() {
  // 🟢 REACT: You can write plain JavaScript here, ABOVE the return statement.
  // This runs every time the component renders.
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: "#6b48f5", color: "white", padding: "10px", textAlign: "center" }}>
      {/* 🟢 REACT: Using a JavaScript variable inside JSX */}
      <p>© {currentYear} - My Learning App</p>
    </footer>
  );
}
