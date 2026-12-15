import { useState } from 'react'

const FAIXAS_IMC = [
  { faixa: 'Menor que 18,5', classificacao: 'Abaixo do peso' },
  { faixa: '18,5 – 24,9', classificacao: 'Peso normal' },
  { faixa: '25,0 – 29,9', classificacao: 'Sobrepeso' },
  { faixa: '30,0 – 34,9', classificacao: 'Obesidade grau I' },
  { faixa: '35,0 – 39,9', classificacao: 'Obesidade grau II' },
  { faixa: 'Maior ou igual a 40,0', classificacao: 'Obesidade grau III' },
]

function classificarIMC(imc) {
  if (imc < 18.5) return 'Abaixo do peso'
  if (imc < 25) return 'Peso normal'
  if (imc < 30) return 'Sobrepeso'
  if (imc < 35) return 'Obesidade grau I'
  if (imc < 40) return 'Obesidade grau II'
  return 'Obesidade grau III'
}

export default function App() {
  const [alturaCm, setAlturaCm] = useState('')
  const [peso, setPeso] = useState('')
  const [resultadoCalculado, setResultadoCalculado] = useState(null)
  const [erro, setErro] = useState('')

  function handleCalcular(e) {
    e.preventDefault()

    const alturaNum = Number(String(alturaCm).trim().replace(',', '.'))
    const pesoNum = Number(String(peso).trim().replace(',', '.'))

    if (
      !alturaNum ||
      !pesoNum ||
      Number.isNaN(alturaNum) ||
      Number.isNaN(pesoNum) ||
      alturaNum <= 0 ||
      pesoNum <= 0
    ) {
      setErro('Preencha altura (cm) e peso válidos maiores que zero.')
      setResultadoCalculado(null)
      return
    }

    const alturaMetros = alturaNum / 100
    const imc = pesoNum / (alturaMetros * alturaMetros)
    const classificacao = classificarIMC(imc)

    setErro('')
    setResultadoCalculado({
      imcFormatado: imc.toFixed(2),
      classificacao,
    })
  }

  function handleRefazer() {
    setAlturaCm('')
    setPeso('')
    setResultadoCalculado(null)
    setErro('')
  }

  return (
    <main
      style={{
        maxWidth: '520px',
        margin: '40px auto',
        padding: '24px',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <h1>Calculadora de IMC</h1>

      <form
        onSubmit={handleCalcular}
        style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
      >
        <div>
          <label htmlFor="altura">Altura (cm): </label>
          <input
            id="altura"
            type="text"
            inputMode="numeric"
            placeholder="ex: 170"
            value={alturaCm}
            onChange={(e) => setAlturaCm(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="peso">Peso em kg (ex.: 70): </label>
          <input
            id="peso"
            type="text"
            inputMode="decimal"
            placeholder="ex: 70"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
          />
        </div>

        <button type="submit" style={{ padding: '10px 16px', cursor: 'pointer' }}>
          Calcular
        </button>
      </form>

      {erro && <p style={{ color: '#ff6b6b', marginTop: '12px' }}>{erro}</p>}

      {resultadoCalculado && (
        <>
          <section style={{ marginTop: '24px' }}>
            <div
              role="status"
              style={{
                display: 'inline-block',
                backgroundColor: '#ffffff',
                color: '#111111',
                border: '2px solid #d1d5db',
                borderRadius: '8px',
                padding: '12px 18px',
                fontWeight: '600',
              }}
            >
              IMC: {resultadoCalculado.imcFormatado} — Classificação:{' '}
              {resultadoCalculado.classificacao}
            </div>
          </section>

          <section style={{ marginTop: '24px' }}>
            <h2>Tabela de Classificação (IMC)</h2>
            <table
              border="1"
              cellPadding="8"
              cellSpacing="0"
              style={{ width: '100%', borderCollapse: 'collapse' }}
            >
              <thead>
                <tr>
                  <th>IMC</th>
                  <th>Classificação</th>
                </tr>
              </thead>
              <tbody>
                {FAIXAS_IMC.map((item) => {
                  const ativa = item.classificacao === resultadoCalculado.classificacao
                  return (
                    <tr
                      key={item.classificacao}
                      style={
                        ativa
                          ? {
                              backgroundColor: '#ffffff',
                              color: '#111111',
                              fontWeight: 'bold',
                            }
                          : undefined
                      }
                    >
                      <td>{item.faixa}</td>
                      <td>{item.classificacao}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </section>

          <div style={{ marginTop: '20px' }}>
            <button
              type="button"
              onClick={handleRefazer}
              style={{ padding: '10px 16px', cursor: 'pointer' }}
            >
              Refazer
            </button>
          </div>
        </>
      )}
    </main>
  )
}