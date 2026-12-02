// Funções que conversam com a API ViaCEP (https://viacep.com.br)
// Ficam separadas dos componentes para o código React ficar mais limpo.

const URL_BASE = 'https://viacep.com.br/ws'

// Mantém só os números e no máximo 8 dígitos. Ex.: "01310-100" -> "01310100"
export function limparCep(texto) {
  return texto.replace(/\D/g, '').slice(0, 8)
}

// Coloca o hífen enquanto a pessoa digita. Ex.: "01310100" -> "01310-100"
export function formatarCep(texto) {
  const digitos = limparCep(texto)
  if (digitos.length <= 5) return digitos
  return `${digitos.slice(0, 5)}-${digitos.slice(5)}`
}

// Devolve '' se o CEP estiver certo, ou a mensagem de erro.
export function validarCep(texto) {
  const digitos = limparCep(texto)
  if (!digitos) return 'Digite um CEP.'
  if (digitos.length !== 8) return 'O CEP precisa ter 8 números. Exemplo: 01310-100'
  return ''
}

// Busca o endereço na ViaCEP. Devolve os dados ou lança um erro com
// uma mensagem pronta para mostrar na tela.
export async function buscarCep(cep) {
  let resposta
  try {
    resposta = await fetch(`${URL_BASE}/${limparCep(cep)}/json/`)
  } catch {
    // fetch só falha assim quando não há conexão
    throw new Error('Sem conexão com a internet. Confira a rede e tente de novo.')
  }

  if (!resposta.ok) {
    throw new Error('Não foi possível consultar o CEP agora. Tente de novo em instantes.')
  }

  const dados = await resposta.json()

  // Quando o CEP não existe, a ViaCEP responde { "erro": true }
  if (dados.erro) {
    throw new Error('CEP não encontrado. Confira os números e tente de novo.')
  }

  return dados
}
