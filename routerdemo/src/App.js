import logo from './logo.svg';
import './App.css';
import Contact from './Contact'
import Home from './Home'
import About from './About'
import {BrowserRouter,Routes,Route} from 'react-router-dom' 
import {Link} from 'react-router-dom'
import Users from './Users'
import Books from './Books'

function App() {
  return (
    <BrowserRouter>
    <h1>Hello, i'm from App</h1>
    <ul>
      <Link to="/"><li>Home </li></Link>
      <Link to="/about"><li>About</li></Link>
      <Link to="/contact-us"><li>Contact</li></Link>
      <Link to="/user/1"><li>User 1</li></Link>
      <Link to="/user/2"><li>User 2</li></Link>
      <Link to="/Books/newBook"><li>NewBooks</li></Link>
      <Link to="/Books/oldBook"><li>OldBooks</li></Link>
    </ul>

    <Routes>
      <Route path="/" element={<Home/>}> </Route>
      <Route path="/about" element={<About/>}> </Route>
      <Route path="/contact-us" element={<Contact/>}> </Route>
      <Route path="/user/:id" element={<Users/>}> </Route>
      <Route path="/Books">
        <Route path="newbook" element={<h1>New Books Section</h1>}></Route>
        <Route path="oldbook" element={<h1>Old Books Section</h1>}></Route>
      </Route>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
