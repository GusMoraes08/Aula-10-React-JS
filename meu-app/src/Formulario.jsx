import { useState } from "react";

function Formulario() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [idade, setIdade] = useState("");
  const [dados, setDados] = useState(null);
  const menorDeIdade = idade && idade < 18;
  const cadastrar = (e) => {
    e.preventDefault();
    setDados({
      nome: nome,
      email: email,
      idade: idade
    });
  };

  return (
    <div>
      <h2>Cadastro</h2>

      <form onSubmit={cadastrar}>
        <div>
          <label>Nome:</label><br />
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>

        <div>
          <label>Email:</label><br />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label>Idade:</label><br />
          <input
            type="number"
            value={idade}
            onChange={(e) => setIdade(e.target.value)}
          />
        </div>

        {menorDeIdade && (
          <p style={{ color: "red" }}>
            Você precisa ter 18 anos ou mais para se cadastrar.
          </p>
        )}

        <button type="submit" disabled={menorDeIdade}>
          Cadastrar
        </button>
      </form>

      {dados && (
        <div style={{ marginTop: "20px" }}>
          <h3>Dados Cadastrados</h3>
          <p><strong>Nome:</strong> {dados.nome}</p>
          <p><strong>Email:</strong> {dados.email}</p>
          <p><strong>Idade:</strong> {dados.idade}</p>
        </div>
      )}
    </div>
  );
}

export default Formulario;