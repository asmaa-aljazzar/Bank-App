import { useContext } from 'react';
import Card from './Card'
import BankContext from '../context/BankContext';
import api from "../../app"



const Main = () => {
  const { state, setState } = useContext(BankContext);

  const handleDelete = async (id) => {
    try {

      await api.delete(`/accounts/${id}`);

      const reminingAccounts = state.accounts.filter(
        (account) => account.id !== id
      )

      setState({
        accounts: reminingAccounts,
        numberOfAccounts: reminingAccounts.length
      })
    } catch (err) {
      console.error(err);
      alert("Failed to delete account");
    }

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
              <Card key={account.id} account={account} onDelete={() => handleDelete(account.id)} />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default Main