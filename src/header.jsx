import './styles.css'
function Header() {
    return (
        <header>
            <div className="title">Shikshyalaya College</div>
            <nav className="menu">
                <a href='/'>Home</a>
                <a href='/about'>About</a>
                <a href='/courses'>Courses</a>
                <a href='/admissions'>Admissions</a>
                <a href='/contact'>Contact </a>
            </nav>
            <div class="logout">
                <button>Logout</button>
            </div>
        </header>
    )
}
export default Header;