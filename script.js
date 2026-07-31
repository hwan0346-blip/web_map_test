const COMPETENCY_LABELS = [
  "학습역량",
  "진로탐색",
  "자기관리",
  "창의적사고",
  "협력소통",
  "공동체",
];

const students = [
  {
    id: "20240101",
    name: "이서연",
    grade: 1,
    classNum: 3,
    career: "의학",
    status: "done",
    competency: [82, 75, 88, 70, 85, 80],
  },
  {
    id: "20240102",
    name: "박준호",
    grade: 1,
    classNum: 1,
    career: "공학",
    status: "pending",
    competency: [78, 80, 72, 85, 68, 75],
  },
  {
    id: "20230215",
    name: "김민지",
    grade: 2,
    classNum: 5,
    career: "교육",
    status: "done",
    competency: [90, 85, 92, 78, 88, 86],
  },
  {
    id: "20230216",
    name: "최현우",
    grade: 2,
    classNum: 2,
    career: "예술",
    status: "done",
    competency: [65, 70, 75, 92, 80, 72],
  },
  {
    id: "20220308",
    name: "정수아",
    grade: 3,
    classNum: 4,
    career: "경영",
    status: "done",
    competency: [88, 90, 85, 82, 90, 88],
  },
  {
    id: "20220309",
    name: "한동훈",
    grade: 3,
    classNum: 6,
    career: "IT·SW",
    status: "pending",
    competency: [92, 88, 78, 95, 72, 70],
  },
  {
    id: "20240103",
    name: "윤채원",
    grade: 1,
    classNum: 2,
    career: "미정",
    status: "none",
    competency: [70, 55, 68, 65, 72, 70],
  },
  {
    id: "20230217",
    name: "강태양",
    grade: 2,
    classNum: 3,
    career: "법학",
    status: "done",
    competency: [85, 82, 90, 75, 78, 85],
  },
  {
    id: "20220310",
    name: "임하늘",
    grade: 3,
    classNum: 1,
    career: "간호",
    status: "done",
    competency: [80, 78, 88, 70, 85, 82],
  },
  {
    id: "20240104",
    name: "오지민",
    grade: 1,
    classNum: 4,
    career: "미정",
    status: "none",
    competency: [62, 58, 65, 60, 68, 62],
  },
];

let sessions = [
  {
    id: 1,
    studentId: "20220308",
    studentName: "정수아",
    type: "진로",
    date: "2026-07-28",
    note: "경영학과 진학 희망 확인. 대학별 입시 요강 안내 및 자기소개서 작성법 상담.",
    followup: "대학 탐방 프로그램 신청",
  },
  {
    id: 2,
    studentId: "20230216",
    studentName: "최현우",
    type: "학업",
    date: "2026-07-27",
    note: "미술 실기 성적 향상을 위한 학습 계획 수립. 포트폴리오 준비 일정 협의.",
    followup: "실기 특강 참여",
  },
  {
    id: 3,
    studentId: "20220309",
    studentName: "한동훈",
    type: "진로",
    date: "2026-07-25",
    note: "소프트웨어 개발자 진로 확정. 코딩 동아리 및 정보올림피아드 준비 상담.",
    followup: "SW 멘토링 연결",
  },
  {
    id: 4,
    studentId: "20240101",
    studentName: "이서연",
    type: "종합",
    date: "2026-07-24",
    note: "의대 진학 목표 설정. 과학·수학 심화 학습 및 봉사활동 계획 수립.",
    followup: "의료 체험 프로그램",
  },
  {
    id: 5,
    studentId: "20230215",
    studentName: "김민지",
    type: "학업",
    date: "2026-07-22",
    note: "교육학과 지원 준비. 교육 봉사 경험 정리 및 교직 적성 검사 결과 공유.",
    followup: "교육 실습 기회 탐색",
  },
  {
    id: 6,
    studentId: "20240102",
    studentName: "박준호",
    type: "심리",
    date: "2026-07-20",
    note: "진로 불안감 호소. 적성 검사 결과 기반 흥미 분야 탐색 및 정서 지원.",
    followup: "2주 후 재상담",
  },
];

const monthlyTrend = {
  labels: ["3월", "4월", "5월", "6월", "7월"],
  data: [18, 24, 32, 28, 35],
};

let charts = {};
let filteredStudents = [...students];

function avgCompetency(student) {
  return Math.round(
    student.competency.reduce((a, b) => a + b, 0) / student.competency.length
  );
}

function scoreClass(score) {
  if (score >= 80) return "high";
  if (score >= 65) return "mid";
  return "low";
}

function statusLabel(status) {
  const map = { done: "상담 완료", pending: "상담 예정", none: "미상담" };
  return map[status] || status;
}

function updateKPIs(data) {
  const avgScore =
    data.length > 0
      ? Math.round(
          data.reduce((sum, s) => sum + avgCompetency(s), 0) / data.length
        )
      : 0;

  const grade3 = data.filter((s) => s.grade === 3);
  const careerConfirmed = grade3.filter((s) => s.career !== "미정").length;
  const careerRate =
    grade3.length > 0
      ? Math.round((careerConfirmed / grade3.length) * 100)
      : 0;

  const thisMonth = sessions.filter((s) => s.date.startsWith("2026-07")).length;

  document.getElementById("kpi-students").textContent = data.length + "명";
  document.getElementById("kpi-sessions").textContent = thisMonth + "건";
  document.getElementById("kpi-avg-score").textContent = avgScore + "점";
  document.getElementById("kpi-career-rate").textContent = careerRate + "%";
}

function renderStudentTable(data) {
  const tbody = document.getElementById("student-tbody");
  document.getElementById("student-count").textContent = data.length + "명";

  if (data.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="7" class="empty-state">검색 결과가 없습니다.</td></tr>';
    return;
  }

  tbody.innerHTML = data
    .map((s) => {
      const score = avgCompetency(s);
      const cls = scoreClass(score);
      return `
        <tr>
          <td>${s.id}</td>
          <td><strong>${s.name}</strong></td>
          <td>${s.grade}학년 ${s.classNum}반</td>
          <td><span class="career-tag">${s.career}</span></td>
          <td>
            <div class="score-bar-wrap">
              <div class="score-bar">
                <div class="score-bar-fill ${cls}" style="width:${score}%"></div>
              </div>
              <span class="score-num">${score}</span>
            </div>
          </td>
          <td><span class="status-badge ${s.status}">${statusLabel(s.status)}</span></td>
          <td><button class="btn btn-sm btn-ghost" data-id="${s.id}">상세</button></td>
        </tr>
      `;
    })
    .join("");

  tbody.querySelectorAll("button[data-id]").forEach((btn) => {
    btn.addEventListener("click", () => openStudentModal(btn.dataset.id));
  });
}

function renderSessionList() {
  const list = document.getElementById("session-list");
  const sorted = [...sessions].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  list.innerHTML = sorted
    .slice(0, 6)
    .map((s) => {
      const d = new Date(s.date);
      const day = d.getDate();
      const month = d.getMonth() + 1 + "월";
      return `
        <li class="session-item">
          <div class="session-date">
            <span class="day">${day}</span>
            <span class="month">${month}</span>
          </div>
          <div class="session-info">
            <span class="session-type-tag ${s.type}">${s.type}</span>
            <strong>${s.studentName}</strong>
            <p>${s.note}</p>
          </div>
        </li>
      `;
    })
    .join("");
}

function initCompetencySelect() {
  const select = document.getElementById("competency-student-select");
  select.innerHTML = students
    .map(
      (s) =>
        `<option value="${s.id}">${s.name} (${s.grade}-${s.classNum})</option>`
    )
    .join("");

  select.addEventListener("change", () => updateRadarChart(select.value));
}

function updateRadarChart(studentId) {
  const student = students.find((s) => s.id === studentId);
  if (!student || !charts.radar) return;
  charts.radar.data.datasets[0].data = student.competency;
  charts.radar.update();
}

function initCharts() {
  Chart.defaults.font.family =
    '"Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
  Chart.defaults.color = "#64748b";

  const firstStudent = students[0];

  charts.radar = new Chart(document.getElementById("radar-chart"), {
    type: "radar",
    data: {
      labels: COMPETENCY_LABELS,
      datasets: [
        {
          label: firstStudent.name,
          data: firstStudent.competency,
          backgroundColor: "rgba(37, 99, 235, 0.15)",
          borderColor: "#2563eb",
          borderWidth: 2,
          pointBackgroundColor: "#2563eb",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          min: 0,
          max: 100,
          ticks: { stepSize: 20, font: { size: 10 } },
          pointLabels: { font: { size: 11 } },
        },
      },
      plugins: { legend: { display: false } },
    },
  });

  const careerCounts = {};
  students.forEach((s) => {
    const key = s.career === "미정" ? "미정" : s.career;
    careerCounts[key] = (careerCounts[key] || 0) + 1;
  });

  charts.career = new Chart(document.getElementById("career-chart"), {
    type: "doughnut",
    data: {
      labels: Object.keys(careerCounts),
      datasets: [
        {
          data: Object.values(careerCounts),
          backgroundColor: [
            "#2563eb",
            "#059669",
            "#7c3aed",
            "#d97706",
            "#dc2626",
            "#0891b2",
            "#64748b",
            "#db2777",
          ],
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: { boxWidth: 12, padding: 10, font: { size: 11 } },
        },
      },
    },
  });

  charts.trend = new Chart(document.getElementById("trend-chart"), {
    type: "line",
    data: {
      labels: monthlyTrend.labels,
      datasets: [
        {
          label: "상담 건수",
          data: monthlyTrend.data,
          borderColor: "#2563eb",
          backgroundColor: "rgba(37, 99, 235, 0.08)",
          fill: true,
          tension: 0.35,
          pointRadius: 5,
          pointBackgroundColor: "#2563eb",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { beginAtZero: true, ticks: { stepSize: 10 } },
      },
      plugins: { legend: { display: false } },
    },
  });

  const gradeAvgs = [1, 2, 3].map((g) => {
    const group = students.filter((s) => s.grade === g);
    if (group.length === 0) return 0;
    return Math.round(
      group.reduce((sum, s) => sum + avgCompetency(s), 0) / group.length
    );
  });

  charts.grade = new Chart(document.getElementById("grade-chart"), {
    type: "bar",
    data: {
      labels: ["1학년", "2학년", "3학년"],
      datasets: [
        {
          label: "평균 역량",
          data: gradeAvgs,
          backgroundColor: ["#93c5fd", "#2563eb", "#1e40af"],
          borderRadius: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { beginAtZero: true, max: 100, ticks: { stepSize: 20 } },
      },
      plugins: { legend: { display: false } },
    },
  });
}

function openStudentModal(studentId) {
  const student = students.find((s) => s.id === studentId);
  if (!student) return;

  const score = avgCompetency(student);
  const studentSessions = sessions
    .filter((s) => s.studentId === studentId)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  document.getElementById("modal-title").textContent = student.name + " 상세 정보";

  document.getElementById("modal-body").innerHTML = `
    <div class="detail-grid">
      <div class="detail-item">
        <label>학번</label>
        <span>${student.id}</span>
      </div>
      <div class="detail-item">
        <label>학년·반</label>
        <span>${student.grade}학년 ${student.classNum}반</span>
      </div>
      <div class="detail-item">
        <label>진로 희망</label>
        <span>${student.career}</span>
      </div>
      <div class="detail-item">
        <label>종합 역량</label>
        <span>${score}점</span>
      </div>
    </div>
    <h3 style="font-size:0.9rem;margin-bottom:0.75rem;">6대 역량 상세</h3>
    <div class="detail-competency">
      ${COMPETENCY_LABELS.map(
        (label, i) => `
        <div class="comp-row">
          <span>${label}</span>
          <div class="score-bar">
            <div class="score-bar-fill ${scoreClass(student.competency[i])}" style="width:${student.competency[i]}%"></div>
          </div>
          <span>${student.competency[i]}</span>
        </div>
      `
      ).join("")}
    </div>
    ${
      studentSessions.length > 0
        ? `<h3 style="font-size:0.9rem;margin:1.25rem 0 0.75rem;">최근 상담 (${studentSessions.length}건)</h3>
           <ul class="session-list" style="padding:0;">
             ${studentSessions
               .slice(0, 3)
               .map(
                 (s) => `
               <li class="session-item" style="padding:0.65rem 0;">
                 <div class="session-info">
                   <span class="session-type-tag ${s.type}">${s.type}</span>
                   <strong>${s.date}</strong>
                   <p>${s.note}</p>
                 </div>
               </li>
             `
               )
               .join("")}
           </ul>`
        : '<p style="margin-top:1rem;font-size:0.85rem;color:var(--muted);">아직 상담 기록이 없습니다.</p>'
    }
  `;

  document.getElementById("student-modal").showModal();
}

function applyFilters() {
  const query = document.getElementById("global-search").value.trim().toLowerCase();
  const grade = document.getElementById("grade-filter").value;

  filteredStudents = students.filter((s) => {
    const matchSearch =
      !query ||
      s.name.toLowerCase().includes(query) ||
      s.id.includes(query) ||
      s.career.toLowerCase().includes(query);
    const matchGrade = grade === "all" || s.grade === Number(grade);
    return matchSearch && matchGrade;
  });

  updateKPIs(filteredStudents);
  renderStudentTable(filteredStudents);
}

function initSessionModal() {
  const modal = document.getElementById("session-modal");
  const select = document.getElementById("session-student");

  select.innerHTML = students
    .map((s) => `<option value="${s.id}">${s.name} (${s.id})</option>`)
    .join("");

  document.getElementById("btn-new-session").addEventListener("click", () => {
    modal.showModal();
  });

  document.getElementById("session-modal-close").addEventListener("click", () => {
    modal.close();
  });

  document.getElementById("session-cancel").addEventListener("click", () => {
    modal.close();
  });

  document.getElementById("session-form").addEventListener("submit", (e) => {
    e.preventDefault();

    const studentId = document.getElementById("session-student").value;
    const student = students.find((s) => s.id === studentId);
    const type = document.getElementById("session-type").value;
    const note = document.getElementById("session-note").value;
    const followup = document.getElementById("session-followup").value;

    const newSession = {
      id: sessions.length + 1,
      studentId,
      studentName: student.name,
      type,
      date: new Date().toISOString().slice(0, 10),
      note,
      followup,
    };

    sessions.unshift(newSession);

    if (student.status === "none") {
      student.status = "done";
    } else if (student.status === "pending") {
      student.status = "done";
    }

    renderSessionList();
    applyFilters();
    modal.close();
    e.target.reset();
  });
}

function initEvents() {
  document.getElementById("global-search").addEventListener("input", applyFilters);
  document.getElementById("grade-filter").addEventListener("change", applyFilters);

  document.getElementById("modal-close").addEventListener("click", () => {
    document.getElementById("student-modal").close();
  });

  document.querySelectorAll(".nav-item").forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelectorAll(".nav-item").forEach((n) => n.classList.remove("active"));
      item.classList.add("active");

      const view = item.dataset.view;
      const titles = {
        dashboard: ["대시보드", "2026학년도 1학기 · 진로·학업 역량 상담 현황"],
        students: ["학생 관리", "학생별 역량 및 상담 상태를 관리합니다"],
        sessions: ["상담 기록", "전체 상담 이력을 확인합니다"],
        competency: ["역량 분석", "학년·분야별 역량 통계를 분석합니다"],
      };

      const [title, subtitle] = titles[view] || titles.dashboard;
      document.getElementById("page-title").textContent = title;
      document.getElementById("page-subtitle").textContent = subtitle;
    });
  });
}

function init() {
  initCharts();
  initCompetencySelect();
  initSessionModal();
  initEvents();
  updateKPIs(students);
  renderStudentTable(students);
  renderSessionList();
}

init();
