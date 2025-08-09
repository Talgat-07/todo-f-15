import { useState } from "react";
import styles from "../styles/CreateTask.module.css";
import ListTask from "./LIstTask";

function CreateTask() {
  const [input, setInput] = useState("");

  const [list, setList] = useState([]);

  const addTask = () => {
    const item = input;
    setList([...list, item]);
    setInput("");
  };

  return (
    <div className={styles.container}>
      <div className={styles.createWrapper}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          type="text"
          placeholder="to do"
        />
        <button onClick={addTask}>ADD</button>
      </div>
      <ListTask list={list} />
    </div>
  );
}

export default CreateTask;
