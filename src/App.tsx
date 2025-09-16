import "./App.css"
import { ProductionForm } from "./components/generic-form/ProductionForm"
import { ReactQueryProvider } from "./lib/react-query/provider"

function App() {

  return (
    <ReactQueryProvider>
      <ProductionForm />
    </ReactQueryProvider>
  )
}

export default App
