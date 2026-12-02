import { useEffect, useRef, useState } from 'react'
import FormularioCep from './components/FormularioCep.jsx'
import CartaoEndereco from './components/CartaoEndereco.jsx'
import Historico from './components/Historico.jsx'
import { buscarCep } from './services/viacep.js'
import './App.css'

const CHAVE_HISTORICO = 'consulta-cep:historico'
const MAXIMO_HISTORICO = 5

// Lê o histórico salvo no navegador (ou começa vazio)
function lerHistorico() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_HISTORICO))
    return Array.isArray(salvo) ? salvo : []
  } catch {
    return []
  }
}

export default function App() {
  // Estados: tudo o que, quando muda, faz a tela ser desenhada de novo
  const [cep, setCep] = useState('')
  const [endereco, setEndereco] = useState(null)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')
  const [historico, setHistorico] = useState(lerHistorico)

  // Guarda o número da busca mais recente, para ignorar respostas atrasadas
  const ultimaBusca = useRef(0)

  // Sempre que o histórico mudar, salva no navegador
  useEffect(() => {
    try {
      localStorage.setItem(CHAVE_HISTORICO, JSON.stringify(historico))
    } catch {
      // navegador sem armazenamento: segue sem salvar
    }
  }, [historico])

  async function consultar(valor) {
    const numeroDaBusca = ++ultimaBusca.current
    setCarregando(true)
    setErro('')
    setEndereco(null)

    try {
      const dados = await buscarCep(valor)
      if (numeroDaBusca !== ultimaBusca.current) return // chegou outra busca depois
      setEndereco(dados)
      setHistorico((atual) =>
        [dados.cep, ...atual.filter((item) => item !== dados.cep)].slice(0, MAXIMO_HISTORICO),
      )
    } catch (e) {
      if (numeroDaBusca !== ultimaBusca.current) return
      setErro(e.message)
    } finally {
      if (numeroDaBusca === ultimaBusca.current) setCarregando(false)
    }
  }

  function buscarDoHistorico(cepEscolhido) {
    setCep(cepEscolhido)
    consultar(cepEscolhido)
  }

  return (
    <>
      <header className="topo">
        <h1>📮 Consulta CEP</h1>
        <p>Descubra o endereço de qualquer CEP do Brasil.</p>
      </header>

      <main className="conteudo">
        <FormularioCep
          valor={cep}
          aoMudar={setCep}
          aoBuscar={consultar}
          carregando={carregando}
        />

        <div className="status" aria-live="polite">
          {carregando && <p className="carregando">Buscando endereço…</p>}
          {erro && <p className="mensagem-erro caixa-erro">⚠ {erro}</p>}
        </div>

        {endereco && <CartaoEndereco endereco={endereco} />}

        <Historico
          ceps={historico}
          aoEscolher={buscarDoHistorico}
          aoLimpar={() => setHistorico([])}
        />
      </main>

      <footer className="rodape">
        Dados fornecidos pela{' '}
        <a href="https://viacep.com.br/" target="_blank" rel="noreferrer">
          ViaCEP
        </a>
        .
      </footer>
    </>
  )
}
