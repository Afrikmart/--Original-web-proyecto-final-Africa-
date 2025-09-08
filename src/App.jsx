import { Routes, Route, Link, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import Product from './pages/Product'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import NotFound from './pages/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import CartDrawer from './components/CartDrawer'
import { useCart } from './context/CartContext'
import { useAuth } from './context/AuthContext'

export default function App(){
  const { open, toggle } = useCart()
  const { user, logout } = useAuth()
  return (
    <div>
      <header>
        <div className="container row" style={{alignItems:'center', justifyContent:'space-between', padding:'12px 0'}}>
          <div className="row" style={{alignItems:'center'}}>
            <Link to="/" className="row" style={{alignItems:'center', gap:10}}>
              <span style={{fontWeight:800}}>África Shop Plus</span>
              <span className="badge">React + Vite</span>
            </Link>
          </div>
          <nav className="row" style={{alignItems:'center'}}>
            <NavLink to="/" className="btn ghost">Inicio</NavLink>
            <NavLink to="/dashboard" className="btn ghost">Dashboard</NavLink>
            {user ? (
              <button className="btn danger" onClick={logout}>Salir ({user.username})</button>
            ) : (
              <NavLink to="/login" className="btn primary">Ingresar</NavLink>
            )}
            <button className="btn" onClick={toggle}>🛒 Carrito</button>
          </nav>
        </div>
      </header>
      <main className="container" style={{padding:'20px 0 0'}}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <CartDrawer open={open} onClose={toggle} />
      <footer>
        <div className="container row" style={{justifyContent:'space-between'}}>
          <div>© {new Date().getFullYear()} África Shop Plus</div>
          <div className="row">
            <a className="badge" href="https://www.instagram.com/africa_mtz/" target="_blank">Instagram</a>
            <a className="badge" href="https://www.facebook.com/africa.martinez.183000/" target="_blank">Facebook</a>
            <span className="badge">Tel: 9711269265</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
