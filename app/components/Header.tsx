// 🟢 REACT: This is a reusable React component.
// It is a plain function that returns JSX.
// Think of it like a .vue file but it's just a .tsx file with a function inside.

// 🟢 REACT: Props - this is how you pass data INTO a component.
// We define a TypeScript type (interface) that describes what props this component accepts.
// This is equivalent to 'props: { title: String }' in Vue.
interface HeaderProps {
  title: string;
  subtitle: string;
}

// 🟢 REACT: The component function receives props as a single object argument.
// We use destructuring ({ title, subtitle }) to unpack them directly.
// This is equivalent to using 'this.title' or 'props.title' in Vue.
export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <header style={{ backgroundColor: "#6b48f5", color: "white", padding: "20px" }}>
      {/* 🟢 REACT: To output a JavaScript variable inside JSX, use curly braces {} */}
      {/* This is equivalent to {{ title }} in Vue templates */}
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </header>
  );
}
