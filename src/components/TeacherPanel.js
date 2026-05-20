import React from 'react';

function TeacherPanel({ 
  students, schoolClasses, selectedClass, classStudents, 
  loadClassStudents, updateStudentMarks, addStudentNote, 
  generateClassReport, teacherView, setTeacherView, reportData 
}) {
  return (
    <div className="card">
      <h2 className="section-title">Teacher Dashboard</h2>
      <div className="info-box">
        <h3>Welcome, Teacher!</h3>
        <p>You can manage marks and generate reports for any class</p>
        <p><strong>Available Classes:</strong> {schoolClasses.length} classes across 5 programs</p>
        <p><strong>Note:</strong> All {students.length} students are currently in <strong>L5 SOD</strong> class</p>
      </div>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <button className="btn-action" onClick={() => setTeacherView('marks')}>✏️ Enter / Update Marks</button>
        <button className="btn-action" onClick={() => setTeacherView('reports')}>📊 Generate Reports</button>
      </div>
      
      {teacherView === 'marks' && (
        <div>
          <h3>Select Class to Manage</h3>
          <select 
            className="class-select" 
            value={selectedClass} 
            onChange={(e) => loadClassStudents(e.target.value)} 
            style={{ width: '100%', padding: '0.8rem', marginBottom: '1rem', borderRadius: '8px' }}
          >
            <option value="">-- Choose a class --</option>
            {schoolClasses.map(cls => (
              <option key={cls.id} value={cls.name}>{cls.name} - {cls.program} ({cls.level})</option>
            ))}
          </select>
          
          {selectedClass && classStudents.length === 0 && (
            <div className="info-box">
              <p>No students found in {selectedClass} class yet.</p>
              <p>Currently all {students.length} students are in <strong>L5 SOD</strong> class.</p>
            </div>
          )}
          
          {classStudents.length > 0 && (
            <div>
              <h3>Students in {selectedClass} ({classStudents.length} students)</h3>
              {classStudents.map(student => (
                <div key={student.id} style={{ marginBottom: '1rem', padding: '1rem', background: '#fef7e8', borderRadius: '8px' }}>
                  <h4>{student.name}</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.5rem' }}>
                    {Object.entries(student.marks).map(([subject, mark]) => (
                      <div key={subject}>
                        <label style={{ fontWeight: 'bold' }}>{subject.toUpperCase()}: </label>
                        <input 
                          type="number" 
                          defaultValue={mark} 
                          onChange={(e) => updateStudentMarks(student.id, subject, e.target.value)} 
                          style={{ width: '80px', padding: '0.3rem' }} 
                        />
                      </div>
                    ))}
                    <div>
                      <label style={{ fontWeight: 'bold' }}>Add Note: </label>
                      <input 
                        type="text" 
                        placeholder="Enter note..." 
                        onBlur={(e) => { if(e.target.value) addStudentNote(student.id, e.target.value); e.target.value = ''; }} 
                        style={{ width: '150px', padding: '0.3rem' }} 
                      />
                    </div>
                  </div>
                </div>
              ))}
              <button className="btn-action" onClick={() => generateClassReport(selectedClass)}>Generate & Print Class Report</button>
            </div>
          )}
        </div>
      )}
      
      {teacherView === 'reports' && (
        <div>
          <h3>Generate Class Report</h3>
          <select 
            className="class-select" 
            onChange={(e) => generateClassReport(e.target.value)} 
            style={{ width: '100%', padding: '0.8rem', marginBottom: '1rem', borderRadius: '8px' }}
          >
            <option value="">Select class to generate report...</option>
            {schoolClasses.map(cls => (
              <option key={cls.id} value={cls.name}>{cls.name} - {cls.program}</option>
            ))}
          </select>
          
          {reportData && (
            <div className="report-print">
              <div style={{ textAlign: 'center' }}>
                <h2>LYCEE SAINT ALEXANDRE SAULI DE MUHURA</h2>
                <h3>Class Academic Report</h3>
                <p>Generated on: {reportData.generatedDate}</p>
              </div>
              <div className="info-box">
                <p><strong>Class Name:</strong> {reportData.className}</p>
                <p><strong>Total Students:</strong> {reportData.totalStudents}</p>
                <p><strong>Class Average:</strong> {reportData.averageMarks.toFixed(1)}%</p>
              </div>
              <table className="data-table">
                <thead>
                  <tr><th>Student Name</th><th>Average (%)</th><th>Attendance (%)</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {reportData.students.map((s, idx) => (
                    <tr key={idx}>
                      <td>{s.name}</td>
                      <td>{s.average.toFixed(1)}%</td>
                      <td>{s.attendance}%</td>
                      <td>{s.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default TeacherPanel;