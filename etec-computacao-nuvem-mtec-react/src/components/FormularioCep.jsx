import { useState } from 'react'
import { formatarCep, validarCep } from '../services/viacep.js'

// Campo de CEP + botão Buscar.
// O valor do campo fica no App (props "valor" e "aoMudar"), assim o
// histórico também consegue preencher o campo.
export default function FormularioCep({ valor, aoMudar, aoBuscar, carregando }) {
  const [erroCampo, setErroCampo] = useState('')

  function enviar(evento) {
    evento.preventDefault() // impede a página de recarregar
    const mensagem = validarCep(valor)
    setErroCampo(mensagem)
    if (!mensagem) aoBuscar(valor)
  }

  function mudar(evento) {
    aoMudar(formatarCep(evento.target.value))
    if (erroCampo) setErroCampo('')
  }

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <label htmlFor="cep">Digite o CEP</label>
      <p id="ajuda-cep" className="ajuda">Somente números. Exemplo: 01310-100</p>

      <div className="linha-busca">
        <input
          id="cep"
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          placeholder="00000-000"
          maxLength={9}
          value={valor}
          onChange={mudar}
          aria-invalid={erroCampo ? 'true' : 'false'}
          aria-describedby={erroCampo ? 'ajuda-cep erro-cep' : 'ajuda-cep'}
        />
        <button type="submit" className="botao" disabled={carregando}>
          {carregando ? 'Buscando…' : 'Buscar'}
        </button>
      </div>

      {erroCampo && (
        <p id="erro-cep" className="mensagem-erro">
          ⚠ {erroCampo}
        </p>
      )}
    </form>
  )
}
