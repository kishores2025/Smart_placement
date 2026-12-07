import React,{useEffect,useState} from 'react';
import {api} from '../api';
export default function Drives(){
 const [drives,setDrives]=useState([]);const [error,setError]=useState('');const [message,setMessage]=useState('');
 async function load(){try{setDrives(await api('/drives'));}catch(e){setError(e.message);}}
 useEffect(()=>{load();},[]);
 async function apply(id){setMessage('');try{const r=await api(`/applications/${id}`,{method:'POST'});setMessage(r.message||'Application submitted');}catch(e){setMessage(e.message);}}
 return <><h2>Placement Drives</h2><p className="text-muted">Check company requirements before applying.</p>{error&&<div className="alert alert-danger">{error}</div>}{message&&<div className="alert alert-info">{message}</div>}
 <div className="row g-3">{drives.map(d=><div className="col-md-6" key={d._id}><div className="card p-3 h-100"><div className="d-flex justify-content-between"><h5>{d.company}</h5><span className="badge text-bg-primary">{d.status}</span></div><h6>{d.role}</h6><p>{d.description}</p><p className="small mb-1">Eligible departments: {d.departments.join(', ')}</p><p className="small mb-1">Minimum CGPA: {d.minCgpa} · Backlogs allowed: {d.maxBacklogs}</p><p className="small text-muted">Last date: {new Date(d.lastDate).toLocaleDateString()}</p><button className="btn btn-outline-primary mt-auto" onClick={()=>apply(d._id)}>Apply Now</button></div></div>)}</div>
 {!drives.length&&!error&&<p>No placement drives available yet.</p>}</>;
}
