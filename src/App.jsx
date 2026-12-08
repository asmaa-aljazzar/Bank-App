import { Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import AddAccount from './pages/AddAccount';
import Home from './pages/Home'
import AccountsContext from './context/AccountsContext';

const initState = {
  accounts: [
    { id: 1, customerName: "Israa Othman", accountNumber: "123456", accountType: "Savings" },
    { id: 2, customerName: "Ahmad Zahran", accountNumber: "987654", accountType: "Student accounts" },
    { id: "test-01", customerName: "Lina Test", accountNumber: "990001", accountType: "Savings" },
    { id: "test-02", customerName: "Omar Test", accountNumber: "990002", accountType: "Student accounts" },
    { id: "test-03", customerName: "Nour Test", accountNumber: "990003", accountType: "Savings" },
    { id: "test-04", customerName: "Zaid Test", accountNumber: "990004", accountType: "Student accounts" },
    { id: "test-05", customerName: "Sara Test", accountNumber: "990005", accountType: "Savings" },
    { id: "test-06", customerName: "Yazan Test", accountNumber: "990006", accountType: "Student accounts" },
    { id: "test-07", customerName: "Hala Test", accountNumber: "990007", accountType: "Savings" },
    { id: "test-08", customerName: "Sami Test", accountNumber: "990008", accountType: "Student accounts" },
    { id: "test-09", customerName: "Dana Test", accountNumber: "990009", accountType: "Savings" },
    { id: "test-10", customerName: "Kareem Test", accountNumber: "990010", accountType: "Student accounts" },
    { id: "test-11", customerName: "Farah Test", accountNumber: "990011", accountType: "Savings" },
    { id: "test-12", customerName: "Ali Test", accountNumber: "990012", accountType: "Student accounts" },
    { id: "test-13", customerName: "Maya Test", accountNumber: "990013", accountType: "Savings" },
    { id: "test-14", customerName: "Adam Test", accountNumber: "990014", accountType: "Student accounts" },
    { id: "test-15", customerName: "Leen Test", accountNumber: "990015", accountType: "Savings" },
    { id: "test-16", customerName: "Tareq Test", accountNumber: "990016", accountType: "Student accounts" },
    { id: "test-17", customerName: "Salma Test", accountNumber: "990017", accountType: "Savings" },
    { id: "test-18", customerName: "Laith Test", accountNumber: "990018", accountType: "Student accounts" },
    { id: "test-19", customerName: "Aya Test", accountNumber: "990019", accountType: "Savings" },
    { id: "test-20", customerName: "Rami Test", accountNumber: "990020", accountType: "Student accounts" },

  ]
}


function App() {
    const accounts = () => {
      const savedAccountes = localStorage.getItem('bank-app-accounts');
  
      const accounts = savedAccountes === null
        ? initState.accounts
        : JSON.parse(savedAccountes);
  
      return {
        accounts,
        numberOfAccounts: accounts.length
      }}
      
  const [state, setState] = useState(accounts);

  return (
    <>
      <AccountsContext.Provider value={{state, setState}}>
    <Routes>
      <Route path='/' element={<Home/>}/>

      <Route path='/add-account' element={<AddAccount/>}/>
    </Routes>
      </AccountsContext.Provider>
    </>
  )
}

export default App
