import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Header from './layouts/Header.tsx'
import Footer from './layouts/Footer.tsx'
import ChooseUser from "./pages/ChooseUser.tsx"
import RegisterUser from "./pages/RegisterUser.tsx"
import Login from "./pages/Login.tsx"
import Configurations from "./pages/Configurations.tsx"
import MyProducts from "./pages/MyProducts.tsx"
import AddProduct from "./pages/AddProduct.tsx"
import EditProduct from "./pages/EditProduct.tsx"
import ProductDetails from "./pages/ProductDetails.tsx"
import Chat from "./pages/Chat.tsx"
import Payment from "./pages/Payment.tsx"
import Codes from "./pages/Codes.tsx"
import Deliveries from "./pages/Deliveries.tsx"
import StarfieldDemo from "./pages/StarfieldDemo.tsx"
import MyOrders from "./pages/MyOrders.tsx"
import DashboardMetricas from "./pages/DashboardMetricas.tsx"

function App() {
  return (
    <>
    <Header />
        <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/chooseUser" element={<ChooseUser />}></Route>
            <Route path="/registerBuyer" element={<RegisterUser tipo="comprador"/>}></Route>
            <Route path="/registerDeliveryMan" element={<RegisterUser tipo="entregador"/>}></Route>
            <Route path="/login" element={<Login />}></Route>
            <Route path="/configurations" element={<Configurations />}></Route>
            <Route path="/products" element={<MyProducts />}></Route>
            <Route path="/addproduct" element={<AddProduct />}></Route>
            <Route path="/editproduct" element={<EditProduct />}></Route>
            <Route path="/productdetails" element={<ProductDetails />}></Route>
            <Route path="/chat" element={<Chat />}></Route>
            <Route path="/payment/:id" element={<Payment />}></Route>
            <Route path="/codes" element={<Codes />}></Route>
            <Route path="/deliveries" element={<Deliveries />}></Route>
            <Route path="/starfield-demo" element={<StarfieldDemo />}></Route>
            <Route path="/myOrders" element={<MyOrders />}></Route>
            <Route path="/dashboard" element={<DashboardMetricas />}></Route>
        </Routes>
    <Footer />
    </>
  )
}

export default App
