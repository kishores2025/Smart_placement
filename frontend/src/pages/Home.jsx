import React from 'react';
import { Link } from 'react-router-dom';
export default function Home() {
  return <div>
    <section className="hero mb-4">
      <h1 className="display-6 fw-bold">Find your next opportunity</h1>
      <p className="lead">Explore campus placement drives, check your eligibility and track your applications.</p>
      <Link to="/drives" className="btn btn-primary">Explore Placement Drives</Link>
    </section>
    <h3 className="mb-3">How it works</h3>
    <div className="row g-3">
      {[['1','Create your profile','Add your CGPA, department and skills.'],['2','Find opportunities','Browse companies and placement drives.'],['3','Apply and track','Apply to eligible drives and check your status.']].map(x =>
        <div className="col-md-4" key={x[0]}><div className="card h-100 p-3"><div className="text-primary fw-bold fs-3">{x[0]}</div><h5>{x[1]}</h5><p className="text-muted mb-0">{x[2]}</p></div></div>)}
    </div>
  </div>;
}
