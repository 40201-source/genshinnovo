import {useState} from 'react'
import './App.css'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  <main>
    <section id='window' className="window">
  <div className="nome">
    <span>ivyoliveira.exe</span>
  </div>

  <div className="content">
    Genshin builds  ୭ ˚. ₍ᐢ. .ᐢ₎ ₊˚⊹♡
  </div>
</section>
<section className= 'Varesa'>
  <div className="b1">
    <span>Varesa build - overload </span>
  </div>
</section>
<input type="text" className="campo" placeholder="Pesquisar... ⌕" />
  </main>
    </>
  )
}