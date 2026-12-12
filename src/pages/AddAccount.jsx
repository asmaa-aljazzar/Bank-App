import Header from '../components/Header'
import Footer from '../components/Footer'
import Form from '../components/Form';
import { useContext } from 'react';
import BankContext from '../context/BankContext';
import api from '../../app';

function AddAccount() {
  const { state, setState } = useContext(BankContext);
  const onAdd = async (newAccount) => {
    try {

      await api.post("/accounts", newAccount);
      const updatedAccounts = [...state.accounts, newAccount];

      setState({
        accounts: updatedAccounts,
        numberOfAccounts: updatedAccounts.length
      })
    } catch (err) {
      console.error(err);
      alert("Cannot add a new account")
    }

  }
  return (
    <div>
      <Header />
      <div className="order-1 lg:order-2">
        <Form onAdd={onAdd} />
      </div>
      <Footer />
    </div>
  )
}

export default AddAccount

