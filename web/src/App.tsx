import { createSignal } from "solid-js";

function App() {
  const [count, setCount] = createSignal(0);

  return (
    <>
      <h1 class="text-4xl text-purple-950">INVOX</h1>
      <button
        type="button"
        class="counter"
        onClick={() => setCount((count) => count + 1)}
      >
        Count is {count()}
      </button>
      <div class="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
