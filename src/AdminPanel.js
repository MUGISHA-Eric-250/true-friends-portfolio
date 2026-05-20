import React from 'react';

function AdminPanel({ students, deleteStudent, setStudents, initialStudents }) {
  return (
    <div className="card">
      <h2 className="section-title">Administrator Dashboard - Full Control</h2>
      <div className="grid-2">
        <div className="info-box">
          <h3>System Stats</h3>
          <p>Total Students: {students.length}</p>
          <p>Teachers: 45</p>
          <p>Active Sessions: 3 Roles</p>
        </div>
        <div className="info-box">
          <h3>Actions</h3>
          <button className="btn-action" onClick={() => {
            const newUser = prompt('Add new user (username:role)');
            if(newUser) alert('Admin feature: User management would be implemented here');
          }}>Manage Users</button>
          <button className="btn-action" onClick={() => alert('Full system report generated')}>Generate Full Report</button>
          <button className="btn-action btn-danger" onClick={() => {
            if(confirm('Reset all data?')) setStudents(initialStudents);
          }}>Reset System</button>
        </div>
      </div>
      <h3>All Students (Admin View)</h3>
      <table className="data-table">
        <thead>
          <tr><th>ID</th><th>Name</th><th>Class</th><th>Marks Avg</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {students.map(s => {
            const avg = (s.marks.math + s.marks.science + s.marks.english)/3;
            return (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.class}</td>
                <td>{avg.toFixed(1)}%</td>
                <td><button className="btn-action btn-danger" onClick={() => deleteStudent(s.id)}>Delete</button></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default AdminPanel;