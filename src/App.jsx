import Titulo from "./components/Titulo"
import "./App.css"

function App() {

  const saludo = "Hola Mundo!";

  return (
    <main>
      <h1>Bienvenidos a React JS</h1>
      <h2>{saludo}</h2>
      <Titulo />
      <Titulo />
      <Titulo />
      <Titulo />
      <Titulo />
      <Titulo />
      <Titulo />
    </main>
  )
}

export default App
