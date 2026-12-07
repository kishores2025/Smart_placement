import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { api } from '../api';
import { setCredentials } from '../store';
export default function Login() {
  const [form,setForm]=useState({email:'',password:''}); const [error,setError]=useState('');
  const dispatch=useDispatch(); const navigate=useNavigate();
  async function submit(e){e.preventDefault();setError('');try{const data=await api('/auth/login',{method:'POST',body:JSON.stringify(form)});dispatch(setCredentials(data));navigate(data.user.role==='admin'?'/admin':'/drives');}catch(err){setError(err.message);}}
  return <div className="card form-box p-4"><h2>Login</h2><p className="text-muted">Sign in to your account.</p>{error&&<div className="alert alert-danger">{error}</div>}
    <form onSubmit={submit}><label className="form-label">Email</label><input className="form-control mb-3" type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
    <label className="form-label">Password</label><input className="form-control mb-3" type="password" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
    <button className="btn btn-primary w-100">Login</button></form><p className="mt-3 mb-0">New user? <Link to="/register">Register</Link></p>
    <div className="small text-muted mt-3">Demo admin: admin@college.com / Admin@123</div>
  </div>;
}
