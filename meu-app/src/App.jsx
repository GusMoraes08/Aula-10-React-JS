import Produto from "./Produto";
import Formulario from "./Formulario";
import Passagem from "./Passagem";

function App() {
  return (
    <div>
      <h1>Loja Virtual</h1>
      <Formulario nome="Luiz" email="luiz@example.com" idade="25" />
      <Formulario nome="Maria" email="maria@example.com" idade="30" />

      <Passagem origem="São Paulo" destino="Rio de Janeiro" quantidade="2" />
      <Passagem origem="Brasília" destino="Salvador" quantidade="6" />

      <Produto nome="Chocolate" preco={10} estoque={5} />
      <Produto nome="Bala" preco={2} estoque={20} />
    </div>
  );
}

export default App;