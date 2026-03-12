import { useState } from "react";

function FormularioPassagens() {
  const [origem, setOrigem] = useState("");
  const [destino, setDestino] = useState("");
  const [quantidade, setQuantidade] = useState(1);
  const [resumo, setResumo] = useState(null);
  const qtd = Number(quantidade);
  const minimoInvalido = qtd <= 0;
  const limiteExcedido = qtd > 5;
  const comprar = (e) => {
    e.preventDefault();

    setResumo({
      origem,
      destino,
      quantidade: qtd
    });
  };

  return (
    <div>
      <h2>Compra de Passagens</h2>

      <form onSubmit={comprar}>
        <div>
          <label>Origem:</label><br />
          <input
            type="text"
            value={origem}
            onChange={(e) => setOrigem(e.target.value)}
          />
        </div>

        <div>
          <label>Destino:</label><br />
          <input
            type="text"
            value={destino}
            onChange={(e) => setDestino(e.target.value)}
          />
        </div>

        <div>
          <label>Quantidade de Passagens:</label><br />
          <input
            type="number"
            value={quantidade}
            onChange={(e) => setQuantidade(e.target.value)}
          />
        </div>

        {minimoInvalido && (
          <p style={{ color: "red" }}>
            O mínimo de passagens é 1
          </p>
        )}

        {limiteExcedido && (
          <p style={{ color: "red" }}>
            Limite de passagens excedido
          </p>
        )}

        <button type="submit" disabled={minimoInvalido || limiteExcedido}>
          Comprar
        </button>
      </form>

      {resumo && (
        <div style={{ marginTop: "20px" }}>
          <h3>Resumo da Compra</h3>
          <p><strong>Origem:</strong> {resumo.origem}</p>
          <p><strong>Destino:</strong> {resumo.destino}</p>
          <p><strong>Quantidade:</strong> {resumo.quantidade}</p>
        </div>
      )}
    </div>
  );
}

export default FormularioPassagens;