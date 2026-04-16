import { useState } from "react";

function Login({ onLogin }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() !== "") {
      onLogin(input);
    }
  };

  return (
    <div style={{ marginTop: "40px" }}>
      <h2>Sign In</h2>

      <form onSubmit={handleSubmit}>
        <label>Username:</label><br />

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ padding: "10px", width: "250px", margin: "10px" }}
        />

        <br />

        <button type="submit" style={{ padding: "10px 20px" }}>
          Log In
        </button>
      </form>
    </div>
  );
}

export default Login;