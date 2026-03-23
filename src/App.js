import Compteur from './Compteur';
import MessageBouton from './MessageBouton';
import FormulaireNom from './FormulaireNom';
import CompteurEffet from './CompteurEffet';
import './App.css';
import TexteDynamique from './TexteDynamique';
import FormulaireInscription from './FormulaireInscription';
import CompteurAvecEffet from './CompteurAvecEffet';

function App() {
  return (
    <div>
      <Compteur />
      <MessageBouton />
      <FormulaireNom />
      <CompteurEffet />
        <TexteDynamique />
      <FormulaireInscription />
      <CompteurAvecEffet />
    </div>
  );
}

export default App;