import { useEffect, useState } from 'react';
import Card from './Card'
import Form from './Form'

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

const Main = () => {
  // Make the whole app remember the initState values
  const [state, setState] = useState(() => {
    const savedAccountes = localStorage.getItem('bank-app-accounts');

    const accounts = savedAccountes === null
      ? initState.accounts
      : JSON.parse(savedAccountes);

    return {
      accounts,
      numberOfAccounts: accounts.length
    }
  });

  // When Add or Delete happened, the data will be saved in the localStorage immediately.
  useEffect(() => {
    localStorage.setItem('bank-app-accounts', JSON.stringify(state.accounts))
  }, [state.accounts]);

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
            {state.accounts.toReversed().map((account) => (
              <Card account={account} onDelete={() => handleDelete(account.id)} />
            ))}
          </div>
        </section>

        <div className="order-1 lg:order-2">
          <Form onAdd={handleAdd} />
        </div>
      </div>
    </main>
  )
}

export default Main