import { useState } from "react";

function Produto({ nome, preco, estoque }) {
  const [quantidade, setQuantidade] = useState(0);
  const handleQuantidade = (e) => {
    let valor = Number(e.target.value);
    if (valor < 0) {
      valor = 0;
    }

    setQuantidade(valor);
  };

  const excedeuEstoque = quantidade > estoque;
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h3>{nome}</h3>
      <p>Preço: R$ {preco}</p>
      <p>Estoque: {estoque}</p>

      <input
        type="number"
        value={quantidade}
        min="0"
        onChange={handleQuantidade}
      />

      <button
        disabled={quantidade === 0 || excedeuEstoque}
        onClick={() => alert("Produto comprado!")}
      >
        Comprar
      </button>

      {excedeuEstoque && (
        <p style={{ color: "red" }}>
          Quantidade solicitada maior que o estoque disponível.
        </p>
      )}
    </div>
  );
}

export default Produto;