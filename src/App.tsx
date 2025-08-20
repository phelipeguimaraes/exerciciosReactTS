import { useEffect, useState } from 'react'
import './App.css'
import Input from './components/Input'

function App() {

  interface Venda {
    id: string;
    nome: string;
    preco: string;
    status: string
  }

  const [inicio, setInicio] = useState("")
  const [final, setFinal] = useState("")
  const [data, setData] = useState<Venda[] | null>(null)

  useEffect(() => {

    if(!inicio || !final) return

    fetch(`https://data.origamid.dev/vendas/?inicio=${inicio}&final=${final}`)
    .then((res) => res.json())
    .then((json) => setData(json))
    .catch((erro) => erro)
  }, [inicio, final])

  return (
    <>
    <Input value={inicio} setAction={setInicio} label="Data início" type="date"/>
    <Input value={final} setAction={setFinal} label='Data final' type='date'/>

    <p>Data início: {inicio}</p>
    <p>Data final: {final}</p>

    {data !== null && <ul>{data.map(d => <li key={d.id}>Nome: {d.nome} || Preço: {d.preco} || Status: {d.status}</li>)}</ul>}
    </>
  )
}

export default App

// Interface da API: https://data.origamid.dev/vendas/
// <!-- Essa API possui dados de hoje até 90 dias atrás -->

// 1 - Utilize a API: `https://data.origamid.dev/vendas/?inicio=${inicio}&final=${final}`
// 2 - Inicio/Final é uma string do tipo data YYYY-MM-DD (padrão de saída do input tipo date)
// 3 - Crie ou reutilize o componente Input.tsx (Label com Input) das aulas anteriores
// 4 - Crie 3 estados reativos em App.tsx: data, inicio, final
// 5 - Utilize o componente Input.tsx para modificar o estado de inicio/final
// 6 - Crie um efeito que ocorrerá toda vez que inicio/final mudar. Se existir inicio/final, faça o fetch da API e popule o estado de data com o resultado.
// 7 - Caso data seja diferente de null, mostre na tela o nome e o status de cada venda do período selecionado
