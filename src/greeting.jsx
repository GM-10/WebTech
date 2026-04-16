function Greeting({ username, onLogout }) {
  return (
    <div style={{ marginTop: "40px" }}>
      <h2>Hello there, {username}! 👋</h2>
      <p>You have successfully logged in.</p>

      <button onClick={onLogout} style={{ padding: "10px 20px" }}>
        Log Out
      </button>
    </div>
  );
}

export default Greeting;