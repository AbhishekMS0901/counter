import { useState } from "react";
import styles from "./assets/style/counter.module.css";

function App() {
  const [counter, setCounter] = useState(0);

  const incrementCounrter = () => {
    setCounter(counter + 1);
  };

  const decrementCounter = () => {
    if(counter==0)
    {
      return;
    }
    setCounter(counter - 1);
  };

  const resetCounter = () => {
    setCounter(0);
  };

  return (
  
    <div className={styles.mainContainer}>
      <div className={styles.valueContainer}>
        <h1>{counter}</h1>
      </div>
      <div className={styles.controller}>
        <button onClick={incrementCounrter}>INCREMENT</button>
        <button onClick={decrementCounter}>DECREMENT</button>
        <button onClick={resetCounter}>RESET</button>
    </div>
      </div>
  
  );
}

export default App;
