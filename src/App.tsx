import { Routes, Route, HashRouter } from "react-router-dom";
import ClientPage from "./Pages/Client Page/clientPage";
import HomePage from "./Pages/Home Page/homePage";
import LoginPage from "./Pages/Login Page/loginPage";
import './App.css'

function App() {

  return (
    <>
    <HashRouter>
      <Routes>
        <Route path="/ClientPage" element={<ClientPage/>}/>
        <Route path="/HomePage" element={<HomePage/>}/>
        <Route path="/" element={<LoginPage />} />
      </Routes>
    </HashRouter>
    </>
  );
}

export default App;
