let chartInstance;
let projectsData = [
  { name: 'Project 1', progress: 50 },
  { name: 'Project 2', progress: 30 },
  { name: 'Project 3', progress: 70 }
];

let tasksData = [
  { name: 'Fix Bug #101', progress: 40 },
  { name: 'Implement Login', progress: 70 },
  { name: 'Setup CI/CD', progress: 20 }
];

let teamData = [
  { name: 'Alice', role: 'Frontend' },
  { name: 'Bob', role: 'Backend' },
  { name: 'Charlie', role: 'DevOps' }
];

let currentUser = { name: "Admin", avatar: "" };

// ---------------- Notifications ----------------
function showNotification() { alert("🔔 لديك إشعار جديد!"); }

// ---------------- Sidebar Navigation ----------------
function navigate(page) {
  document.getElementById('pageTitle').textContent = page;
  if(page === 'Dashboard') renderDashboard();
  else if(page === 'Projects') renderProjects();
  else if(page === 'Tasks') renderTasks();
  else if(page === 'Team') renderTeam();
  else if(page === 'Settings') renderSettings();
}

// ---------------- Dashboard ----------------
function renderDashboard() {
  const mainContent = document.getElementById('mainContent');
  mainContent.innerHTML = `
    <section class="card">
      <h2>مرحبًا ${currentUser.name}!</h2>
      <p>المشاريع الحالية: ${projectsData.length} | المهام المفتوحة: ${tasksData.length} | الفريق: ${teamData.length} أعضاء</p>
    </section>
    <div class="cards-grid" id="cardsGrid"></div>
    <div class="bottom-section">
      <canvas id="progressChart" class="graph"></canvas>
      <div class="cta-buttons">
        <button onclick="addTask()">➕ Add Task</button>
        <button onclick="openProject()">📂 Open Project</button>
      </div>
    </div>
  `;
  const cardsGrid = document.getElementById('cardsGrid');
  projectsData.forEach((proj, idx) => {
    const card = document.createElement('section');
    card.className = 'card';
    card.innerHTML = `${proj.name}
      <div class="progress-bar"><div class="progress-fill" style="width:${proj.progress}%"></div></div>`;
    card.onclick = () => increaseProjectProgress(idx);
    cardsGrid.appendChild(card);
  });
  initChart();
}

// ---------------- Projects ----------------
function renderProjects() {
  const mainContent = document.getElementById('mainContent');
  mainContent.innerHTML = `<div class="cards-grid" id="cardsGrid"></div>`;
  const cardsGrid = document.getElementById('cardsGrid');
  projectsData.forEach((proj, idx) => {
    const card = document.createElement('section');
    card.className = 'card';
    card.innerHTML = `${proj.name}<div class="progress-bar"><div class="progress-fill" style="width:${proj.progress}%"></div></div>`;
    card.onclick = () => increaseProjectProgress(idx);
    cardsGrid.appendChild(card);
  });
}

// ---------------- Tasks ----------------
function renderTasks() {
  const mainContent = document.getElementById('mainContent');
  mainContent.innerHTML = `<div class="cards-grid" id="tasksGrid"></div>`;
  const tasksGrid = document.getElementById('tasksGrid');
  tasksData.forEach((task, idx) => {
    const card = document.createElement('section');
    card.className = 'card';
    card.innerHTML = `${task.name}
      <div class="progress-bar"><div class="progress-fill" style="width:${task.progress}%"></div></div>
      <button class="remove-btn" onclick="removeTask(${idx})">Remove</button>`;
    tasksGrid.appendChild(card);
  });
}

// ---------------- Team ----------------
function renderTeam() {
  const mainContent = document.getElementById('mainContent');
  mainContent.innerHTML = `<div id="teamGrid"></div>`;
  const teamGrid = document.getElementById('teamGrid');
  teamData.forEach((member, idx) => {
    const card = document.createElement('section');
    card.className = 'card';
    card.innerHTML = `${member.name} - ${member.role}<button class="remove-btn" onclick="removeMember(${idx})">Remove</button>`;
    teamGrid.appendChild(card);
  });
  const addBtn = document.createElement('button');
  addBtn.textContent = "➕ Add Member";
  addBtn.onclick = addMember;
  teamGrid.appendChild(addBtn);
}

// ---------------- Settings ----------------
function renderSettings() {
  const mainContent = document.getElementById('mainContent');
  mainContent.innerHTML = `
    <section class="card">
      <h3>Account Settings</h3>
      <label>Username:</label>
      <input type="text" id="usernameInput" value="${currentUser.name}">
      <label>Avatar:</label>
      <input type="file" id="avatarInput" accept="image/*">
      <button onclick="saveSettings()">Save</button>
    </section>
    <section class="card">
      <h3>Notifications</h3>
      <p>Enable notifications</p>
      <input type="checkbox" id="notifCheck" checked>
    </section>
  `;
  document.getElementById('avatarInput').addEventListener('change', previewAvatar);
}

// ---------------- Functions ----------------
function increaseProjectProgress(idx) {
  if(projectsData[idx].progress<100) projectsData[idx].progress+=10;
  navigate('Projects'); renderDashboard(); initChart();
}

function addTask() {
  const newTask = {name:`New Task ${tasksData.length+1}`, progress:0};
  tasksData.push(newTask);
  navigate('Tasks');
}

function removeTask(idx) { tasksData.splice(idx,1); renderTasks(); }

function openProject() { alert("فتح المشروع المحدد..."); }

function removeMember(idx){ teamData.splice(idx,1); renderTeam(); }

function addMember(){
  const name = prompt("اسم العضو:"); const role=prompt("Role:");
  if(name && role) teamData.push({name,role}); renderTeam();
}

function saveSettings(){
  const usernameInput = document.getElementById('usernameInput').value;
  if(usernameInput) { currentUser.name=usernameInput; document.getElementById('username').textContent=currentUser.name; }
  alert("تم حفظ الإعدادات!");
}

function previewAvatar(event){
  const file = event.target.files[0];
  if(file){
    const reader = new FileReader();
    reader.onload = e=>{
      currentUser.avatar=e.target.result;
      document.getElementById('userAvatar').style.backgroundImage=`url(${currentUser.avatar})`;
    }
    reader.readAsDataURL(file);
  }
}

// ---------------- Chart ----------------
function initChart(){
  const ctx=document.getElementById('progressChart')?.getContext('2d');
  if(!ctx) return;
  if(chartInstance) chartInstance.destroy();
  chartInstance=new Chart(ctx,{
    type:'bar',
    data:{ labels:projectsData.map(p=>p.name), datasets:[{label:'Progress (%)',data:projectsData.map(p=>p.progress),backgroundColor:'#000'}]},
    options:{ scales:{ y:{ beginAtZero:true,max:100 } }, plugins:{legend:{display:false}} }
  });
}

// ---------------- Initialize ----------------
window.onload=()=>navigate('Dashboard');
