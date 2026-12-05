import Footer from "../components/Footer"
import Header from "../components/Header"
import Main from "../components/Main"

const Home = ({ userName }) => {
    return (
        <div className="flex min-h-screen flex-col">
            <Header userName={userName} />
            <Main />
            <Footer />
        </div>
    )
}

export default Home
