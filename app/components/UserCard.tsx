// 🟢 REACT: Another reusable component.

// This one demonstrates passing multiple props of different types.

// 🟢 REACT: Props interface - defines what data this component accepts.
// age is a number, not a string. React props can be any JS type.
interface UserCardProps {
  name: string;
  age: number;
  role: string;
}

export default function UserCard({ name, age, role }: UserCardProps) {
  return (
    <div style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "16px", margin: "10px", width: "200px" }}>
      <h2>{name}</h2>
      {/* 🟢 REACT: You can write any JavaScript expression inside {} */}
      <p>Age: {age}</p>
      <p>Role: {role}</p>
      {/* 🟢 REACT: Inline JavaScript expression - a ternary operator inside JSX */}
      <p>Status: {age >= 18 ? "Adult" : "Minor"}</p>
    </div>
  );
}
