import { Link } from 'react-router-dom'
export default function NotFound(){
  return (
    <div style={{textAlign:'center', margin:'60px 0'}}>
      <h2>404</h2>
      <p>No encontramos lo que buscas.</p>
      <Link to="/" className="btn primary">Ir al inicio</Link>
    </div>
  )
}
