import HeaderInfo from "./components/HeaderInfo/HeaderInfo";
import PromoBanner from "./components/PromoBanner/PromoBanner";
import SignUpForm from "./components/SignUpForm/SignUpForm";
import "./App.css";

function App() {
    return(
        <div className="app-container">
            <main className="main-content">
                <HeaderInfo />
                <div className="form-container">
                    <PromoBanner />
                    <SignUpForm />
                </div>
            </main>
        </div>
    );
}

export default App;