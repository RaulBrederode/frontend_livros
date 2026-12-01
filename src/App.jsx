import { useState } from 'react'
import './App.css'

function App() {
  // Estado: livros recebidos da API, indicador de carregamento e mensagem de erro.
  // Quando o estado muda, o React renderiza a tela novamente.
  const [livros, setLivros] = useState([])
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState(null)

  // Função associada ao clique do botão (onClick).
  // A consulta só acontece aqui, nunca ao carregar a página.
  async function buscarLivros() {
    setCarregando(true)
    setErro(null)
    setLivros([])

    try {
      // Requisição GET. O proxy do Vite encaminha /api/livros para
      // http://127.0.0.1:5000/livros (veja vite.config.js).
      const resposta = await fetch('/api/livros')

      // Verifica se a resposta HTTP foi bem-sucedida (status 200-299).
      if (!resposta.ok) {
        throw new Error(`Erro HTTP ${resposta.status}`)
      }

      // Converte o corpo da resposta de JSON para objeto JavaScript.
      const dados = await resposta.json()

      // Guarda os livros no estado do componente.
      setLivros(dados.livros)
    } catch (e) {
      setErro('Não foi possível buscar os livros. Verifique se a API está disponível.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="app">
      <h1>Catálogo de Livros</h1>

      <button onClick={buscarLivros} disabled={carregando}>
        Buscar Livros
      </button>

      {/* Área de mensagens */}
      {carregando && <p className="mensagem">Carregando livros...</p>}
      {erro && <p className="mensagem erro">{erro}</p>}

      {/* Área de exibição dos livros: map() percorre a lista e gera um item por livro.
          A key (o id do livro) ajuda o React a identificar cada item da lista. */}
      <div className="lista">
        {livros.map((livro) => (
          <div className="livro" key={livro.id}>
            <p><strong>ID:</strong> {livro.id}</p>
            <p><strong>Título:</strong> {livro.titulo}</p>
            <p><strong>Autor:</strong> {livro.autor}</p>
            <p><strong>Ano:</strong> {livro.ano}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App