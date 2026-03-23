import { useState, useEffect } from 'react';
function CompteurAvecEffet() {
  const [compte, setCompte] = useState(0);

  useEffect(() => {
    document.title = `Nombre de clics: ${compte}`;
  }, [compte]);

  return (
    <div>
      <p>Vous avez cliqué {compte} fois</p>
      <button onClick={() => setCompte(compte + 1)}>Cliquez ici</button>
    </div>
  );
}

export default CompteurAvecEffet;