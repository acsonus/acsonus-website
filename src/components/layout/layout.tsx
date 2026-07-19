import Footer from "../footer/footer";
import Header from "../header/header";


function Layout({ children }) {
    return (
        <div>
            <Header />
            {children}
            <Footer />
        </div>
    );
}
export default Layout;