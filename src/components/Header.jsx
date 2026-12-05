const Header = ({ userName }) => {
    return (
        <header className="bg-bank-primary px-6 py-4 text-white">
            <nav>
                <ul className="flex list-none items-center gap-9">
                    <li className="font-bold">BANKAK</li>
                    <li>
                        <a href="/" className="hover:underline">
                            Home
                        </a>
                    </li>
                    <li className="ms-[70%]">
                        Welcome Back {userName}
                    </li>
                </ul>
            </nav>
        </header>
    )
}

export default Header