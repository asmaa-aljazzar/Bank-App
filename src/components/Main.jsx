import { useEffect, useState } from 'react';
import Card from './Card'
import Form from './Form'

const initState = {
  accounts: [
    {
      id: 1,
      customerName: "Israa Othman",
      accountNumber: "123456",
      accountType: "Savings"
    },
    {
      id: 2,
      customerName: "Ahmad Zahran",
      accountNumber: "987654",
      accountType: "Student accounts"
    },
    {
      id: 3,
      customerName: "Asmaa Aljazzar",
      accountNumber: "123456",
      accountType: "Student accounts"
    },
    {
      id: 4,
      customerName: "Rama",
      accountNumber: "7654355",
      accountType: "Student accounts"
    }
  ]
}

const Main = () => {

  // When Add or Delete happened, the data will be saved in the localStorage immediately.
  useEffect (() => {
    localStorage.setItem ('bank-app-accounts', JSON.stringify(state.accounts))
  }, [state.accounts]);


  // Make the whole app remember the initState values
  const [state, setState] = useState(() => {
    const savedAccountes = localStorage.getItem ('bank-app-accounts');

    const accounts = savedAccountes === null
    ? initState.accounts
    : JSON.parse (savedAccountes);

    return {
      accounts,
      numberOfAccounts: accounts.length
    }
  });

  const handleDelete = (id) => {
    const reminingAccounts = state.accounts.filter(
      (account) => account.id !== id
    )

    setState({
      accounts: reminingAccounts,
      numberOfAccounts: reminingAccounts.length
    })
  }

  const handleAdd = (newAccount) => {
    const updatedAccounts = [...state.accounts, newAccount];

    setState({
      accounts: updatedAccounts,
      numberOfAccounts: updatedAccounts.length
    })
  }


  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
        <section className="order-2 lg:order-1">
          <h2 className="mb-4 text-xl font-semibold text-slate-900">
            Accounts: {state.numberOfAccounts}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {state.accounts.map((account) => (
              <Card account={account} onDelete={() => handleDelete(account.id)} />
            ))}
          </div>
        </section>

        <div className="order-1 lg:order-2">
          <Form onAdd={handleAdd}/>
        </div>
      </div>
    </main>
  )
}

export default Main