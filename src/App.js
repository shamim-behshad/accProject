import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './App.css';

import MainPage from './Components/MainPage/MainPgae';
import Login from './Components/LoginSystem/Login'; 
import SignUp from './Components/LoginSystem/SIgnup';
import PassRecovery from './Components/LoginSystem/PasswordRecovery'
import AccountingPage from './Components/Accounting/AccountingPage';
import AccountingVoucher from './Components/Accounting/AccountingVoucher';

function App() {
  return (
    // <Router>
    //   <Routes>
    //     <Route path="/" element={<MainPage />} />
    //     <Route path="/login" element={<Login />} />
    //     <Route path="/signup" element={<SignUp />} />
    //     <Route path="/passReset" element={<PassRecovery/>} />
    //   </Routes>
    // </Router>
    <AccountingVoucher />
  );
}

export default App;
