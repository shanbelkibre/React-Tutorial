// // 3. Parent-to-child communication: Props

// function Parent() {
//   return <Child name="Student" />;
// }

// function Child({ name }) {
//   return <h2>Hello, {name}</h2>;
// }

// export default Parent;

//4. Child-to-parent communication: Callback functions
export function Parent() {
  function handleMessage(message) {
    console.log(message);
  }

  return <Child onSend={handleMessage} />;
}

function Child({ onSend }) {
  return (
    <button onClick={() => onSend("Application submitted")}>
      Submit
    </button>
  );
}