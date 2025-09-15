import "./App.css"
import { GenericForm } from "./components/generic-form"
import { ReactQueryProvider } from "./lib/react-query/provider"

function App() {

  return (
    <ReactQueryProvider>
      <GenericForm />
    </ReactQueryProvider>
  )
}

export default App
