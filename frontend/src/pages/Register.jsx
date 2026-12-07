import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';
export default function Register() {
 const [form,setForm]=useState({name:'',email:'',password:'',department:'CSE',cgpa:'',skills:''});const [error,setError]=useState('');const nav=useNavigate();
 async function submit(e){e.preventDefault();setError('');try{await api('/auth/register',{method:'POST',body:JSON.stringify({...form,cgpa:Number(form.cgpa),skills:form.skills.split(',').map(s=>s.trim()).filter(Boolean)})});nav('/login');}catch(err){setError(err.message);}}
 return <div className="card form-box p-4"><h2>Student Registration</h2>{error&&<div className="alert alert-danger">{error}</div>}
 <form onSubmit={submit}><label className="form-label">Full name</label><input className="form-control mb-2" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
 <label className="form-label">Email</label><input className="form-control mb-2" type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
 <label className="form-label">Password</label><input className="form-control mb-2" type="password" minLength="6" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
 <label className="form-label">Department</label><select className="form-select mb-2" value={form.department} onChange={e=>setForm({...form,department:e.target.value})}>{['CSE','IT','ECE','EEE','MECH','CIVIL'].map(d=><option key={d}>{d}</option>)}</select>
 <label className="form-label">CGPA (0-10)</label><input className="form-control mb-2" type="number" min="0" max="10" step="0.01" required value={form.cgpa} onChange={e=>setForm({...form,cgpa:e.target.value})}/>
 <label className="form-label">Skills (comma separated)</label><input className="form-control mb-3" placeholder="Java, React, SQL" value={form.skills} onChange={e=>setForm({...form,skills:e.target.value})}/>
 <button className="btn btn-primary w-100">Create Account</button></form><p className="mt-3 mb-0">Already registered? <Link to="/login">Login</Link></p></div>;
}
