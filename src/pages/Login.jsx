import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { z } from 'zod'

const schema = z.object({
  username: z.string().min(3,'Mínimo 3 caracteres'),
  password: z.string().min(4,'Mínimo 4 caracteres')
})

export default function Login(){
  const { login } = useAuth()
  const [form, setForm] = useState({username:'', password:''})
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')

  const onSubmit = (e)=>{
    e.preventDefault()
    setApiError('')
    const parsed = schema.safeParse(form)
    if(!parsed.success){
      const err = {}
      for(const issue of parsed.error.issues){ err[issue.path[0]] = issue.message }
      setErrors(err); return
    }
    try{
      login(form)
    }catch(err){
      setApiError(err.message)
    }
  }

  return (
    <form onSubmit={onSubmit} className="card" style={{maxWidth:420, margin:'30px auto'}}>
      <h2>Iniciar Sesión</h2>
      <div className="field">
        <label>Usuario</label>
        <input className="input" value={form.username} onChange={e=>setForm({...form, username:e.target.value})}/>
        {errors.username && <span className="error">{errors.username}</span>}
      </div>
      <div className="field">
        <label>Contraseña</label>
        <input type="password" className="input" value={form.password} onChange={e=>setForm({...form, password:e.target.value})}/>
        {errors.password && <span className="error">{errors.password}</span>}
      </div>
      {apiError && <div className="error">{apiError}</div>}
      <button className="btn primary">Entrar</button>
    </form>
  )
}
