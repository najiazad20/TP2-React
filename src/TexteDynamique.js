import { useState } from 'react';
function TexteDynamique() {
  const messages = ["Premier clic", "Deuxième clic", "Troisième clic"];
  const [index, setIndex] = useState(0);

  function changerMessage() {
    setIndex((index + 1) % messages.length);
  }

  return (
    <div>
      <p>{messages[index]}</p>
      <button onClick={changerMessage}>Changer le message</button>
    </div>
  );
}

export default TexteDynamique;