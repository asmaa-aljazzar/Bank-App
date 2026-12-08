import { Link } from "react-router-dom"

const Header = () => {
    return (
        <header className="bg-bank-primary px-6 py-4 text-white">
            <nav>
                <ul className="flex list-none items-center gap-9">
                    <li className="font-bold">BANKAK</li>
                    <li>
                        <Link to="/" className="hover:underline mx-5">
                            Home
                        </Link>
                        <Link to="/add-account" className="hover:underline">
                            Add Account
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}

export default Header