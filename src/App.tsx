import "./App.css"
import { BasicSwapList } from "./components/Basic/basic"
import { MachineList } from "./components/Machine/MachineList/MachineList"
import { machinesMock } from "./mocks/machines.mock"

function App() {

  return (
    <>
      <MachineList machines={machinesMock}/>
      {/* <BasicSwapList /> */}
    </>
  )
}

export default App
