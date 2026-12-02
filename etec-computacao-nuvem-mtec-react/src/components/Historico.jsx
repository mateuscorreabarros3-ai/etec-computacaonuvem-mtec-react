// Mostra os últimos CEPs buscados. Clicar em um busca de novo.
export default function Historico({ ceps, aoEscolher, aoLimpar }) {
  if (ceps.length === 0) return null // nada para mostrar

  return (
    <section className="historico" aria-labelledby="titulo-historico">
      <div className="historico-topo">
        <h2 id="titulo-historico">Buscas recentes</h2>
        <button type="button" className="link" onClick={aoLimpar}>
          Limpar
        </button>
      </div>

      <ul>
        {ceps.map((cep) => (
          <li key={cep}>
            <button type="button" className="chip" onClick={() => aoEscolher(cep)}>
              {cep}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
