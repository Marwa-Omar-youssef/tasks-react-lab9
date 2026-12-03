
import { useState } from "react";

function UserCardTask() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [show, setShow] = useState(false);

  return (
    <div>
      <h2>Task 5 - User Card</h2>

      <div>
        <label>Name: </label>
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter your name"
        />
      </div>

      <br />

      <div>
        <label>Age: </label>
        <input
          type="number"
          value={age}
          onChange={(event) => setAge(event.target.value)}
          placeholder="Enter your age"
        />
      </div>

      <br />

      <button onClick={() => setShow(!show)}>
        Toggle Info
      </button>

      {show && (
        <p>{name} is {age} years old.</p>
      )}
    </div>
  );
}

export default UserCardTask;
