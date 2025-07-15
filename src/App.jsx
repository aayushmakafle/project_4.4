
import './App.css'
import Dashboard from './dashboard.jsx'
import './styles.css'
import Header from './header.jsx'
import Footer from './footer.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Courses from "./courses.jsx";
import Admissions from './admissions.jsx'
import About from './about.jsx'
import Contact from './contact.jsx'

function App() {
  return (
    <BrowserRouter>
      <div className='mainContainer'>
        <Header />
        <Routes>
          <Route path="/" element={<Dashboard/>} />
           <Route path="/courses" element={<Courses/>} />
           <Route path="/admissions" element={<Admissions/>} />
           <Route path="/about" element={<About us/>} />
           <Route path="/contact" element={<Contact us />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
export default App;