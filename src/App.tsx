import { Routes, Route, HashRouter } from "react-router-dom";
import { useState } from "react";
import ClientPage from "./Pages/Client Page/clientPage";
import HomePage from "./Pages/Home Page/homePage";
import LoginPage from "./Pages/Login Page/loginPage";
import './App.css'
import { Client } from './Interfaces';

function App() {

  const [clients, setClients] = useState<Client[]>([
    {
      id: 1,
      name: "SkyZone Trampoline Park",
      description: "Sky Zone is the leading creator and operator of indoor trampoline parks, featuring wall-to-wall aerial attractions, dodgeball courts, and ninja warrior courses across 300+ global locations.",
      loanAmount: "$550,000",
      creditScore: "730",
      documents: [],
    }, {
      id: 2,
      name: "Urban Air",
      description: "Urban Air is the leading creator and operator of indoor trampoline parks, featuring wall-to-wall aerial attractions, dodgeball courts, and ninja warrior courses across 300+ global locations.",
      loanAmount: "$100,000",
      creditScore: "810",
      documents: [],
    },
  ]);

  return (
    <HashRouter>
      <Routes>

        <Route 
          path="/client/:id" 
          element={
            <ClientPage   
            />
          } 
        />

        <Route 
          path="/HomePage" 
          element={
            <HomePage 
              clients={clients} 
              setClients={setClients} 
            />
          } 
        />

        <Route path="/" element={<LoginPage />} />

      </Routes>
    </HashRouter>
  );
}

export default App;