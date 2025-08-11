import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div id='app'>
      <h1>Counter App</h1>
      <h2>{count}</h2>

      <h3>Button for increment</h3>
      <button onClick={ () =>
        {
          setCount(count + 1);
        }
      } id='button1'>++</button>

      <h3>Button for decrement</h3>
      <button onClick={() =>
        {
          setCount(count - 1);
        }
      } id='button2'>
        --
      </button>

<h3>Button to reset the value</h3>
<button onClick={() =>
        {
          setCount(0);
        }
      } id='reset'>
        Reset
      </button>
      </div>
    </>
  )
}

export default App;
