import { useState } from "react";

function App() {
  const [count, setCount]=useState(0);
  const [text, setText]=useState("გამარჯობა");
  return (
    <div>
   <p>{count}</p>
   <button onClick={()=> setCount(count+1)}>დააჭირე</button>
   <p>{text}</p>
   <button onClick={()=> setText("ნახვამდის") } >დააჭირე</button>
     </div>
  )
}
export default App;

