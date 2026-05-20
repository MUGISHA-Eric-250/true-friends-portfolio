import React, { useState, useEffect } from 'react';
import './styles.css';
import Home from './components/Home';
import AboutSchool from './components/AboutSchool';
import Student from './components/Student';
import Contact from './components/Contact';
import TeacherPanel from './components/TeacherPanel';
import StudentDashboard from './components/StudentDashboard';
import AdminPanel from './components/AdminPanel';
import ViewProfile from './components/ViewProfile';

// Complete Student Database - ALL STUDENTS IN L5 SOD
const completeStudents = [
  { 
    id: 1, 
    name: "MUGISHA Eric", 
    age: 17, 
    district: "Rwamagana District, Gishali Sector",
    village: "MUHAZI Village",
    email: "mugeric250@gmail.com", 
    phone: "0794717385", 
    class: "L5 SOD", 
    image: "/images/erican.png",
    marks: { programming: 88, webDev: 85, database: 82, networking: 75, math: 80 },
    notes: "Excellent in programming, needs improvement in networking",
    attendance: 95,
    bio: "Eric is a dedicated software development student with passion for coding. He enjoys creating web applications and is always eager to learn new technologies.",
    hobbies: "Coding, Reading tech blogs, Playing football",
    favoriteSubject: "Programming",
    goals: "To become a full-stack developer and create innovative solutions for Rwanda",
    education: "Nursery: E.P NYAGAKOMBE | Primary: G.S GATI | O'Level: Ecole Scholer MUHAZI"
  },
  { 
    id: 2, 
    name: "HIRWA Paul", 
    age: 19, 
    district: "BUGESERA District",
    village: "Nyagatare Village",
    email: "hirwapaul28@gmail.com", 
    phone: "0781234567", 
    class: "L5 SOD", 
    image: "/images/paul.jpg",
    marks: { programming: 82, webDev: 78, database: 75, networking: 70, math: 72 },
    notes: "Good in programming, needs more practice in networking",
    attendance: 88,
    bio: "Paul is a motivated student with strong analytical skills. He enjoys solving complex problems and collaborating with peers.",
    hobbies: "Football, Music, Reading",
    favoriteSubject: "Mathematics",
    goals: "To become a software engineer and contribute to Rwanda's digital transformation",
    education: "Nursery: E.P RWAMAGANA | Primary: G.S NYAGATARE | O'Level: G.S ST ANDRE"
  },
  { 
    id: 3, 
    name: "GATSINZI Frank", 
    age: 19, 
    district: "NYAGATARE District",
    village: "Karangazi Village",
    email: "frankgatsinzi415@gmail.com", 
    phone: "0783456789", 
    class: "L5 SOD", 
    image: "/images/image.png",
    marks: { programming: 85, webDev: 80, database: 78, networking: 72, math: 79 },
    notes: "Making good progress, needs to improve English",
    attendance: 90,
    bio: "Frank is a creative thinker with strong problem-solving skills. He enjoys building practical applications.",
    hobbies: "Gaming, Coding, Watching tech tutorials",
    favoriteSubject: "Programming",
    goals: "To create mobile applications that solve real-world problems",
    education: "Nursery: E.P GATSIRO | Primary: G.S NYAGATARE | O'Level: G.S ST PIERRE"
  },
  { 
    id: 4, 
    name: "GIHOZO Love", 
    age: 18, 
    district: "NYAGATARE District",
    village: "Rukomo Village",
    email: "honnogy901@gmail.com", 
    phone: "0782345678", 
    class: "L5 SOD", 
    image: "/images/love.jpg",
    marks: { programming: 88, webDev: 85, database: 90, networking: 88, math: 85 },
    notes: "Top performer, excellent in all subjects",
    attendance: 98,
    bio: "Love is an exceptional student with outstanding academic performance. She is passionate about programming and software development.",
    hobbies: "Reading, Research, Playing chess",
    favoriteSubject: "Programming",
    goals: "To become a software architect and lead development teams",
    education: "Nursery: E.P NYAGATARE | Primary: G.S ST JOSEPH | O'Level: APE RUGARI"
  },
  { 
    id: 5, 
    name: "UMURERWA Mebra", 
    age: 17, 
    district: "GATSIBO District",
    village: "Muhura Village",
    email: "mebraumurerwa@gmail.com", 
    phone: "0784567890", 
    class: "L5 SOD", 
    image: "/images/mb.png",
    marks: { programming: 91, webDev: 88, database: 85, networking: 82, math: 89 },
    notes: "Top performer in programming, excellent attention to detail",
    attendance: 97,
    bio: "Mebra is a detail-oriented student with exceptional skills in programming and software development.",
    hobbies: "Reading, Coding, Volunteering",
    favoriteSubject: "Programming",
    goals: "To become a full-stack developer and create innovative solutions",
    education: "Nursery: E.P MUHURA | Primary: G.S ST ALEXANDRE | O'Level: APE GATSIBO"
  },
  { 
    id: 6, 
    name: "BIZUMUTIMA Epaphrodite", 
    age: 19, 
    district: "GATSIBO District",
    village: "Gitoki Village",
    email: "bizumutimaepa@gmail.com", 
    phone: "0785678901", 
    class: "L5 SOD", 
    image: "/images/epa.jpg",
    marks: { programming: 72, webDev: 70, database: 68, networking: 65, math: 74 },
    notes: "Average performance, needs to focus more on practical work",
    attendance: 85,
    bio: "Epaphrodite is a hardworking student who always strives to improve. He needs more practice in programming.",
    hobbies: "Sports, Music, Socializing",
    favoriteSubject: "Science",
    goals: "To improve his technical skills and get a good job in IT",
    education: "Nursery: E.P RWINKWAU | Primary: G.S KABARONDO | O'Level: G.S ST ANDRE"
  },
  { 
    id: 7, 
    name: "HIRWA Uwase Ornella", 
    age: 17, 
    district: "RWAMAGANA District, KIGABIRO Sector",
    village: "Kigabiro Village",
    email: "hirwauwaseornella236@gmail.com", 
    phone: "0786789012", 
    class: "L5 SOD", 
    image: "/images/orn.jpg",
    marks: { programming: 89, webDev: 87, database: 85, networking: 82, math: 88 },
    notes: "Very creative, excellent in web development",
    attendance: 94,
    bio: "Ornelle is a creative and artistic student with a passion for web design and frontend development.",
    hobbies: "Drawing, Web design, Painting",
    favoriteSubject: "Web Development",
    goals: "To become a UI/UX designer and frontend developer",
    education: "Nursery: E.P KIGABIRO | Primary: G.S ST Aloys RGNA | O'Level: APE RWAMAGANA"
  },
  { 
    id: 8, 
    name: "MUYOBOKE Sugira Gabriel", 
    age: 19, 
    district: "GATSIBO District",
    village: "Muhura Village",
    email: "sugiragbm@gmail.com", 
    phone: "0787890123", 
    class: "L5 SOD", 
    image: "/images/gbm.jpg",
    marks: { programming: 82, webDev: 79, database: 84, networking: 77, math: 82 },
    notes: "Good understanding of database concepts",
    attendance: 92,
    bio: "Gabriel is passionate about database management and backend development.",
    hobbies: "Database design, Gaming, Technology",
    favoriteSubject: "Database",
    goals: "To become a database administrator and backend developer",
    education: "Nursery: E.P MUHURA | Primary: G.S ST ALEXANDRE | O'Level: G.S GATSIBO"
  }
];

// School Classes - All 15 Classes for Teacher Selection
const schoolClasses = [
  { id: 1, name: "L3 SOD", program: "Software Development", level: "Level 3" },
  { id: 2, name: "L4 SOD", program: "Software Development", level: "Level 4" },
  { id: 3, name: "L5 SOD", program: "Software Development", level: "Level 5" },
  { id: 4, name: "L3 CSA", program: "Computer System Architecture", level: "Level 3" },
  { id: 5, name: "L4 CSA", program: "Computer System Architecture", level: "Level 4" },
  { id: 6, name: "L5 CSA", program: "Computer System Architecture", level: "Level 5" },
  { id: 7, name: "L3 NIT", program: "Networking and Internet Technology", level: "Level 3" },
  { id: 8, name: "L4 NIT", program: "Networking and Internet Technology", level: "Level 4" },
  { id: 9, name: "L5 NIT", program: "Networking and Internet Technology", level: "Level 5" },
  { id: 10, name: "L3 FAD", program: "Fashion and Design", level: "Level 3" },
  { id: 11, name: "L4 FAD", program: "Fashion and Design", level: "Level 4" },
  { id: 12, name: "L5 FAD", program: "Fashion and Design", level: "Level 5" },
  { id: 13, name: "S4 ACC", program: "Accounting Professionals", level: "Senior 4" },
  { id: 14, name: "S5 ACC", program: "Accounting Professionals", level: "Senior 5" },
  { id: 15, name: "S6 ACC", program: "Accounting Professionals", level: "Senior 6" }
];

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [user, setUser] = useState(null);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [registerData, setRegisterData] = useState({
    username: '', password: '', confirmPassword: '', role: 'student', fullName: '', email: ''
  });
  const [users, setUsers] = useState([]);
  const [students, setStudents] = useState(completeStudents);
  const [selectedClass, setSelectedClass] = useState('');
  const [classStudents, setClassStudents] = useState([]);
  const [reportData, setReportData] = useState(null);
  const [allNotes, setAllNotes] = useState([]);
  const [teacherView, setTeacherView] = useState('marks');
  const [showColorPicker, setShowColorPicker] = useState(false);

  useEffect(() => {
    const savedUsers = localStorage.getItem('systemUsers');
    const savedStudents = localStorage.getItem('students');
    const savedNotes = localStorage.getItem('notes');
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme) document.body.className = savedTheme;
    
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    } else {
      const defaultUsers = [
        { id: 1, username: "admin", password: "admin123", role: "admin", fullName: "Administrator", email: "admin@school.rw" },
        { id: 2, username: "teacher", password: "teacher123", role: "teacher", fullName: "Mr. Jean Pierre", email: "teacher@school.rw" }
      ];
      setUsers(defaultUsers);
      localStorage.setItem('systemUsers', JSON.stringify(defaultUsers));
    }
    
    if (savedStudents) {
      setStudents(JSON.parse(savedStudents));
    } else {
      localStorage.setItem('students', JSON.stringify(completeStudents));
    }
    
    if (savedNotes) setAllNotes(JSON.parse(savedNotes));
    
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    if (users.length > 0) localStorage.setItem('systemUsers', JSON.stringify(users));
    if (students.length > 0) localStorage.setItem('students', JSON.stringify(students));
    if (allNotes.length > 0) localStorage.setItem('notes', JSON.stringify(allNotes));
  }, [users, students, allNotes]);

  const changeTheme = (theme) => {
    document.body.className = theme;
    localStorage.setItem('theme', theme);
    setShowColorPicker(false);
  };

  const handleLogin = () => {
    const foundUser = users.find(u => u.username === loginData.username && u.password === loginData.password);
    if (foundUser) {
      const userData = { ...foundUser };
      if (foundUser.role === 'student') {
        userData.studentInfo = students.find(s => s.name.toLowerCase().includes(foundUser.fullName.toLowerCase()));
      }
      setUser(userData);
      localStorage.setItem('currentUser', JSON.stringify(userData));
      setShowLogin(false);
      setLoginData({ username: '', password: '' });
      setActiveTab(foundUser.role === 'student' ? 'dashboard' : foundUser.role);
    } else {
      alert('Invalid credentials!');
    }
  };

  const handleRegister = () => {
    if (!registerData.username || !registerData.password || !registerData.fullName) {
      alert('Please fill all required fields!');
      return;
    }
    if (registerData.password !== registerData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    if (registerData.password.length < 6) {
      alert('Password must be at least 6 characters!');
      return;
    }
    
    const userExists = users.some(u => u.username === registerData.username);
    if (userExists) {
      alert('Username already exists!');
      return;
    }
    
    let studentInfo = null;
    if (registerData.role === 'student') {
      studentInfo = students.find(s => s.name.toLowerCase().includes(registerData.fullName.toLowerCase()));
      if (!studentInfo) {
        alert('Student not found in database!');
        return;
      }
    }
    
    const newUser = {
      id: users.length + 1,
      username: registerData.username,
      password: registerData.password,
      role: registerData.role,
      fullName: registerData.fullName,
      email: registerData.email || `${registerData.username}@school.rw`,
      studentId: studentInfo ? studentInfo.id : null,
      createdAt: new Date().toISOString()
    };
    
    setUsers([...users, newUser]);
    alert('Registration successful! You can now login.');
    setShowRegister(false);
    setRegisterData({ username: '', password: '', confirmPassword: '', role: 'student', fullName: '', email: '' });
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
    setActiveTab('home');
  };

  const updateStudentMarks = (studentId, subject, marks) => {
    setStudents(students.map(s => 
      s.id === studentId ? { ...s, marks: { ...s.marks, [subject]: parseInt(marks) } } : s
    ));
    alert('Marks updated successfully!');
  };

  const addStudentNote = (studentId, note) => {
    if (!note.trim()) return;
    const newNote = {
      id: Date.now(),
      studentId,
      note,
      teacher: user?.fullName,
      date: new Date().toISOString()
    };
    setAllNotes([...allNotes, newNote]);
    alert('Note added successfully!');
  };

  const loadClassStudents = (className) => {
    setSelectedClass(className);
    setClassStudents(students.filter(s => s.class === className));
  };

  const generateClassReport = (className) => {
    const studentsList = students.filter(s => s.class === className);
    if (studentsList.length === 0) {
      alert('No students in this class!');
      return;
    }
    const avgMarks = studentsList.reduce((acc, s) => {
      const avg = Object.values(s.marks).reduce((a, b) => a + b, 0) / Object.values(s.marks).length;
      return acc + avg;
    }, 0) / studentsList.length;
    
    const report = {
      className,
      totalStudents: studentsList.length,
      averageMarks: avgMarks,
      generatedDate: new Date().toLocaleString(),
      students: studentsList.map(s => ({
        name: s.name,
        average: Object.values(s.marks).reduce((a, b) => a + b, 0) / Object.values(s.marks).length,
        attendance: s.attendance,
        status: (Object.values(s.marks).reduce((a, b) => a + b, 0) / Object.values(s.marks).length) >= 50 ? 'Pass' : 'Fail'
      }))
    };
    setReportData(report);
    setTimeout(() => window.print(), 100);
  };

  return (
    <div>
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <img src="/images/logo.jpg" alt="School Logo" className="logo-img" onError={(e) => e.target.src = 'https://via.placeholder.com/50'}/>

            <div className="logo-text">
              <h2><i className="fas fa-handshake"></i> True Friends Forever</h2>
              <p>Excellence • Integrity • Innovation</p>
            </div>
          </div>
          <ul className="nav-links">
            <li><button onClick={() => setActiveTab('home')}>🏠 Home</button></li>
            <li><button onClick={() => setActiveTab('about')}>📖 About School</button></li>
            <li><button onClick={() => setActiveTab('student')}>👨‍🎓 Students</button></li>
            <li><button onClick={() => setActiveTab('contact')}>📞 Contact</button></li>
            <li><button onClick={() => setActiveTab('profile')}>👥 View Our Profile</button></li>
            {user && user.role === 'teacher' && <li><button onClick={() => setActiveTab('teacher')}>👨‍🏫 Teacher Panel</button></li>}
            {user && user.role === 'admin' && <li><button onClick={() => setActiveTab('admin')}>⚙️ Admin Panel</button></li>}
            {user && user.role === 'student' && <li><button onClick={() => setActiveTab('dashboard')}>📚 My Dashboard</button></li>}
          </ul>
          <div className="auth-buttons">
            {!user ? (
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn-login" onClick={() => setShowLogin(true)}>Login</button>
                <button className="btn-register" onClick={() => setShowRegister(true)}>Register</button>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <span style={{ color: '#fff0e0' }}>👋 {user.fullName}</span>
                <button className="btn-logout" onClick={handleLogout}>Logout</button>
              </div>
            )}
          </div>
        </div>
      </nav>

      <div className="container">
        {activeTab === 'home' && <Home students={students} />}
        {activeTab === 'about' && <AboutSchool />}
        {activeTab === 'student' && <Student students={students} />}
        {activeTab === 'contact' && <Contact students={students} />}
        {activeTab === 'teacher' && user?.role === 'teacher' && 
          <TeacherPanel 
            students={students} 
            schoolClasses={schoolClasses}
            selectedClass={selectedClass}
            classStudents={classStudents}
            loadClassStudents={loadClassStudents}
            updateStudentMarks={updateStudentMarks}
            addStudentNote={addStudentNote}
            generateClassReport={generateClassReport}
            teacherView={teacherView}
            setTeacherView={setTeacherView}
            reportData={reportData}
          />}
        {activeTab === 'admin' && user?.role === 'admin' && 
          <AdminPanel 
            students={students} 
            users={users}
            schoolClasses={schoolClasses}
            allNotes={allNotes}
            setStudents={setStudents}
            setUsers={setUsers}
          />}
        {activeTab === 'dashboard' && user?.role === 'student' && 
          <StudentDashboard 
            studentInfo={user.studentInfo || students.find(s => s.name.toLowerCase().includes(user?.fullName?.toLowerCase()))}
            allNotes={allNotes}
          />}
        {activeTab === 'profile' && <ViewProfile />}
      </div>

      {/* Enhanced Color Picker */}
      <div className="color-picker-container">
        <div className="color-picker-toggle" onClick={() => setShowColorPicker(!showColorPicker)}>
          <i className="fas fa-palette"></i>
          <span>Choose Theme</span>
          <i className="fas fa-chevron-down" style={{ fontSize: '12px' }}></i>
        </div>
        {showColorPicker && (
          <div className="color-picker-dropdown">
            <div className="color-option color-default" onClick={() => changeTheme('theme-default')} title="Default"></div>
            <div className="color-option color-blue" onClick={() => changeTheme('theme-blue')} title="Blue Ocean"></div>
            <div className="color-option color-green" onClick={() => changeTheme('theme-green')} title="Green Nature"></div>
            <div className="color-option color-purple" onClick={() => changeTheme('theme-purple')} title="Purple Royal"></div>
            <div className="color-option color-pink" onClick={() => changeTheme('theme-pink')} title="Pink Rose"></div>
            <div className="color-option color-orange" onClick={() => changeTheme('theme-orange')} title="Orange Sunset"></div>
            <div className="color-option color-dark" onClick={() => changeTheme('theme-dark')} title="Dark Night"></div>
            <div className="color-option color-teal" onClick={() => changeTheme('theme-teal')} title="Teal Sea"></div>
          </div>
        )}
      </div>

      <footer>
        <div className="container">
          <p>© 2026 True Friends Forever - LYCEE SAINT ALEXANDRE SAULI DE MUHURA</p>
          <p>Empowering Future Leaders Through Quality Education</p>
          <p><i className="fas fa-map-marker-alt"></i> Muhura, Gatsibo, Eastern Province, Rwanda</p>
        </div>
      </footer>

      {/* Login Modal */}
      {showLogin && (
        <div className="modal" onClick={() => setShowLogin(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>🔐 Login to System</h3>
            <input type="text" placeholder="Username" value={loginData.username} onChange={(e) => setLoginData({...loginData, username: e.target.value})} />
            <input type="password" placeholder="Password" value={loginData.password} onChange={(e) => setLoginData({...loginData, password: e.target.value})} />
            <button className="btn-submit" onClick={handleLogin}>Login</button>
            <p style={{ marginTop: '1rem', textAlign: 'center' }}>
              Don't have account? <button onClick={() => { setShowLogin(false); setShowRegister(true); }} style={{ background: 'none', border: 'none', color: '#ffa559', cursor: 'pointer', fontWeight: 'bold' }}>Register Here</button>
            </p>
            <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', textAlign: 'center' }}>
              Demo: teacher/teacher123 | admin/admin123
            </p>
          </div>
        </div>
      )}

      {/* Register Modal */}
      {showRegister && (
        <div className="modal" onClick={() => setShowRegister(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>📝 Create New Account</h3>
            <select value={registerData.role} onChange={(e) => setRegisterData({...registerData, role: e.target.value})}>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="admin">Administrator</option>
            </select>
            <input type="text" placeholder="Full Name" value={registerData.fullName} onChange={(e) => setRegisterData({...registerData, fullName: e.target.value})} />
            <input type="email" placeholder="Email" value={registerData.email} onChange={(e) => setRegisterData({...registerData, email: e.target.value})} />
            <input type="text" placeholder="Username" value={registerData.username} onChange={(e) => setRegisterData({...registerData, username: e.target.value})} />
            <input type="password" placeholder="Password (min 6 characters)" value={registerData.password} onChange={(e) => setRegisterData({...registerData, password: e.target.value})} />
            <input type="password" placeholder="Confirm Password" value={registerData.confirmPassword} onChange={(e) => setRegisterData({...registerData, confirmPassword: e.target.value})} />
            <button className="btn-submit" onClick={handleRegister}>Register</button>
            <p style={{ marginTop: '1rem', textAlign: 'center' }}>
              Already have account? <button onClick={() => { setShowRegister(false); setShowLogin(true); }} style={{ background: 'none', border: 'none', color: '#ffa559', cursor: 'pointer', fontWeight: 'bold' }}>Login Here</button>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;