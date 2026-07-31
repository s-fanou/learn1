import Header from "./components/Header";
import UserCard from "./components/UserCard";
import Footer from "./components/Footer";
import Counter from "./components/Counter";
import UserList from "./components/UserList";

export default function Home() {
  return (
    <>
      <Header
        title="Welcome to my App"
        subtitle="Learning React and Next.js"
      />

      <main style={{ padding: "20px" }}>

        {/* --- LESSON: Props (from previous lesson) --- */}
        <h2>Static Components with Props</h2>
        <div style={{ display: "flex", gap: "10px" }}>
          <UserCard name="Alice" age={30} role="Developer" />
          <UserCard name="Bob" age={17} role="Intern" />
          <UserCard name="Carol" age={25} role="Designer" />
        </div>

        {/* --- LESSON: useState --- */}
        <h2 style={{ marginTop: "30px" }}>useState - Counter</h2>
        <div style={{ display: "flex", gap: "10px" }}>
          {/* Each Counter has its OWN independent state - they do not share count */}
          <Counter startingValue={0} />
          <Counter startingValue={10} />
        </div>

        {/* --- LESSON: useState with arrays --- */}
        <h2 style={{ marginTop: "30px" }}>useState - List Management</h2>
        <UserList />

      </main>

      <Footer />
    </>
  );
}
