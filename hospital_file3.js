// Hospital Management System - JavaScript Implementation
class HospitalManagementSystem {
  constructor() {
    this.setupStyles();
    this.setupDOM();
    this.setupEventListeners();
    this.initializeTimers();
    this.initializeData();
  }

  // Setup CSS styles dynamically
  setupStyles() {
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
      html {
        scroll-behavior: smooth;
        scroll-padding-top: 100px;
      }

      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        font-family: Arial, Helvetica, sans-serif;
      }

      body {
        background: #f4f8fb;
        color: #020203;
        cursor: default;
        overflow-x: hidden;
      }

      body.auth-lock {
        overflow: hidden;
      }

      input,
      select,
      textarea {
        user-select: auto;
        -webkit-user-select: auto;
        -ms-user-select: auto;
      }

      /* SEARCH BAR */
      .nav-right {
        display: flex;
        align-items: center;
        gap: 20px;
      }

      .search-box {
        display: flex;
        align-items: center;
        background: rgba(255, 255, 255, 0.1);
        border-radius: 20px;
        padding: 5px 10px;
        transition: all 0.3s ease;
      }

      .search-box.active {
        background: white;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
      }

      .search-input {
        width: 0;
        opacity: 0;
        border: none;
        outline: none;
        background: transparent;
        padding: 0;
        color: #0f4c81;
        transition: width 0.3s ease, opacity 0.3s ease, padding 0.3s ease;
        font-size: 14px;
      }

      .search-box.active .search-input {
        width: 150px;
        opacity: 1;
        padding: 0 5px;
      }

      .search-icon {
        cursor: pointer;
        font-size: 18px;
        color: white;
        transition: color 0.3s ease;
        user-select: none;
      }

      .search-box.active .search-icon {
        color: #0f4c81;
      }

      /* MODAL */
      .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.4);
        backdrop-filter: blur(5px);
        -webkit-backdrop-filter: blur(5px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.3s ease;
      }

      .modal-overlay.active {
        opacity: 1;
        pointer-events: auto;
      }

      .modal-content {
        background: white;
        padding: 30px;
        border-radius: 15px;
        width: 90%;
        max-width: 500px;
        position: relative;
        box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
        transform: translateY(-20px);
        transition: transform 0.3s ease;
        color: #1f2937;
      }

      .modal-overlay.active .modal-content {
        transform: translateY(0);
      }

      .auth-overlay {
        z-index: 3000;
      }

      .auth-header {
        margin-bottom: 18px;
        text-align: center;
      }

      .auth-subtitle {
        color: #6b7280;
        margin-top: 6px;
        font-size: 14px;
      }

      .auth-tabs {
        display: flex;
        gap: 10px;
        margin-bottom: 18px;
      }

      .auth-tab {
        flex: 1;
        border: 1px solid #cbd5e1;
        background: #f8fafc;
        color: #334155;
        border-radius: 10px;
        padding: 10px 12px;
        font-weight: bold;
        cursor: pointer;
      }

      .auth-tab.active {
        background: #0f4c81;
        color: #ffffff;
        border-color: #0f4c81;
      }

      .auth-form {
        display: none;
      }

      .auth-form.active {
        display: block;
      }

      .auth-helper {
        margin-top: 14px;
        font-size: 13px;
        color: #64748b;
      }

      .field-error {
        display: block;
        min-height: 16px;
        margin-top: 6px;
        color: #dc2626;
        font-size: 12px;
        font-weight: 600;
      }

      .close-modal {
        position: absolute;
        top: 15px;
        right: 20px;
        font-size: 24px;
        cursor: pointer;
        color: #6b7280;
      }

      .close-modal:hover {
        color: #1f2937;
      }

      /* NAVBAR */
      .navbar {
        padding: 8px 0;
        background: #6181d3;
        color: white;
        position: sticky;
        top: 0;
        z-index: 1000;
      }

      .navbar-inner {
        width: 86%;
        max-width: 1080px;
        margin: 0 auto;
        display: flex;
        justify-content: space-between;
        align-items: center;
        position: relative;
      }

      .logo {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .logo-box {
        width: 50px;
        height: 50px;
        background: white;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #0f4c81;
        font-weight: bold;
        font-size: 18px;
      }

      .nav-links {
        display: flex;
        gap: 20px;
      }

      .nav-links a {
        color: white;
        text-decoration: none;
        font-weight: 600;
      }

      /* HERO */
      .hero {
        height: 350px;
        background:
          linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)),
          url('https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?q=80&w=1600&auto=format&fit=crop');
        background-size: cover;
        background-position: center;
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        color: white;
        padding: 20px;
      }

      .hero-content {
        width: 86%;
        max-width: 1080px;
        margin: 0 auto;
      }

      .hero-content h1 {
        font-size: 48px;
        margin-bottom: 15px;
      }

      .hero-content p {
        font-size: 18px;
        max-width: 820px;
        line-height: 1.6;
        margin: 0 auto;
      }

      /* CONTAINER */
      .container {
        width: 86%;
        max-width: 1080px;
        margin: auto;
        margin-top: -60px;
        position: relative;
        z-index: 5;
      }

      /* GLASS CARDS */
      .card {
        width: 86%;
        max-width: 1080px;
        margin-left: auto;
        margin-right: auto;
        background: rgba(255, 255, 255, 0.18);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.3);
        border-radius: 18px;
        padding: 25px;
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
        margin-bottom: 30px;
      }

      /* STATS */
      .stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
      }

      .stat-card {
        background: white;
        padding: 25px;
        border-radius: 15px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
      }

      .stat-card h2 {
        color: #0f4c81;
        margin-bottom: 10px;
      }

      .stat-number {
        font-size: 40px;
        font-weight: bold;
        color: #111827;
      }

      /* TABLE */
      .table-container {
        overflow-x: auto;
      }

      table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 15px;
      }

      table th {
        background: #0f4c81;
        color: white;
        padding: 14px;
        text-align: left;
      }

      table td {
        padding: 14px;
        border-bottom: 1px solid #ddd;
        background: white;
      }

      table tr:hover {
        background: #f1f7ff;
      }

      /* BUTTONS */
      .btn {
        padding: 10px 16px;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-weight: bold;
        transition: 0.3s;
      }

      .btn-primary {
        background: #0f4c81;
        color: white;
      }

      .btn-primary:hover {
        background: #0d3d66;
      }

      .btn-success {
        background: #10b981;
        color: white;
      }

      .btn-danger {
        background: #ef4444;
        color: white;
      }

      /* FORM */
      .form-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
      }

      input,
      select {
        width: 100%;
        padding: 12px;
        border-radius: 10px;
        border: 1px solid #cbd5e1;
        margin-top: 8px;
      }

      label {
        font-weight: bold;
      }

      /* SESSION CARDS */
      .session-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 20px;
      }

      .session-card {
        background: white;
        border-radius: 15px;
        padding: 20px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
      }

      .timer {
        font-size: 28px;
        margin: 15px 0;
        color: #0f4c81;
        font-weight: bold;
      }

      /* APPOINTMENT TICKET */
      .ticket {
        background: #ecfeff;
        border-left: 5px solid #0f4c81;
        padding: 20px;
        margin-top: 20px;
        border-radius: 10px;
        display: none;
      }

      footer {
        width: 86%;
        max-width: 1080px;
        margin: 34px auto 28px;
        background: #ffffff;
        border: 1px solid #dbe5ef;
        border-radius: 12px;
        padding: 22px;
        color: #374151;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
      }

      .footer-row {
        display: flex;
        justify-content: space-between;
        gap: 20px;
        flex-wrap: wrap;
      }

      .footer-title {
        color: #0f4c81;
        font-weight: bold;
        margin-bottom: 8px;
      }

      .footer-text {
        color: #4b5563;
        line-height: 1.7;
        font-size: 14px;
      }

      .footer-links a {
        color: #0f4c81;
        text-decoration: none;
        margin-right: 14px;
        font-size: 14px;
        font-weight: 600;
      }

      .footer-links a:hover {
        text-decoration: underline;
      }

      /* MOBILE */
      .menu-toggle {
        display: none;
        cursor: pointer;
        font-size: 28px;
        user-select: none;
      }

      @media(max-width:768px) {
        .hero-content h1 {
          font-size: 32px;
        }

        .navbar {
          padding: 8px 0;
        }

        .navbar-inner,
        .hero-content,
        .container,
        .card,
        footer {
          width: 94%;
        }

        .logo h2 {
          font-size: 20px;
        }

        .nav-right {
          margin-right: 40px;
        }

        .menu-toggle {
          display: block;
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          right: 20px;
        }

        .nav-links {
          display: none;
          flex-direction: column;
          position: absolute;
          top: 100%;
          right: 40px;
          background: white;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
          border-radius: 10px;
          padding: 10px 0;
          width: 200px;
          gap: 0;
        }

        .nav-links.active {
          display: flex;
          animation: popUp 0.3s ease;
        }

        .nav-links a {
          color: #0f4c81;
          padding: 15px 20px;
          text-align: left;
          width: 100%;
          border-bottom: 1px solid #f4f8fb;
        }

        .nav-links a:last-child {
          border-bottom: none;
        }

        @keyframes popUp {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      }
    `;
    document.head.appendChild(styleSheet);
  }

  // Setup DOM structure
  setupDOM() {
    const body = document.body;
    body.innerHTML = `
      <div class="modal-overlay active auth-overlay" id="authOverlay">
        <div class="modal-content">
          <div class="auth-header">
            <h2>Welcome to Medicare Hospital</h2>
            <p class="auth-subtitle">Login or create an account to use this website.</p>
          </div>

          <div class="auth-tabs">
            <button class="auth-tab active" id="showLogin" type="button">Login</button>
            <button class="auth-tab" id="showSignup" type="button">Sign Up</button>
          </div>

          <form id="loginForm" class="auth-form active">
            <label for="loginEmail">Email</label>
            <input type="email" id="loginEmail" placeholder="Enter email" required>
            <small class="field-error" id="loginEmailError"></small>

            <div style="margin-top: 12px;">
              <label for="loginPassword">Password</label>
              <input type="password" id="loginPassword" placeholder="Enter password" required>
              <small class="field-error" id="loginPasswordError"></small>
            </div>
            <div style="margin-top: 8px;">
              <label style="font-weight: normal;">
                <input type="checkbox" id="showLoginPassword" style="width: auto; margin-top: 0; margin-right: 6px;">
                Show password
              </label>
            </div>

            <button class="btn btn-primary" type="submit" style="margin-top: 18px; width: 100%;">Login</button>
          </form>

          <form id="signupForm" class="auth-form">
            <label for="signupName">Full Name</label>
            <input type="text" id="signupName" placeholder="Enter full name" required>
            <small class="field-error" id="signupNameError"></small>

            <div style="margin-top: 12px;">
              <label for="signupEmail">Email</label>
              <input type="email" id="signupEmail" placeholder="Enter email" required>
              <small class="field-error" id="signupEmailError"></small>
            </div>

            <div style="margin-top: 12px;">
              <label for="signupPassword">Password</label>
              <input type="password" id="signupPassword" placeholder="Create password" required>
              <small class="field-error" id="signupPasswordError"></small>
            </div>

            <div style="margin-top: 12px;">
              <label for="signupConfirmPassword">Confirm Password</label>
              <input type="password" id="signupConfirmPassword" placeholder="Confirm password" required>
              <small class="field-error" id="signupConfirmPasswordError"></small>
            </div>
            <div style="margin-top: 8px;">
              <label style="font-weight: normal;">
                <input type="checkbox" id="showSignupPassword" style="width: auto; margin-top: 0; margin-right: 6px;">
                Show passwords
              </label>
            </div>

            <button class="btn btn-success" type="submit" style="margin-top: 18px; width: 100%;">Create Account</button>
          </form>

          <p class="auth-helper">Demo Login: admin@medicare.com / admin123</p>
        </div>
      </div>

      <nav class="navbar">
        <div class="navbar-inner">
          <div class="logo">
            <div class="logo-box">🏥</div>
            <div>
              <h2>Medicare Hospital</h2>
              <small>Hospital Management System</small>
            </div>
          </div>

          <div class="menu-toggle" id="menuToggle">☰</div>

          <div class="nav-right">
            <div class="nav-links" id="navLinks">
              <a href="#dashboard">Dashboard</a>
              <a href="#appointments">Appointments</a>
              <a href="#doctors">Doctors</a>
              <a href="#machines">Machines</a>
            </div>

            <div class="search-box" id="searchBox">
              <input type="text" id="searchInput" class="search-input" placeholder="Search...">
              <span class="search-icon" id="searchIcon">🔍</span>
            </div>
          </div>
        </div>
      </nav>

      <section class="hero">
        <div class="hero-content">
          <h1>Advanced Hospital Management Dashboard</h1>
          <p>
            Manage hospital machines, doctor sessions, appointments,
            and patient records with a professional.
          </p>
        </div>
      </section>

      <div class="container">
        <div class="stats-grid" id="dashboard">
          <div class="stat-card">
            <h2>Total Patients Today</h2>
            <div class="stat-number">148</div>
          </div>

          <div class="stat-card">
            <h2>Doctors in Session</h2>
            <div class="stat-number" id="activeDoctors">2</div>
          </div>

          <div class="stat-card">
            <h2>Completed Sessions</h2>
            <div class="stat-number" id="completedSessions">21</div>
          </div>

          <div class="stat-card">
            <h2>Machines Active</h2>
            <div class="stat-number">12</div>
          </div>
        </div>
      </div>

      <div class="card" id="appointments">
        <h2>Doctor Appointment Booking</h2>

        <form id="appointmentForm">
          <div class="form-grid">
            <div>
              <label>Patient Name</label>
              <input type="text" id="patientName" required>
            </div>

            <div>
              <label>Email</label>
              <input type="email" id="email" required>
            </div>

            <div>
              <label>Phone Number</label>
              <input type="tel" id="phone" required>
            </div>

            <div>
              <label>Department</label>
              <select id="department" required>
                <option value="">Select</option>
                <option>Cardiology</option>
                <option>Neurology</option>
                <option>Orthopedics</option>
                <option>Pediatrics</option>
              </select>
            </div>

            <div>
              <label>Doctor</label>
              <select id="doctor" required>
                <option value="">Select</option>
                <option>Dr. Emily Carter</option>
                <option>Dr. John Smith</option>
                <option>Dr. David Miller</option>
                <option>Dr. Sarah Wilson</option>
              </select>
            </div>

            <div>
              <label>Time Slot</label>
              <select id="slot" required>
                <option value="">Select</option>
                <option>09:00 AM</option>
                <option>11:00 AM</option>
                <option>02:00 PM</option>
                <option>05:00 PM</option>
              </select>
            </div>
          </div>

          <br>

          <button class="btn btn-success" type="submit">
            Book Appointment
          </button>
        </form>

        <div class="ticket" id="ticket"></div>

        <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">

        <h2>Scheduled Appointments</h2>

        <div class="table-container">
          <table id="appointmentsTable">
            <thead>
              <tr>
                <th>Patient Name</th>
                <th>Doctor</th>
                <th>Department</th>
                <th>Time Slot</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Michael Johnson</td>
                <td>Dr. Emily Carter</td>
                <td>Cardiology</td>
                <td>09:00 AM</td>
                <td><span style="color: #0f4c81; font-weight: bold;">Confirmed</span></td>
              </tr>
              <tr>
                <td>Olivia Brown</td>
                <td>Dr. John Smith</td>
                <td>Neurology</td>
                <td>11:00 AM</td>
                <td><span style="color: #0f4c81; font-weight: bold;">Confirmed</span></td>
              </tr>
              <tr>
                <td>Liam Scott</td>
                <td>Dr. David Miller</td>
                <td>Orthopedics</td>
                <td>02:00 PM</td>
                <td><span style="color: #0f4c81; font-weight: bold;">Confirmed</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card" id="doctors">
        <h2>Live Doctor-Patient Session Tracker</h2>

        <br>

        <div class="session-grid">
          <div class="session-card">
            <h3>Dr. Emily Carter</h3>
            <p>Patient: Michael Johnson</p>
            <div class="timer" id="timer1">00:00</div>
          </div>

          <div class="session-card">
            <h3>Dr. John Smith</h3>
            <p>Patient: Olivia Brown</p>
            <div class="timer" id="timer2">00:00</div>
          </div>

          <div class="session-card">
            <h3>Dr. David Miller</h3>
            <p>Patient: Liam Scott</p>
            <div class="timer" style="color: #6b7280; font-size: 22px;">Going to start</div>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>Doctor Session Logs</h2>

        <div class="table-container">
          <table id="sessionLog">
            <thead>
              <tr>
                <th>Doctor Name</th>
                <th>Patient Name</th>
                <th>Start Time</th>
                <th>End Time</th>
                <th>Total Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Dr. Sarah Wilson</td>
                <td>Emma Roberts</td>
                <td>09:10 AM</td>
                <td>09:45 AM</td>
                <td>35 mins</td>
              </tr>

              <tr>
                <td>Dr. David Miller</td>
                <td>Liam Scott</td>
                <td>10:00 AM</td>
                <td>10:28 AM</td>
                <td>28 mins</td>
              </tr>

              <tr>
                <td>Dr. Emily Carter</td>
                <td>Sophia Green</td>
                <td>11:15 AM</td>
                <td>11:55 AM</td>
                <td>40 mins</td>
              </tr>

              <tr>
                <td>Dr. John Smith</td>
                <td>James Taylor</td>
                <td>12:00 PM</td>
                <td>12:32 PM</td>
                <td>32 mins</td>
              </tr>

              <tr>
                <td>Dr. Adams</td>
                <td>Ava Thomas</td>
                <td>01:20 PM</td>
                <td>01:48 PM</td>
                <td>28 mins</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card" id="machines">
        <h2>Equipment & Machine Tracking System</h2>

        <div class="table-container">
          <table id="machineTable">
            <thead>
              <tr>
                <th>Machine ID</th>
                <th>Machine Name</th>
                <th>Last User</th>
                <th>Usage Details</th>
                <th>Total Uses</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>MRI-204</td>
                <td>MRI Scanner</td>
                <td>Dr. Smith</td>
                <td>Cranial Scan - Room 4</td>
                <td class="usage-count">142</td>
                <td>
                  <button class="btn btn-primary access-btn">
                    Access Machine
                  </button>
                </td>
              </tr>

              <tr>
                <td>XR-332</td>
                <td>Portable X-Ray</td>
                <td>Nurse Joy</td>
                <td>Emergency Ward</td>
                <td class="usage-count">89</td>
                <td>
                  <button class="btn btn-primary access-btn">
                    Access Machine
                  </button>
                </td>
              </tr>

              <tr>
                <td>VENT-117</td>
                <td>Ventilator</td>
                <td>Dr. Adams</td>
                <td>ICU Support</td>
                <td class="usage-count">213</td>
                <td>
                  <button class="btn btn-primary access-btn">
                    Access Machine
                  </button>
                </td>
              </tr>

              <tr>
                <td>CT-901</td>
                <td>CT Scanner</td>
                <td>Dr. Miller</td>
                <td>Cardiac Imaging</td>
                <td class="usage-count">176</td>
                <td>
                  <button class="btn btn-primary access-btn">
                    Access Machine
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="modal-overlay" id="searchModalOverlay">
        <div class="modal-content">
          <span class="close-modal" id="closeSearchModal">&times;</span>
          <h2 id="modalTitle">Search Results</h2>
          <div id="modalBody"></div>
        </div>
      </div>

      <div class="modal-overlay" id="machineModalOverlay">
        <div class="modal-content">
          <span class="close-modal" id="closeMachineModal">&times;</span>
          <h2>Machine Access Form</h2>
          <div style="margin-top: 18px;">
            <label for="machineStaffName">Staff Name</label>
            <input type="text" id="machineStaffName" placeholder="Enter staff name">
          </div>
          <div style="margin-top: 14px;">
            <label for="machineStaffId">Staff ID</label>
            <input type="text" id="machineStaffId" placeholder="Enter staff ID">
          </div>
          <div style="margin-top: 14px;">
            <label for="machineUsageDetails">Usage Details</label>
            <input type="text" id="machineUsageDetails" placeholder="Enter usage details">
          </div>
          <div id="machineModalActions" style="display: none; gap: 10px; justify-content: flex-end; margin-top: 22px;">
            <button class="btn btn-danger" id="cancelMachineModal" type="button">Cancel</button>
            <button class="btn btn-success" id="saveMachineAccess" type="button">Save</button>
          </div>
        </div>
      </div>

      <footer>
        <div class="footer-row">
          <div>
            <div class="footer-title">Medicare Hospital</div>
            <div class="footer-text">
              78 Wellness Street, Sunrise Avenue,<br>
              Green Park, Chennai-600021, India
            </div>
          </div>
          <div>
            <div class="footer-title">Terms and Conditions</div>
            <div class="footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">User Agreement</a>
              <a href="#">Appointment Policy</a>
            </div>
            <div class="footer-text" style="margin-top: 8px;">
              This demo portal is for hospital operations preview and subject to internal policy usage terms.
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  // Setup event listeners
  setupEventListeners() {
    // Auth tabs
    document.getElementById('showLogin').addEventListener('click', () => this.switchAuthTab('login'));
    document.getElementById('showSignup').addEventListener('click', () => this.switchAuthTab('signup'));

    // Auth form submissions
    document.getElementById('loginForm').addEventListener('submit', (e) => this.handleLogin(e));
    document.getElementById('signupForm').addEventListener('submit', (e) => this.handleSignup(e));

    // Password visibility toggles
    document.getElementById('showLoginPassword').addEventListener('change', (e) => {
      document.getElementById('loginPassword').type = e.target.checked ? 'text' : 'password';
    });

    document.getElementById('showSignupPassword').addEventListener('change', (e) => {
      const pwd = document.getElementById('signupPassword');
      const confirmPwd = document.getElementById('signupConfirmPassword');
      pwd.type = e.target.checked ? 'text' : 'password';
      confirmPwd.type = e.target.checked ? 'text' : 'password';
    });

    // Menu toggle
    document.getElementById('menuToggle').addEventListener('click', () => {
      document.getElementById('navLinks').classList.toggle('active');
    });

    // Search functionality
    document.getElementById('searchIcon').addEventListener('click', () => {
      document.getElementById('searchBox').classList.toggle('active');
    });

    // Appointment form
    document.getElementById('appointmentForm').addEventListener('submit', (e) => this.handleAppointment(e));

    // Machine access buttons
    document.querySelectorAll('.access-btn').forEach(btn => {
      btn.addEventListener('click', (e) => this.openMachineModal(e));
    });

    // Close modals
    document.getElementById('closeSearchModal').addEventListener('click', () => {
      document.getElementById('searchModalOverlay').classList.remove('active');
    });

    document.getElementById('closeMachineModal').addEventListener('click', () => {
      document.getElementById('machineModalOverlay').classList.remove('active');
    });

    document.getElementById('cancelMachineModal').addEventListener('click', () => {
      document.getElementById('machineModalOverlay').classList.remove('active');
    });

    document.getElementById('saveMachineAccess').addEventListener('click', () => this.saveMachineAccess());
  }

  // Auth functions
  switchAuthTab(tab) {
    const loginBtn = document.getElementById('showLogin');
    const signupBtn = document.getElementById('showSignup');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    if (tab === 'login') {
      loginBtn.classList.add('active');
      signupBtn.classList.remove('active');
      loginForm.classList.add('active');
      signupForm.classList.remove('active');
    } else {
      signupBtn.classList.add('active');
      loginBtn.classList.remove('active');
      signupForm.classList.add('active');
      loginForm.classList.remove('active');
    }
  }

  handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (email === 'admin@medicare.com' && password === 'admin123') {
      document.body.classList.remove('auth-lock');
      document.getElementById('authOverlay').classList.remove('active');
      alert('Login successful!');
    } else {
      alert('Invalid credentials. Use admin@medicare.com / admin123');
    }
  }

  handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;

    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    alert(`Account created for ${name}!`);
    this.switchAuthTab('login');
    document.getElementById('loginEmail').value = email;
  }

  // Appointment handling
  handleAppointment(e) {
    e.preventDefault();

    const patientName = document.getElementById('patientName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const department = document.getElementById('department').value;
    const doctor = document.getElementById('doctor').value;
    const slot = document.getElementById('slot').value;

    const ticket = document.getElementById('ticket');
    ticket.innerHTML = `
      <h3>✓ Appointment Confirmed!</h3>
      <p><strong>Patient:</strong> ${patientName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Department:</strong> ${department}</p>
      <p><strong>Doctor:</strong> ${doctor}</p>
      <p><strong>Time Slot:</strong> ${slot}</p>
      <p style="color: #10b981; font-weight: bold;">Appointment ID: #APP${Date.now()}</p>
    `;
    ticket.style.display = 'block';

    // Add to table
    const tableBody = document.querySelector('#appointmentsTable tbody');
    const newRow = tableBody.insertRow();
    newRow.innerHTML = `
      <td>${patientName}</td>
      <td>${doctor}</td>
      <td>${department}</td>
      <td>${slot}</td>
      <td><span style="color: #0f4c81; font-weight: bold;">Confirmed</span></td>
    `;

    document.getElementById('appointmentForm').reset();
  }

  // Machine modal
  openMachineModal(e) {
    const machineRow = e.target.closest('tr');
    const machineId = machineRow.cells[0].textContent;
    const machineName = machineRow.cells[1].textContent;

    document.getElementById('machineModalOverlay').classList.add('active');
    document.getElementById('machineModalActions').style.display = 'flex';
  }

  saveMachineAccess() {
    const staffName = document.getElementById('machineStaffName').value;
    const staffId = document.getElementById('machineStaffId').value;
    const usageDetails = document.getElementById('machineUsageDetails').value;

    if (!staffName || !staffId || !usageDetails) {
      alert('Please fill all fields');
      return;
    }

    alert(`Machine access logged for ${staffName}`);
    document.getElementById('machineModalOverlay').classList.remove('active');
    document.getElementById('machineStaffName').value = '';
    document.getElementById('machineStaffId').value = '';
    document.getElementById('machineUsageDetails').value = '';
  }

  // Initialize data and timers
  initializeData() {
    // Initialize with sample data
  }

  // Timer functionality
  initializeTimers() {
    let seconds1 = 0;
    let seconds2 = 0;

    setInterval(() => {
      seconds1++;
      const minutes1 = Math.floor(seconds1 / 60);
      const secs1 = seconds1 % 60;
      document.getElementById('timer1').textContent = 
        `${this.padTime(minutes1)}:${this.padTime(secs1)}`;
    }, 1000);

    setInterval(() => {
      seconds2++;
      const minutes2 = Math.floor(seconds2 / 60);
      const secs2 = seconds2 % 60;
      document.getElementById('timer2').textContent = 
        `${this.padTime(minutes2)}:${this.padTime(secs2)}`;
    }, 1000);
  }

  padTime(num) {
    return num < 10 ? '0' + num : num;
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new HospitalManagementSystem();
});
