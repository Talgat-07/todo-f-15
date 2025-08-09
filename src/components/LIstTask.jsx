import styles from "../styles/ListTask.module.css";

function ListTask({ list }) {
  console.log(list);

  return (
    <ul className={styles.container}>
      {list.map((el) => (
        <li>{el}</li>
      ))}
    </ul>
  );
}

export default ListTask;
