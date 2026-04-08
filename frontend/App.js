import React, { useState } from "react";

function App() {
  const [text, setText] = useState("");

  const submit = () => {
    alert("관찰일지 저장: " + text);
  };

  return (
    <div>
      <h1>생물 관찰일지</h1>
      <textarea onChange={(e) => setText(e.target.value)} />
      <button onClick={submit}>저장</button>
    </div>
  );
}

export default App;
