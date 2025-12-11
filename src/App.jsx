
import './App.css'
import Home from './components/Home'
import Login from './components/Login'
import Products from './components/Products'
import ProductDetails from './components/ProductDetails'
import ProductList from './components/ProductList'
import SignUp from './components/SignUp'
import TodoApp from './components/TodoApp'
import {BrowserRouter as Router, Routes,Route, Link } from "react-router-dom"
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import NavBar from './components/NavBar'
import NotFound from './components/NotFound'

function App() {

let user = "Sowmiya"
  return (
     
      <Router>
      <NavBar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
           <Route path="/login/:newUser" element={<Login />}/>
            
           <Route path="/products" element={<Products/>}> 
              <Route index element={<ProductList/>}/>
              <Route  path="list" element={ <ProductList/>}/>
              <Route  path="details" element={ <ProductDetails/>}/>
           </Route>

           <Route path="/signup" element={<SignUp/>}/>
           <Route path="/todo" element={<TodoApp/>}/>
           <Route path="*" element={ <NotFound/>}></Route>  // if not page found we use this universal selector
        </Routes>
       </Router>
    
  )
}

export default App