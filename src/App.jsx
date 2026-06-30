import './App.css'

// ====== EDITE AQUI OS DADOS DO SEU TCC ======
const dadosTCC = {
  instituicao: 'ITB-Brasílio Flores De Azevedo',
  curso: 'CURSO DE INFORMÁTICA',
  titulo: 'Eletrorecicla',
  tema: 'Descarte de lixo eletrônico',
  integrantes: [
    { nome: 'Pedro Félix' },
    { nome: 'Miguel Liberato' },
    { nome: 'Mike Silva' },
    { nome: 'Nyckollas' },
    { nome: 'Nicollas Santos' },
    { nome: 'Roberth Kaue' },
  ],
  turma: 'INF2GM',
  ano: new Date().getFullYear(),
}
// ============================================

function App() {
  return (
    <main className="cover">
      <div className="cover__spine" aria-hidden="true" />

      <div className="cover__seal" aria-hidden="true">
        <span>{dadosTCC.ano}</span>
      </div>

      <section className="cover__sheet">
        <p className="cover__eyebrow">Trabalho de Conclusão de Curso</p>
        <p className="cover__institution">{dadosTCC.instituicao}</p>
        <p className="cover__course">{dadosTCC.curso}</p>

        <div className="cover__rule" />

        <h1 className="cover__title">{dadosTCC.titulo}</h1>
        <p className="cover__theme">{dadosTCC.tema}</p>

        <div className="cover__rule cover__rule--thin" />

        <div className="cover__members">
          <p className="cover__members-label">Integrantes</p>
          <ul>
            {dadosTCC.integrantes.map((pessoa, index) => (
              <li key={index}>
                <span className="cover__member-name">{pessoa.nome}</span>
              </li>
            ))}
          </ul>
        </div>

        <footer className="cover__footer">
          <span>{dadosTCC.turma}</span>
          <span className="cover__dot">·</span>
          <span>{dadosTCC.ano}</span>
        </footer>
      </section>
    </main>
  )
}

export default App
