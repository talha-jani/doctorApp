import React from "react"
import { BrowserRouter } from "react-router-dom"
// import LoginPage from "./components/pages/loginPage"
import AppRoutes from "./routes/appRoutes"
function App() {
 

  return (
  
     <BrowserRouter>
     <AppRoutes/>
     </BrowserRouter>
  )
}

export default App
