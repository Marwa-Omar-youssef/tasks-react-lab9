
import { useState } from "react";

function ControlledInputTask() {
  const [username, setUsername] = useState("");

  return (
    <div>
      <h2>Task 2 - Controlled Input</h2>

      <label>Username: </label>

      <input
        type="text"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        placeholder="Enter your username"
      />

      <p>Current value: {username}</p>
    </div>
  );
}

export default ControlledInputTask;
