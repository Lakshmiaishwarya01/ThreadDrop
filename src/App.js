import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Signup from './components/pages/auth/Signup';
import Login from './components/pages/auth/Login';
import Landing from './components/pages/landingPage/Landing'
import Footer from './components/common/Footer'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />  
        <Route path='/login' element={<Login/>}/> 
        <Route path='/signup' element={<Signup/>}/>  
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;
