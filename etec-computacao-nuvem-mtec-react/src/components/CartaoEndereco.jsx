import { useState } from 'react'

// Mostra o endereço que veio da ViaCEP.
export default function CartaoEndereco({ endereco }) {
  const [copiado, setCopiado] = useState(false)

  const rua = [endereco.logradouro, endereco.complemento].filter(Boolean).join(', ')
  const enderecoCompleto = [
    rua,
    endereco.bairro,
    `${endereco.localidade} - ${endereco.uf}`,
    `CEP ${endereco.cep}`,
  ]
    .filter(Boolean)
    .join(', ')

  const linkMapa =
    'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(enderecoCompleto)

  // Lista de [rótulo, valor]; o filter tira os campos que vieram vazios
  const dados = [
    ['Logradouro', endereco.logradouro],
    ['Complemento', endereco.complemento],
    ['Bairro', endereco.bairro],
    ['Cidade', endereco.localidade],
    ['Estado', endereco.estado ? `${endereco.estado} (${endereco.uf})` : endereco.uf],
    ['DDD', endereco.ddd],
    ['Código IBGE', endereco.ibge],
  ].filter(([, valor]) => valor)

  async function copiar() {
    try {
      await navigator.clipboard.writeText(enderecoCompleto)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      setCopiado(false)
    }
  }

  return (
    <section className="cartao" aria-labelledby="titulo-endereco">
      <h2 id="titulo-endereco">📍 CEP {endereco.cep}</h2>

      {!endereco.logradouro && (
        <p className="aviso">
          Este é um CEP geral da cidade, por isso não tem rua nem bairro.
        </p>
      )}

      <dl className="dados">
        {dados.map(([rotulo, valor]) => (
          <div key={rotulo} className="dado">
            <dt>{rotulo}</dt>
            <dd>{valor}</dd>
          </div>
        ))}
      </dl>

      <div className="acoes">
        <button type="button" className="botao botao-secundario" onClick={copiar}>
          {copiado ? '✔ Copiado!' : '📋 Copiar endereço'}
        </button>
        <a className="botao botao-secundario" href={linkMapa} target="_blank" rel="noreferrer">
          🗺 Ver no mapa
        </a>
      </div>

      <p className="so-leitor" aria-live="polite">
        {copiado ? 'Endereço copiado' : ''}
      </p>
    </section>
  )
}
