import './footer.css';

function Footer() {
    return (
        <div className='footer'>
            <a href="Privacy_Policy_acsonus.pdf">Data Privacy</a>&nbsp;|&nbsp;
            <a href="Terms_of_Use_for_acsonus.pdf">Terms of Service</a>
            <p>Acsonus &copy; {new Date().getFullYear()}</p>
        </div>
    );
}

export default Footer;