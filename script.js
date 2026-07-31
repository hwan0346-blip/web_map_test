const COMPETENCY_LABELS = [
  "학습역량",
  "진로탐색",
  "자기관리",
  "창의적사고",
  "협력소통",
  "공동체",
];

const students = [
  { id: "20240101", name: "이서연", grade: 1, classNum: 3, career: "의학", status: "done", competency: [82, 75, 88, 70, 85, 80] },
  { id: "20240102", name: "박준호", grade: 1, classNum: 1, career: "공학", status: "pending", competency: [78, 80, 72, 85, 68, 75] },
  { id: "20230215", name: "김민지", grade: 2, classNum: 5, career: "교육", status: "done", competency: [90, 85, 92, 78, 88, 86] },
  { id: "20230216", name: "최현우", grade: 2, classNum: 2, career: "예술", status: "done", competency: [65, 70, 75, 92, 80, 72] },
  { id: "20220308", name: "정수아", grade: 3, classNum: 4, career: "경영", status: "done", competency: [88, 90, 85, 82, 90, 88] },
  { id: "20220309", name: "한동훈", grade: 3, classNum: 6, career: "IT·SW", status: "pending", competency: [92, 88, 78, 95, 72, 70] },
  { id: "20240103", name: "윤채원", grade: 1, classNum: 2, career: "미정", status: "none", competency: [70, 55, 68, 65, 72, 70] },
  { id: "20230217", name: "강태양", grade: 2, classNum: 3, career: "법학", status: "done", competency: [85, 82, 90, 75, 78, 85] },
  { id: "20220310", name: "임하늘", grade: 3, classNum: 1, career: "간호", status: "done", competency: [80, 78, 88, 70, 85, 82] },
  { id: "20240104", name: "오지민", grade: 1, classNum: 4, career: "미정", status: "none", competency: [62, 58, 65, 60, 68, 62] },
];

let sessions = [
  { id: 1, studentId: "20220308", studentName: "정수아", type: "진로", date: "2026-07-28", note: "경영학과 진학 희망 확인. 대학별 입시 요강 안내 및 자기소개서 작성법 상담.", followup: "대학 탐방 프로그램 신청" },
  { id: 2, studentId: "20230216", studentName: "최현우", type: "학업", date: "2026-07-27", note: "미술 실기 성적 향상을 위한 학습 계획 수립. 포트폴리오 준비 일정 협의.", followup: "실기 특강 참여" },
  { id: 3, studentId: "20220309", studentName: "한동훈", type: "진로", date: "2026-07-25", note: "소프트웨어 개발자 진로 확정. 코딩 동아리 및 정보올림피아드 준비 상담.", followup: "SW 멘토링 연결" },
  { id: 4, studentId: "20240101", studentName: "이서연", type: "종합", date: "2026-07-24", note: "의대 진학 목표 설정. 과학·수학 심화 학습 및 봉사활동 계획 수립.", followup: "의료 체험 프로그램" },
  { id: 5, studentId: "20230215", studentName: "김민지", type: "학업", date: "2026-07-22", note: "교육학과 지원 준비. 교육 봉사 경험 정리 및 교직 적성 검사 결과 공유.", followup: "교육 실습 기회 탐색" },
  { id: 6, studentId: "20240102", studentName: "박준호", type: "심리", date: "2026-07-20", note: "진로 불안감 호소. 적성 검사 결과 기반 흥미 분야 탐색 및 정서 지원.", followup: "2주 후 재상담" },
];

let schedules = [
  { id: 1, studentId: "20240102", studentName: "박준호", type: "진로", date: "2026-07-31", time: "14:00", place: "진로상담실", status: "upcoming" },
  { id: 2, studentId: "20220309", studentName: "한동훈", type: "학업", date: "2026-08-01", time: "15:30", place: "진로상담실", status: "upcoming" },
  { id: 3, studentId: "20240103", studentName: "윤채원", type: "종합", date: "2026-08-02", time: "13:00", place: "진로상담실", status: "upcoming" },
  { id: 4, studentId: "20240104", studentName: "오지민", type: "진로", date: "2026-07-29", time: "10:00", place: "진로상담실", status: "upcoming" },
  { id: 5, studentId: "20230216", studentName: "최현우", type: "학업", date: "2026-07-30", time: "16:00", place: "미술실", status: "upcoming" },
];

const monthlyTrend = {
  labels: ["3월", "4월", "5월", "6월", "7월"],
  data: [18, 24, 32, 28, 35],
};

let charts = {};
let filteredStudents = [...students];
let currentView = "dashboard";

function avgCompetency(student) {
  return Math.round(student.competency.reduce((a, b) => a + b, 0) / student.competency.length);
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

function getStudentById(id) {
  return students.find((s) => s.id === id);
}

function getFilteredStudents() {
  const query = document.getElementById("global-search").value.trim().toLowerCase();
  const grade = document.getElementById("grade-filter").value;
  const classNum = document.getElementById("class-filter").value;
  const status = document.getElementById("status-filter").value;

  return students.filter((s) => {
    const matchSearch =
      !query ||
      s.name.toLowerCase().includes(query) ||
      s.id.includes(query) ||
      s.career.toLowerCase().includes(query);
    const matchGrade = grade === "all" || s.grade === Number(grade);
    const matchClass = classNum === "all" || s.classNum === Number(classNum);
    const matchStatus = status === "all" || s.status === status;
    return matchSearch && matchGrade && matchClass && matchStatus;
  });
}

function updateClassFilterOptions() {
  const grade = document.getElementById("grade-filter").value;
  const classFilter = document.getElementById("class-filter");
  const current = classFilter.value;

  const classes = new Set(
    students
      .filter((s) => grade === "all" || s.grade === Number(grade))
      .map((s) => s.classNum)
  );

  classFilter.innerHTML =
    '<option value="all">전체 반</option>' +
    [...classes].sort((a, b) => a - b).map((c) => `<option value="${c}">${c}반</option>`).join("");

  if ([...classes].map(String).includes(current) || current === "all") {
    classFilter.value = current;
  } else {
    classFilter.value = "all";
  }
}

function updateKPIs(data) {
  const avgScore =
    data.length > 0
      ? Math.round(data.reduce((sum, s) => sum + avgCompetency(s), 0) / data.length)
      : 0;

  const grade3 = data.filter((s) => s.grade === 3);
  const careerConfirmed = grade3.filter((s) => s.career !== "미정").length;
  const careerRate = grade3.length > 0 ? Math.round((careerConfirmed / grade3.length) * 100) : 0;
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
    tbody.innerHTML = '<tr><td colspan="7" class="empty-state">검색 결과가 없습니다.</td></tr>';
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
              <div class="score-bar"><div class="score-bar-fill ${cls}" style="width:${score}%"></div></div>
              <span class="score-num">${score}</span>
            </div>
          </td>
          <td><span class="status-badge ${s.status}">${statusLabel(s.status)}</span></td>
          <td>
            <button class="btn btn-sm btn-ghost" data-action="detail" data-id="${s.id}">상세</button>
            <button class="btn btn-sm btn-ghost" data-action="edit" data-id="${s.id}">수정</button>
          </td>
        </tr>
      `;
    })
    .join("");

  tbody.querySelectorAll("button[data-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.action === "edit") openCompetencyModal(btn.dataset.id);
      else openStudentModal(btn.dataset.id);
    });
  });
}

function renderFullStudentTable(data) {
  const tbody = document.getElementById("student-full-tbody");
  if (!tbody) return;

  if (data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="13" class="empty-state">검색 결과가 없습니다.</td></tr>';
    return;
  }

  tbody.innerHTML = data
    .map((s) => {
      const avg = avgCompetency(s);
      return `
        <tr>
          <td>${s.id}</td>
          <td><strong>${s.name}</strong></td>
          <td>${s.grade}-${s.classNum}</td>
          <td><span class="career-tag">${s.career}</span></td>
          ${s.competency.map((c) => `<td>${c}</td>`).join("")}
          <td><strong>${avg}</strong></td>
          <td><span class="status-badge ${s.status}">${statusLabel(s.status)}</span></td>
          <td><button class="btn btn-sm btn-ghost" data-id="${s.id}">수정</button></td>
        </tr>
      `;
    })
    .join("");

  tbody.querySelectorAll("button[data-id]").forEach((btn) => {
    btn.addEventListener("click", () => openCompetencyModal(btn.dataset.id));
  });
}

function renderSessionList() {
  const list = document.getElementById("session-list");
  const sorted = [...sessions].sort((a, b) => new Date(b.date) - new Date(a.date));

  list.innerHTML = sorted.slice(0, 6).map((s) => {
    const d = new Date(s.date);
    return `
      <li class="session-item">
        <div class="session-date">
          <span class="day">${d.getDate()}</span>
          <span class="month">${d.getMonth() + 1}월</span>
        </div>
        <div class="session-info">
          <span class="session-type-tag ${s.type}">${s.type}</span>
          <strong>${s.studentName}</strong>
          <p>${s.note}</p>
        </div>
      </li>
    `;
  }).join("");
}

function renderFullSessionTable() {
  const tbody = document.getElementById("session-full-tbody");
  if (!tbody) return;

  const typeFilter = document.getElementById("session-type-filter").value;
  const data = getFilteredStudents();
  const studentIds = new Set(data.map((s) => s.id));

  let filtered = sessions.filter((s) => studentIds.has(s.studentId));
  if (typeFilter !== "all") filtered = filtered.filter((s) => s.type === typeFilter);
  filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty-state">상담 기록이 없습니다.</td></tr>';
    return;
  }

  tbody.innerHTML = filtered.map((s) => {
    const student = getStudentById(s.studentId);
    return `
      <tr>
        <td>${s.date}</td>
        <td><strong>${s.studentName}</strong></td>
        <td>${student ? student.grade + "학년 " + student.classNum + "반" : "—"}</td>
        <td><span class="session-type-tag ${s.type}">${s.type}</span></td>
        <td>${s.note}</td>
        <td>${s.followup || "—"}</td>
      </tr>
    `;
  }).join("");
}

function getAlertStudents() {
  const alerts = [];

  students.forEach((s) => {
    const avg = avgCompetency(s);
    if (avg < 65) {
      alerts.push({ student: s, reason: "low", text: `종합 역량 ${avg}점 — 보충 상담 필요` });
    } else if (s.status === "none") {
      alerts.push({ student: s, reason: "none", text: "아직 상담 이력 없음" });
    } else if (s.career === "미정" && s.grade >= 2) {
      alerts.push({ student: s, reason: "undecided", text: `${s.grade}학년 진로 미결정` });
    }
  });

  return alerts.sort((a, b) => avgCompetency(a.student) - avgCompetency(b.student));
}

function renderAlerts() {
  const list = document.getElementById("alert-list");
  const alerts = getAlertStudents();

  document.getElementById("alert-count").textContent = alerts.length + "명";

  if (alerts.length === 0) {
    list.innerHTML = '<li class="empty-state">관심 필요 학생이 없습니다 🎉</li>';
    return;
  }

  list.innerHTML = alerts.slice(0, 5).map(({ student, reason, text }) => `
    <li class="alert-item">
      <span class="alert-icon">${reason === "low" ? "📉" : reason === "none" ? "📋" : "❓"}</span>
      <div class="alert-body">
        <strong>${student.name} (${student.grade}-${student.classNum})</strong>
        <p>${text}</p>
        <span class="alert-reason ${reason}">${reason === "low" ? "역량 부족" : reason === "none" ? "미상담" : "진로 미정"}</span>
      </div>
      <button class="btn btn-sm btn-ghost" data-id="${student.id}">상담</button>
    </li>
  `).join("");

  list.querySelectorAll("button[data-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("session-student").value = btn.dataset.id;
      document.getElementById("session-modal").showModal();
    });
  });
}

function renderScheduleList() {
  const list = document.getElementById("schedule-list");
  const today = new Date("2026-07-31");
  const weekLater = new Date(today);
  weekLater.setDate(weekLater.getDate() + 7);

  const upcoming = schedules
    .filter((s) => {
      const d = new Date(s.date);
      return d >= today && d <= weekLater && s.status === "upcoming";
    })
    .sort((a, b) => new Date(a.date + "T" + a.time) - new Date(b.date + "T" + b.time));

  if (upcoming.length === 0) {
    list.innerHTML = '<li class="empty-state">이번 주 예정된 상담이 없습니다.</li>';
    return;
  }

  list.innerHTML = upcoming.slice(0, 5).map((s) => {
    const d = new Date(s.date);
    const days = ["일", "월", "화", "수", "목", "금", "토"];
    return `
      <li class="schedule-item">
        <div class="schedule-time-block">
          <span class="time">${s.time}</span>
          <span class="date">${d.getMonth() + 1}/${d.getDate()} (${days[d.getDay()]})</span>
        </div>
        <div class="schedule-detail">
          <strong>${s.studentName}</strong>
          <span>${s.type} · ${s.place}</span>
        </div>
        <span class="schedule-status upcoming">예정</span>
      </li>
    `;
  }).join("");
}

function renderFullScheduleTable() {
  const tbody = document.getElementById("schedule-full-tbody");
  if (!tbody) return;

  const sorted = [...schedules].sort(
    (a, b) => new Date(a.date + "T" + a.time) - new Date(b.date + "T" + b.time)
  );

  tbody.innerHTML = sorted.map((s) => `
    <tr>
      <td>${s.date}</td>
      <td>${s.time}</td>
      <td><strong>${s.studentName}</strong></td>
      <td><span class="session-type-tag ${s.type}">${s.type}</span></td>
      <td>${s.place}</td>
      <td><span class="schedule-status ${s.status}">${s.status === "upcoming" ? "예정" : "완료"}</span></td>
      <td>
        ${s.status === "upcoming"
          ? `<button class="btn btn-sm btn-ghost" data-complete="${s.id}">완료</button>`
          : "—"}
      </td>
    </tr>
  `).join("");

  tbody.querySelectorAll("[data-complete]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sched = schedules.find((s) => s.id === Number(btn.dataset.complete));
      if (sched) {
        sched.status = "done";
        const student = getStudentById(sched.studentId);
        if (student && student.status === "pending") student.status = "done";
        refreshAll();
      }
    });
  });
}

function renderCompetencyRank() {
  const container = document.getElementById("competency-rank");
  if (!container) return;

  container.innerHTML = COMPETENCY_LABELS.map((label, i) => {
    const sorted = [...students].sort((a, b) => a.competency[i] - b.competency[i]);
    const lowest = sorted[0];
    const highest = sorted[sorted.length - 1];
    const avg = Math.round(students.reduce((sum, s) => sum + s.competency[i], 0) / students.length);

    return `
      <div class="rank-card">
        <h4>${label}</h4>
        <div class="rank-row">
          <span class="label">최저</span>
          <span class="name">${lowest.name} (${lowest.competency[i]})</span>
        </div>
        <div class="rank-row">
          <span class="label">평균</span>
          <span class="name">${avg}점</span>
        </div>
        <div class="rank-row">
          <span class="label">최고</span>
          <span class="name">${highest.name} (${highest.competency[i]})</span>
        </div>
      </div>
    `;
  }).join("");
}

function initCompetencySelect() {
  const select = document.getElementById("competency-student-select");
  select.innerHTML = students
    .map((s) => `<option value="${s.id}">${s.name} (${s.grade}-${s.classNum})</option>`)
    .join("");
  select.addEventListener("change", () => updateRadarChart(select.value));
}

function populateStudentSelects() {
  const options = students.map((s) => `<option value="${s.id}">${s.name} (${s.id})</option>`).join("");

  ["session-student", "competency-student", "schedule-student", "compare-a", "compare-b"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.innerHTML = options;
    }
  });

  if (students.length >= 2) {
    document.getElementById("compare-b").selectedIndex = 1;
  }
}

function updateRadarChart(studentId) {
  const student = getStudentById(studentId);
  if (!student || !charts.radar) return;
  charts.radar.data.datasets[0].data = student.competency;
  charts.radar.data.datasets[0].label = student.name;
  charts.radar.update();
}

function updateCompareChart() {
  const idA = document.getElementById("compare-a").value;
  const idB = document.getElementById("compare-b").value;
  const a = getStudentById(idA);
  const b = getStudentById(idB);
  if (!a || !b || !charts.compare) return;

  charts.compare.data.datasets[0].data = a.competency;
  charts.compare.data.datasets[0].label = a.name;
  charts.compare.data.datasets[1].data = b.competency;
  charts.compare.data.datasets[1].label = b.name;
  charts.compare.update();
}

function refreshCharts() {
  if (charts.career) {
    const careerCounts = {};
    students.forEach((s) => {
      careerCounts[s.career] = (careerCounts[s.career] || 0) + 1;
    });
    charts.career.data.labels = Object.keys(careerCounts);
    charts.career.data.datasets[0].data = Object.values(careerCounts);
    charts.career.update();
  }

  if (charts.grade) {
    charts.grade.data.datasets[0].data = [1, 2, 3].map((g) => {
      const group = students.filter((s) => s.grade === g);
      return group.length ? Math.round(group.reduce((sum, s) => sum + avgCompetency(s), 0) / group.length) : 0;
    });
    charts.grade.update();
  }

  if (charts.competencyAvg) {
    charts.competencyAvg.data.datasets[0].data = COMPETENCY_LABELS.map((_, i) =>
      Math.round(students.reduce((sum, s) => sum + s.competency[i], 0) / students.length)
    );
    charts.competencyAvg.update();
  }

  if (charts.competencyGrade) {
    const grades = { high: 0, mid: 0, low: 0 };
    students.forEach((s) => {
      const avg = avgCompetency(s);
      if (avg >= 80) grades.high++;
      else if (avg >= 65) grades.mid++;
      else grades.low++;
    });
    charts.competencyGrade.data.datasets[0].data = [grades.high, grades.mid, grades.low];
    charts.competencyGrade.update();
  }

  updateCompareChart();
  updateRadarChart(document.getElementById("competency-student-select").value);
}

function initCharts() {
  Chart.defaults.font.family = '"Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
  Chart.defaults.color = "#64748b";

  const firstStudent = students[0];

  charts.radar = new Chart(document.getElementById("radar-chart"), {
    type: "radar",
    data: {
      labels: COMPETENCY_LABELS,
      datasets: [{
        label: firstStudent.name,
        data: firstStudent.competency,
        backgroundColor: "rgba(37, 99, 235, 0.15)",
        borderColor: "#2563eb",
        borderWidth: 2,
        pointBackgroundColor: "#2563eb",
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { r: { min: 0, max: 100, ticks: { stepSize: 20 } } },
      plugins: { legend: { display: false } },
    },
  });

  const careerCounts = {};
  students.forEach((s) => { careerCounts[s.career] = (careerCounts[s.career] || 0) + 1; });

  charts.career = new Chart(document.getElementById("career-chart"), {
    type: "doughnut",
    data: {
      labels: Object.keys(careerCounts),
      datasets: [{ data: Object.values(careerCounts), backgroundColor: ["#2563eb", "#059669", "#7c3aed", "#d97706", "#dc2626", "#0891b2", "#64748b", "#db2777"], borderWidth: 0 }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11 } } } },
    },
  });

  charts.trend = new Chart(document.getElementById("trend-chart"), {
    type: "line",
    data: {
      labels: monthlyTrend.labels,
      datasets: [{
        label: "상담 건수",
        data: monthlyTrend.data,
        borderColor: "#2563eb",
        backgroundColor: "rgba(37, 99, 235, 0.08)",
        fill: true,
        tension: 0.35,
        pointRadius: 5,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { beginAtZero: true } },
      plugins: { legend: { display: false } },
    },
  });

  charts.grade = new Chart(document.getElementById("grade-chart"), {
    type: "bar",
    data: {
      labels: ["1학년", "2학년", "3학년"],
      datasets: [{
        label: "평균 역량",
        data: [1, 2, 3].map((g) => {
          const group = students.filter((s) => s.grade === g);
          return group.length ? Math.round(group.reduce((sum, s) => sum + avgCompetency(s), 0) / group.length) : 0;
        }),
        backgroundColor: ["#93c5fd", "#2563eb", "#1e40af"],
        borderRadius: 6,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { beginAtZero: true, max: 100 } },
      plugins: { legend: { display: false } },
    },
  });

  charts.competencyAvg = new Chart(document.getElementById("competency-avg-chart"), {
    type: "bar",
    data: {
      labels: COMPETENCY_LABELS,
      datasets: [{
        label: "학교 평균",
        data: COMPETENCY_LABELS.map((_, i) =>
          Math.round(students.reduce((sum, s) => sum + s.competency[i], 0) / students.length)
        ),
        backgroundColor: "#2563eb",
        borderRadius: 6,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { beginAtZero: true, max: 100 } },
      plugins: { legend: { display: false } },
    },
  });

  const gradeDist = { high: 0, mid: 0, low: 0 };
  students.forEach((s) => {
    const avg = avgCompetency(s);
    if (avg >= 80) gradeDist.high++;
    else if (avg >= 65) gradeDist.mid++;
    else gradeDist.low++;
  });

  charts.competencyGrade = new Chart(document.getElementById("competency-grade-chart"), {
    type: "doughnut",
    data: {
      labels: ["우수 (80+)", "보통 (65~79)", "관심 (65미만)"],
      datasets: [{
        data: [gradeDist.high, gradeDist.mid, gradeDist.low],
        backgroundColor: ["#059669", "#d97706", "#dc2626"],
        borderWidth: 0,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11 } } } },
    },
  });

  charts.compare = new Chart(document.getElementById("compare-chart"), {
    type: "radar",
    data: {
      labels: COMPETENCY_LABELS,
      datasets: [
        { label: students[0].name, data: students[0].competency, backgroundColor: "rgba(37, 99, 235, 0.1)", borderColor: "#2563eb", borderWidth: 2 },
        { label: students[1]?.name || "", data: students[1]?.competency || [], backgroundColor: "rgba(124, 58, 237, 0.1)", borderColor: "#7c3aed", borderWidth: 2 },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { r: { min: 0, max: 100 } },
    },
  });
}

function openStudentModal(studentId) {
  const student = getStudentById(studentId);
  if (!student) return;

  const score = avgCompetency(student);
  const studentSessions = sessions
    .filter((s) => s.studentId === studentId)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  document.getElementById("modal-title").textContent = student.name + " 상세 정보";
  document.getElementById("modal-body").innerHTML = `
    <div class="detail-grid">
      <div class="detail-item"><label>학번</label><span>${student.id}</span></div>
      <div class="detail-item"><label>학년·반</label><span>${student.grade}학년 ${student.classNum}반</span></div>
      <div class="detail-item"><label>진로 희망</label><span>${student.career}</span></div>
      <div class="detail-item"><label>종합 역량</label><span>${score}점</span></div>
    </div>
    <h3 style="font-size:0.9rem;margin-bottom:0.75rem;">6대 역량 상세</h3>
    <div class="detail-competency">
      ${COMPETENCY_LABELS.map((label, i) => `
        <div class="comp-row">
          <span>${label}</span>
          <div class="score-bar"><div class="score-bar-fill ${scoreClass(student.competency[i])}" style="width:${student.competency[i]}%"></div></div>
          <span>${student.competency[i]}</span>
        </div>
      `).join("")}
    </div>
    ${studentSessions.length > 0
      ? `<h3 style="font-size:0.9rem;margin:1.25rem 0 0.75rem;">최근 상담 (${studentSessions.length}건)</h3>
         <ul class="session-list" style="padding:0;">
           ${studentSessions.slice(0, 3).map((s) => `
             <li class="session-item" style="padding:0.65rem 0;">
               <div class="session-info">
                 <span class="session-type-tag ${s.type}">${s.type}</span>
                 <strong>${s.date}</strong>
                 <p>${s.note}</p>
               </div>
             </li>
           `).join("")}
         </ul>`
      : '<p style="margin-top:1rem;font-size:0.85rem;color:var(--muted);">아직 상담 기록이 없습니다.</p>'}
    <div class="modal-actions" style="border:none;padding-top:1rem;">
      <button class="btn btn-ghost" id="modal-edit-btn" data-id="${student.id}">역량 수정</button>
      <button class="btn btn-primary" id="modal-session-btn" data-id="${student.id}">상담 등록</button>
    </div>
  `;

  document.getElementById("modal-edit-btn")?.addEventListener("click", () => {
    document.getElementById("student-modal").close();
    openCompetencyModal(studentId);
  });

  document.getElementById("modal-session-btn")?.addEventListener("click", () => {
    document.getElementById("student-modal").close();
    document.getElementById("session-student").value = studentId;
    document.getElementById("session-modal").showModal();
  });

  document.getElementById("student-modal").showModal();
}

function buildCompetencyInputs(values) {
  const container = document.getElementById("competency-inputs");
  container.innerHTML = COMPETENCY_LABELS.map((label, i) => `
    <div class="slider-row">
      <label for="comp-${i}">${label}</label>
      <input type="range" id="comp-${i}" min="0" max="100" value="${values[i]}" data-index="${i}">
      <span class="slider-value" id="comp-val-${i}">${values[i]}</span>
    </div>
  `).join("");

  container.querySelectorAll('input[type="range"]').forEach((input) => {
    input.addEventListener("input", () => {
      document.getElementById("comp-val-" + input.dataset.index).textContent = input.value;
    });
  });
}

function openCompetencyModal(studentId) {
  const student = getStudentById(studentId) || students[0];
  document.getElementById("competency-student").value = student.id;
  document.getElementById("competency-career").value = student.career;
  buildCompetencyInputs(student.competency);
  document.getElementById("competency-modal").showModal();
}

function applyFilters() {
  updateClassFilterOptions();
  filteredStudents = getFilteredStudents();
  updateKPIs(filteredStudents);
  renderStudentTable(filteredStudents);
  renderFullStudentTable(filteredStudents);
  renderFullSessionTable();
  renderAlerts();
}

function refreshAll() {
  applyFilters();
  renderSessionList();
  renderScheduleList();
  renderFullScheduleTable();
  renderCompetencyRank();
  refreshCharts();
}

function switchView(view) {
  currentView = view;
  document.querySelectorAll(".view-panel").forEach((p) => p.classList.remove("active"));
  document.getElementById("view-" + view)?.classList.add("active");

  const titles = {
    dashboard: ["대시보드", "2026학년도 1학기 · 진로·학업 역량 상담 현황"],
    students: ["학생 관리", "학생별 역량 및 상담 상태를 관리합니다"],
    sessions: ["상담 기록", "전체 상담 이력을 확인합니다"],
    competency: ["역량 분석", "학년·분야별 역량 통계를 분석합니다"],
    schedule: ["상담 일정", "예정된 상담 일정을 관리합니다"],
  };

  const [title, subtitle] = titles[view] || titles.dashboard;
  document.getElementById("page-title").textContent = title;
  document.getElementById("page-subtitle").textContent = subtitle;
}

function exportCSV(filename, headers, rows) {
  const bom = "\uFEFF";
  const csv = bom + [headers.join(","), ...rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

function exportStudents() {
  const data = getFilteredStudents();
  exportCSV(
    "학생_역량_현황.csv",
    ["학번", "이름", "학년", "반", "진로희망", ...COMPETENCY_LABELS, "평균역량", "상담상태"],
    data.map((s) => [
      s.id, s.name, s.grade, s.classNum, s.career,
      ...s.competency, avgCompetency(s), statusLabel(s.status),
    ])
  );
}

function exportSessions() {
  exportCSV(
    "상담_기록.csv",
    ["날짜", "학생", "유형", "상담내용", "후속조치"],
    sessions.map((s) => [s.date, s.studentName, s.type, s.note, s.followup || ""])
  );
}

function exportAll() {
  exportStudents();
  setTimeout(() => exportSessions(), 300);
}

function initCompetencyModal() {
  const modal = document.getElementById("competency-modal");

  document.getElementById("competency-student").addEventListener("change", (e) => {
    const student = getStudentById(e.target.value);
    if (student) {
      document.getElementById("competency-career").value = student.career;
      buildCompetencyInputs(student.competency);
    }
  });

  document.getElementById("competency-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const student = getStudentById(document.getElementById("competency-student").value);
    if (!student) return;

    student.career = document.getElementById("competency-career").value || "미정";
    student.competency = COMPETENCY_LABELS.map((_, i) =>
      Number(document.getElementById("comp-" + i).value)
    );

    modal.close();
    refreshAll();
  });

  ["competency-modal-close", "competency-cancel"].forEach((id) => {
    document.getElementById(id).addEventListener("click", () => modal.close());
  });

  ["btn-edit-competency", "btn-edit-competency-2"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", () => openCompetencyModal(students[0].id));
  });
}

function initSessionModal() {
  const modal = document.getElementById("session-modal");

  document.getElementById("btn-new-session").addEventListener("click", () => modal.showModal());
  document.getElementById("session-modal-close").addEventListener("click", () => modal.close());
  document.getElementById("session-cancel").addEventListener("click", () => modal.close());

  document.getElementById("session-form").addEventListener("submit", (e) => {
    e.preventDefault();

    const studentId = document.getElementById("session-student").value;
    const student = getStudentById(studentId);

    sessions.unshift({
      id: sessions.length + 1,
      studentId,
      studentName: student.name,
      type: document.getElementById("session-type").value,
      date: new Date().toISOString().slice(0, 10),
      note: document.getElementById("session-note").value,
      followup: document.getElementById("session-followup").value,
    });

    if (student.status === "none" || student.status === "pending") {
      student.status = "done";
    }

    modal.close();
    e.target.reset();
    refreshAll();
  });
}

function initScheduleModal() {
  const modal = document.getElementById("schedule-modal");

  ["btn-add-schedule", "btn-add-schedule-2"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", () => {
      document.getElementById("schedule-date").value = "2026-08-01";
      modal.showModal();
    });
  });

  document.getElementById("schedule-modal-close").addEventListener("click", () => modal.close());
  document.getElementById("schedule-cancel").addEventListener("click", () => modal.close());

  document.getElementById("schedule-form").addEventListener("submit", (e) => {
    e.preventDefault();

    const studentId = document.getElementById("schedule-student").value;
    const student = getStudentById(studentId);

    schedules.push({
      id: schedules.length + 1,
      studentId,
      studentName: student.name,
      type: document.getElementById("schedule-type").value,
      date: document.getElementById("schedule-date").value,
      time: document.getElementById("schedule-time").value,
      place: document.getElementById("schedule-place").value,
      status: "upcoming",
    });

    if (student.status === "none") student.status = "pending";

    modal.close();
    e.target.reset();
    refreshAll();
  });
}

function initEvents() {
  document.getElementById("global-search").addEventListener("input", applyFilters);
  document.getElementById("grade-filter").addEventListener("change", applyFilters);
  document.getElementById("class-filter").addEventListener("change", applyFilters);
  document.getElementById("status-filter").addEventListener("change", applyFilters);
  document.getElementById("session-type-filter")?.addEventListener("change", renderFullSessionTable);

  document.getElementById("modal-close").addEventListener("click", () => {
    document.getElementById("student-modal").close();
  });

  document.querySelectorAll(".nav-item").forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelectorAll(".nav-item").forEach((n) => n.classList.remove("active"));
      item.classList.add("active");
      switchView(item.dataset.view);
    });
  });

  document.getElementById("btn-export").addEventListener("click", exportAll);
  document.getElementById("btn-export-students")?.addEventListener("click", exportStudents);
  document.getElementById("btn-export-sessions")?.addEventListener("click", exportSessions);
  document.getElementById("btn-print").addEventListener("click", () => window.print());

  document.getElementById("compare-a")?.addEventListener("change", updateCompareChart);
  document.getElementById("compare-b")?.addEventListener("change", updateCompareChart);

  document.querySelector(".link-more")?.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector('[data-view="sessions"]').click();
  });
}

function init() {
  populateStudentSelects();
  initCharts();
  initCompetencySelect();
  initCompetencyModal();
  initSessionModal();
  initScheduleModal();
  initEvents();
  updateClassFilterOptions();
  refreshAll();
}

init();
