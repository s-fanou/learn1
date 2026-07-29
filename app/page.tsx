// ?? NEXT.JS: This is still the page at route "/"
// ?? REACT: We import our reusable components - just like importing in Vue
// The path is relative to this file.
import Header from "./components/Header";
import UserCard from "./components/UserCard";
import Footer from "./components/Footer";

export default function Home() {
  return (
    // ?? REACT: JSX must have ONE root element.
    // We use <> (called a Fragment) when we do not want an extra <div> in the DOM.
    // Equivalent to <template> in Vue.
    <>
      {/* ?? REACT: Using our Header component.
          We pass props exactly like HTML attributes.
          This is equivalent to <Header :title="..." :subtitle="..." /> in Vue */}
      <Header
        title="Welcome to my App"
        subtitle="Learning React and Next.js"
      />

      <main style={{ padding: "20px" }}>
        <h2>Our Users</h2>

        {/* ?? REACT: Each UserCard receives different prop values.
            This is what makes components REUSABLE - same component, different data */}
        <div style={{ display: "flex", gap: "10px" }}>
          <UserCard name="Alice" age={30} role="Developer" />
          <UserCard name="Bob" age={17} role="Intern" />
          <UserCard name="Carol" age={25} role="Designer" />
        </div>
      </main>

      <Footer />
    </>
  );
}
