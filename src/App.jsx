import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import '../../vite-project/src/i18n';
import { useTranslation } from 'react-i18next';
import Header from '../src/Page/SharedComponent/Header/Header';
import Slider from './Page/Home/SliderContent/Slider';
import ServicesBlock from './Page/Home/ServicesBlock/ServicesBlock';
import Tariff from './Page/Home/Tariff/Tariff';
import AboutUs from './Page/About/AboutUs';
import Internet from './Page/Internet/Internet';
import Phone from './Page/Phone/Phone';
import PersonalAccount from './Page/PersonalAccount/personalAccount';
import Account from './Page/PersonalAccount/Account/Account';
import Footer from './Page/SharedComponent/Footer/Footer';
import FAQ from './Page/FAQ/FAQ';
import Recovery from './Page/PersonalAccount/Recovery/Recovery';
import Vacancy from './Page/Vacancy/Vacancy';

function App() {
    const { t } = useTranslation();

    return (
        <Router>
            <Routes>
                <Route
                    path="/"
                    element={
                        <>
                            <Header />
                            <Slider />
                            <ServicesBlock />
                            <Tariff />
                            <Footer />
                        </>
                    }
                />
                <Route
                    path="/about"
                    element={
                        <>
                            <Header />
                            <AboutUs />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/internet"
                    element={
                        <>
                            <Header />
                            <Internet />
                            <Footer />
                        </>
                    }
                />
                <Route
                    path="/phone"
                    element={
                        <>
                            <Header />
                            <Phone />
                            <Footer />
                        </>
                    }
                />
                <Route
                    path="/personalAccount"
                    element={
                        <>
                            <PersonalAccount />
                        </>
                    }
                />
                <Route
                    path="/account"
                    element={
                        <>
                            <Header />
                            <Account />
                            <Footer />
                        </>
                    }
                />
                <Route
                    path="/FAQ"
                    element={
                        <>
                            <Header />
                            <FAQ />
                            <Footer />
                        </>
                    }
                />
                <Route
                    path="/recovery"
                    element={
                        <>
                            <Recovery />
                        </>
                    }
                />
                <Route
                    path="/vacancy"
                    element={
                        <>
                            <Header />
                            <Vacancy />
                            <Footer />
                        </>
                    }
                />
            </Routes>
        </Router>
    );
}

export default App;
// https://dev-gang.ru/article/kak-dobavit-podderzhku-neskolkih-jazykov-v-reactjs-f9qkxmmga9/
