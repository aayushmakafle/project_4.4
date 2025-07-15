import './styles.css'
function Header() {
    return (
        <header>
            <div class="title">Shikshyalaya College</div>
            <nav class="menu">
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