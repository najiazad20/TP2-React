import { useState } from 'react';
function MessageBouton() {
  const [message, setMessage] = useState('Cliquez sur le bouton');

  function changerMessage() {
    setMessage('Vous avez cliqué sur le bouton !');
  }

  return (
    <div>
      <p>{message}

      <button onClick={changerMessage}>Cliquer</button>
      </p>
    </div>
    
  );
}

export default MessageBouton;