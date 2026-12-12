import { Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import AddAccount from './pages/AddAccount';
import Home from './pages/Home'
import BankContext from './context/BankContext';
import api from '../app.js'

function App() {

  const [state, setState] = useState({
    accounts: [],
    numberOfAccounts: 0
  });

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const response = await api.get("/accounts");

        const accountsList = response?.data ? response.data : [];
        
        setState ({
          accounts: accountsList,
          numberOfAccounts: accountsList.length
        })
        
      } catch (err) {
        alert(err)
        setState ({
          accounts: [],
          numberOfAccounts: 0
        })
      }
    }

    fetchAccounts ();

  }, []);


  return (
    <>
      <BankContext.Provider value={{ state, setState }}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/add-account' element={<AddAccount />} />
        </Routes>
      </BankContext.Provider>
    </>
  )
}

export default App
