
import './App.css';
import About from './About';
import Category from './Category';
import Login from './Login';
import Products from './Products';
import { Route, Routes } from 'react-router-dom';
import Header from './Header';
import User from './User';
import Account from './Account';
import Profile from './Profile';
import PrivateRoute from './PrivateRoute';
function App() {
  return (
    <div className="App">
      <Header/>
      <header className="App-header">
     <Routes>
         <Route  path="/about" element={<About/> } />
         <Route path="/category" element={<Category />} />
         <Route path="/login" element={<Login />} />
         <Route path="/products" element={
            <PrivateRoute isAuth={false}>
              <Products />
            </PrivateRoute>
          
          } />
        {/* outlet */}
           <Route path="/user" element={<User />} >
      
         <Route path="account" element={<Account />} />
         <Route path="profile" element={<Profile/>} />
      
          </Route>
        
        {/* outlet */}
        
    </Routes>
      </header>
    </div>
  );
}

export default App;
