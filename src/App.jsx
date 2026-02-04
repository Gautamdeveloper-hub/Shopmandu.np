import { BrowserRouter } from "react-router-dom"
import AddRouter from "./routes/AddRouter"
import "./app.css"
const App = () => {
  return (
    <BrowserRouter>
      <AddRouter/>
    </BrowserRouter>
  )
}
export default App;
