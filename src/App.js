import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './App.css';

import MainPage from './Components/MainPage/MainPgae'; // Ensure the path is correct
import Login from './Components/LoginSystem/Login'; // Ensure the path is correct
import SignUp from './Components/LoginSystem/SIgnup';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </Router>
  );
}

export default App;
