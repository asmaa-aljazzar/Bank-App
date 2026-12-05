import DeleteBtn from "./DeleteBtn"

const Card = ({ account, onDelete }) => {
  return (
    <article className="space-y-2 rounded-xl border border-bank-border bg-white p-4 shadow-sm">
      <h3 className="font-bold text-bank-primary">{account.customerName}</h3>
      <p className="text-sm text-bank-muted">
        Account number: {account.accountNumber}
      </p>
      <p className="text-sm text-bank-muted">
        Account type: {account.accountType}
      </p>
      <DeleteBtn onDelete={() => onDelete(account.id)}/>
    </article>
  )
}

export default Card