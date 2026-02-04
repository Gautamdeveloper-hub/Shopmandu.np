import Header from "../components/Header";
import AboutUs from "../pages/AboutUs";
import Home from "../pages/Home";
import Notfound from "../pages/Notfound";
import Contact from "../pages/Contact";
import Cart from "../pages/Cart";
import Shop from "../pages/Shop";
import Offers from "../pages/Cart";
import { Route, Routes } from "react-router-dom";
import Login from "../Auth/Login";
const AddRouter = () => {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="*" element={<Notfound />} />
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/login" element={<Login/>}  />
      </Routes>

    </div>
  );
};

export default AddRouter;
