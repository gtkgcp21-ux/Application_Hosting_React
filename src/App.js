import React, { useState } from 'react';
import './App.css';

const students = [
  { id: 1, name: 'Thirukumaran', course: 'DevOps', grade: 'A', status: 'Active' },
  { id: 2, name: 'Vetrivrl', course: 'Cloud Computing', grade: 'B+', status: 'Active' },
  { id: 3, name: 'Rudresh', course: 'Linux Admin', grade: 'A+', status: 'Inactive' },
  { id: 4, name: 'Pragateesh', course: 'Networking', grade: 'B', status: 'Active' },
  { id: 5, name: 'Rudresh j.D', course: 'DevOps', grade: 'A', status: 'Active' },
];

function App() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = students.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || s.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="app">
      <header className="header">
        <h1>Student Dashboard</h1>
        <p>Deployed on GCP + Nginx</p>
      </header>

      <div className="controls">
        <input
          type="text"
          placeholder="Search student name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="search-box"
        />
        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="filter-box"
        >
          <option value="All">All</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="cards">
        {filtered.length === 0 ? (
          <p className="no-result">No students found.</p>
        ) : (
          filtered.map(s => (
            <div className="card" key={s.id}>
              <div className="card-header">{s.name}</div>
              <div className="card-body">
                <p><span>Course:</span> {s.course}</p>
                <p><span>Grade:</span> {s.grade}</p>
                <p>
                  <span>Status:</span>
                  <span className={s.status === 'Active' ? 'active' : 'inactive'}>
                    {s.status}
                  </span>
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      <footer className="footer">
        <p>API URL: {process.env.REACT_APP_API_URL || 'Not Set'}</p>
        <p>ENV: {process.env.REACT_APP_ENV || 'development'}</p>
      </footer>
    </div>
  );
}

export default App;