import NavBar from "./Components/NavBar";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import AboutUs from "./Pages/AboutUs";
import Typography from "./Pages/Typography";
import Contacts from "./Pages/Contacts";
import Registration from "./Pages/Registration";
import Login from "./Pages/Login";
import { Route, Routes } from "react-router-dom";
import Cart from "./Pages/Cart";


function App() {
  return (
    <>
    <NavBar/>

    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/aboutus' element={<AboutUs/>} />
      <Route path='/typography' element={<Typography/>} />
      <Route path='/contacts' element={<Contacts/>} />
      <Route path="/registration" element={<Registration/>} />
      <Route path="/logIn" element={<Login/>}/>
      <Route path="/cart" element={<Cart/>}/>
    </Routes>

    <Footer/>
    </>
  );
}
export default App;
