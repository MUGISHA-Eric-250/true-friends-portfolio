import React from 'react';

function AdminPanel({ students, users, schoolClasses, allNotes, setStudents, setUsers }) {
  const resetSystem = () => {
    if(window.confirm('Reset all data? This will restore original data.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const backupData = () => {
    const data = { students, users, allNotes };
    const dataStr = JSON.stringify(data);
    const blob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'school-system-backup.json';
    a.click();
  };

  return (
    <div className="card">
      <h2 className="section-title">Administrator Dashboard</h2>
      <div className="grid-2">
        <div className="info-box">
          <h3>📊 System Statistics</h3>
          <p>Total Users: {users.length}</p>
          <p>Total Students: {students.length}</p>
          <p>Total Classes: {schoolClasses.length}</p>
          <p>Total Notes: {allNotes.length}</p>
        </div>
        <div className="info-box">
          <h3>⚙️ System Controls</h3>
          <button className="btn-action" onClick={resetSystem}>Reset System</button>
          <button className="btn-action" onClick={backupData}>Backup Data</button>
        </div>
      </div>
      
      <h3>All Classes in School</h3>
      <table className="data-table">
        <thead><tr><th>Class Name</th><th>Program</th><th>Level</th><th>Students Count</th></tr></thead>
        <tbody>
          {schoolClasses.map(cls => (
            <tr key={cls.id}>
              <td>{cls.name}</td>
              <td>{cls.program}</td>
              <td>{cls.level}</td>
              <td>{students.filter(s => s.class === cls.name).length}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <h3>All Registered Users</h3>
      <table className="data-table">
        <thead><tr><th>Username</th><th>Full Name</th><th>Role</th><th>Email</th></tr></thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.username}</td>
              <td>{u.fullName}</td>
              <td>{u.role}</td>
              <td>{u.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminPanel;