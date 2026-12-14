import { useState, } from 'react'
import { useNavigate } from 'react-router-dom';

const Form = ({ onAdd }) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false)
  const [accountType, setAccountType] = useState('')

  const fieldClass =
    'w-full rounded-md border border-bank-border bg-white px-3 py-2 text-slate-900 focus-visible:outline-2 focus-visible:outline-bank-primary'

  const optionClass =
    'w-full rounded-md px-3 py-2 text-left text-sm text-slate-900 hover:bg-bank-surface focus-visible:outline-2 focus-visible:outline-bank-primary'

  const onToggleAccountTypes = () => {
    setIsOpen((wasOpen) => !wasOpen)
  }

  const onSelectAccountType = (type) => {
    setAccountType(type)
    setIsOpen(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!accountType) {
      alert('Please select an account type.');
      return
    }

    const form = event.currentTarget;
    const fields = new FormData(form);

    onAdd({
      id: crypto.randomUUID(),
      customerName: fields.get('customerName').trim(),
      accountNumber: fields.get('accountNumber'),
      accountType
    })

    form.reset();
    setAccountType('');
    
    navigate ("/");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-bank-border bg-bank-surface p-4">
      <h2 className="text-lg font-semibold text-slate-900">Add an account</h2>

      <div className="space-y-1">
        <label htmlFor="customer-name" className="block text-sm font-medium">
          Customer name
        </label>
        <input
          id="customer-name"
          name="customerName"
          type="text"
          className={fieldClass}
          required
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="account-number" className="block text-sm font-medium">
          Account number
        </label>
        <input
          id="account-number"
          name="accountNumber"
          type="text"
          inputMode="numeric"
          pattern="[0-9]+"
          className={fieldClass}
          required
        />
      </div>

      <div className="space-y-1">
        <label
          id="account-type-label"
          htmlFor="account-type"
          className="block text-sm font-medium"
        >
          Account type
        </label>

        <div className="relative">
          <button
            id="account-type"
            type="button"
            aria-labelledby="account-type-label account-type-value"
            aria-expanded={isOpen}
            aria-controls="account-type-options"
            onClick={onToggleAccountTypes}
            className={`${fieldClass} flex items-center justify-between gap-3 text-left text-sm`}
          >
            <span id="account-type-value">
              {accountType || 'Select an account type'}
            </span>
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rotate-45 border-b-2 border-r-2 border-bank-muted"
            />
          </button>

          <ul
            id="account-type-options"
            hidden={!isOpen}
            className="absolute inset-x-0 top-full z-10 list-none rounded-lg border border-bank-border bg-white p-1 shadow-lg"
          >
            <li>
              <button
                type="button"
                onClick={() => onSelectAccountType('Savings')}
                className={optionClass}
              >
                Savings
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectAccountType('Student accounts')}
                className={optionClass}
              >
                Student accounts
              </button>
            </li>
          </ul>

          <input type="hidden" name="accountType" value={accountType} />
        </div>
      </div>

      <button
        type="submit"
        className="w-full rounded-md bg-bank-primary px-4 py-2 text-sm font-semibold text-white hover:brightness-90"
      >
        Add account
      </button>
    </form>
  )
}

export default Form