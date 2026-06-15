import { Route, Routes } from "react-router"
import Header from "./components/Header"
import MainPage from "./pages/MainPage"
import LoginPage from "./pages/LoginPage"

function App() {

  return (
    <>
    <Header />

    <Routes>

      <Route path="/" element={<MainPage/>} />
      <Route path="/Login" element={<LoginPage/>} />

    </Routes>
    </>
  )
}

export default App
