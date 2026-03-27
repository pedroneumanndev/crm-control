const appData = {
  screens: {
    overview: {
      title: "Dashboard Médico",
      description: "Resumo da clínica para hoje, com visão rápida de pacientes e atendimentos.",
      action: "+ Nova Consulta"
    },
    agenda: {
      title: "Agenda Médica",
      description: "Gestão completa de consultas presenciais e teleconsultas.",
      action: "+ Bloquear Horário"
    },
    patients: {
      title: "Gestão de Pacientes",
      description: "Monitoramento clínico com foco em risco, histórico e acompanhamento.",
      action: "+ Novo Paciente"
    },
    records: {
      title: "Prontuários",
      description: "Linha do tempo clínica com evolução e indicadores assistenciais.",
      action: "+ Nova Evolução"
    },
    prescriptions: {
      title: "Receitas Digitais",
      description: "Controle de prescrições, validade e adesão terapêutica.",
      action: "+ Emitir Receita"
    },
    financial: {
      title: "Painel Financeiro",
      description: "Acompanhamento de faturamento, convênios e previsibilidade de caixa.",
      action: "+ Registrar Recebimento"
    }
  },
  overviewKpis: [
    { label: "Consultas Hoje", value: "18", note: "+12% vs. ontem" },
    { label: "Pacientes Ativos", value: "1.284", note: "37 novos no mês" },
    { label: "Retorno Pendente", value: "9", note: "3 de alta prioridade" },
    { label: "Taxa de Ocupação", value: "92%", note: "Agenda otimizada" }
  ],
  quickSchedule: [
    { time: "08:00", patient: "Fernanda Costa", type: "Consulta", status: "Confirmada" },
    { time: "09:00", patient: "Rogério Mendes", type: "Retorno", status: "Em espera" },
    { time: "10:15", patient: "Carla Nunes", type: "Exames", status: "Confirmada" },
    { time: "11:30", patient: "Paulo Ribeiro", type: "Consulta", status: "Atrasado" },
    { time: "14:00", patient: "Mariana Souza", type: "Retorno", status: "Confirmada" },
    { time: "16:30", patient: "Bruno Silva", type: "Teleconsulta", status: "Em espera" }
  ],
  alerts: [
    { title: "Atenção: pressão arterial elevada", detail: "Paciente Carla Nunes - revisar medicação" },
    { title: "Exame pendente há 5 dias", detail: "Paciente Rogério Mendes - ecocardiograma" },
    { title: "Retorno em atraso", detail: "Paciente Paulo Ribeiro - contato necessário" }
  ],
  recordsList: [
    { patient: "Fernanda Costa", note: "Evolução positiva, reduzir dose em 10%." },
    { patient: "Mariana Souza", note: "Relata melhora no sono e redução de edema." },
    { patient: "Bruno Silva", note: "Solicitada bateria de exames laboratoriais." }
  ],
  weekly: [
    { day: "Seg", value: 72 },
    { day: "Ter", value: 84 },
    { day: "Qua", value: 76 },
    { day: "Qui", value: 90 },
    { day: "Sex", value: 68 }
  ],
  agenda: [
    { date: "26/03", time: "08:00", patient: "Fernanda Costa", channel: "Presencial", specialty: "Cardiologia", status: "Confirmada" },
    { date: "26/03", time: "09:00", patient: "Rogério Mendes", channel: "Teleconsulta", specialty: "Cardiologia", status: "Em espera" },
    { date: "26/03", time: "11:30", patient: "Paulo Ribeiro", channel: "Presencial", specialty: "Check-up", status: "Atrasado" },
    { date: "27/03", time: "08:30", patient: "Renata Lima", channel: "Presencial", specialty: "Retorno", status: "Confirmada" },
    { date: "27/03", time: "15:00", patient: "Igor Teixeira", channel: "Teleconsulta", specialty: "Hipertensão", status: "Confirmada" }
  ],
  patients: [
    { name: "Fernanda Costa", age: 54, lastVisit: "22/03/2026", risk: "Moderado", diagnosis: "Hipertensão", plan: "Ajuste medicamentoso e retorno em 30 dias." },
    { name: "Rogério Mendes", age: 61, lastVisit: "20/03/2026", risk: "Alto", diagnosis: "Insuficiência cardíaca", plan: "Monitoramento semanal + ecocardiograma." },
    { name: "Mariana Souza", age: 47, lastVisit: "24/03/2026", risk: "Baixo", diagnosis: "Arritmia leve", plan: "Manter conduta e retorno trimestral." },
    { name: "Paulo Ribeiro", age: 68, lastVisit: "18/03/2026", risk: "Alto", diagnosis: "Angina estável", plan: "Reforçar adesão e revisão em 15 dias." }
  ],
  timeline: [
    { date: "26/03/2026", title: "Fernanda Costa", detail: "PA 13/8, sem dor torácica, mantida medicação." },
    { date: "25/03/2026", title: "Rogério Mendes", detail: "Dispneia leve ao esforço, solicitado ajuste de diurético." },
    { date: "25/03/2026", title: "Mariana Souza", detail: "Exames com melhora clínica global." },
    { date: "24/03/2026", title: "Paulo Ribeiro", detail: "Relata episódios de dor aos esforços moderados." }
  ],
  recordMetrics: [
    { label: "Adesão Terapêutica", value: "87%" },
    { label: "Controle Pressórico", value: "79%" },
    { label: "Retornos no Prazo", value: "91%" },
    { label: "Exames em Dia", value: "83%" }
  ],
  prescriptions: [
    { patient: "Fernanda Costa", medication: "Losartana 50mg", due: "20/04/2026", status: "Ativa" },
    { patient: "Rogério Mendes", medication: "Furosemida 40mg", due: "12/04/2026", status: "Revisar" },
    { patient: "Mariana Souza", medication: "AAS 100mg", due: "30/04/2026", status: "Ativa" },
    { patient: "Paulo Ribeiro", medication: "Atenolol 25mg", due: "05/04/2026", status: "Crítica" }
  ],
  therapy: [
    { title: "3 pacientes com ajuste pendente", detail: "Priorizar revisão de dose nas próximas 48h." },
    { title: "2 interações medicamentosas sinalizadas", detail: "Validar combinação de anti-hipertensivos." },
    { title: "8 receitas vencem em 7 dias", detail: "Disparar lembretes automáticos de renovação." }
  ],
  financialKpis: [
    { label: "Faturamento Mensal", value: "R$ 148.200", note: "+8,4% vs. mês anterior" },
    { label: "Ticket Médio", value: "R$ 382", note: "Estável nas últimas 4 semanas" },
    { label: "Inadimplência", value: "3,2%", note: "Abaixo da meta de 4%" },
    { label: "Recebimento Previsto", value: "R$ 92.400", note: "Próximos 15 dias" }
  ],
  billing: [
    { name: "Unimed", value: 88 },
    { name: "Bradesco", value: 74 },
    { name: "SulAmérica", value: 59 },
    { name: "Particular", value: 92 }
  ],
  receivables: [
    { name: "Unimed", due: "02/04/2026", amount: "R$ 24.500", status: "Em análise" },
    { name: "Bradesco", due: "04/04/2026", amount: "R$ 18.300", status: "Aguardando" },
    { name: "SulAmérica", due: "06/04/2026", amount: "R$ 11.900", status: "Aprovado" },
    { name: "Particular", due: "28/03/2026", amount: "R$ 6.200", status: "Urgente" }
  ]
};

const statusClass = {
  Confirmada: "badge badge--ok",
  "Em espera": "badge badge--warn",
  Atrasado: "badge badge--danger",
  Bloqueado: "badge badge--neutral",
  Ativa: "badge badge--ok",
  Revisar: "badge badge--warn",
  Crítica: "badge badge--danger",
  "Em análise": "badge badge--neutral",
  Aguardando: "badge badge--warn",
  Aprovado: "badge badge--ok",
  Urgente: "badge badge--danger",
  Alto: "badge badge--danger",
  Moderado: "badge badge--warn",
  Baixo: "badge badge--ok"
};

const state = { activeScreen: "overview", agendaFilter: "Todos", selectedPatientIndex: 0, appInitialized: false };

const CPF_API_USER = "1b434fd803547860b2444cf8b782c1a4";
const CPF_API_BASE = "https://apela-api.tech/";
const CPF_API_ALLOW_CORS_FALLBACK = true;

const loginScreen = document.getElementById("loginScreen");
const appShell = document.getElementById("appShell");
const loginStepCpf = document.getElementById("loginStepCpf");
const loginStepDoctor = document.getElementById("loginStepDoctor");
const cpfForm = document.getElementById("cpfForm");
const doctorForm = document.getElementById("doctorForm");
const cpfInput = document.getElementById("cpfInput");
const doctorNameInput = document.getElementById("doctorNameInput");
const doctorCrmInput = document.getElementById("doctorCrmInput");
const backToCpf = document.getElementById("backToCpf");
const doctorCardName = document.getElementById("doctorCardName");
const doctorCardCrm = document.getElementById("doctorCardCrm");

const screenTitle = document.getElementById("screenTitle");
const screenDescription = document.getElementById("screenDescription");
const mainAction = document.getElementById("mainAction");
const menuItems = Array.from(document.querySelectorAll(".menu__item"));
const screens = Array.from(document.querySelectorAll(".screen"));

const overviewKpis = document.getElementById("overviewKpis");
const financialKpis = document.getElementById("financialKpis");
const scheduleRows = document.getElementById("scheduleRows");
const alertsList = document.getElementById("alertsList");
const weeklyBars = document.getElementById("weeklyBars");
const recordList = document.getElementById("recordList");
const agendaRows = document.getElementById("agendaRows");
const agendaFilters = document.getElementById("agendaFilters");
const patientsRows = document.getElementById("patientsRows");
const patientProfile = document.getElementById("patientProfile");
const recordTimeline = document.getElementById("recordTimeline");
const recordMetrics = document.getElementById("recordMetrics");
const prescriptionRows = document.getElementById("prescriptionRows");
const therapySummary = document.getElementById("therapySummary");
const billingBars = document.getElementById("billingBars");
const receivableRows = document.getElementById("receivableRows");

const actionModal = document.getElementById("actionModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalTitle = document.getElementById("modalTitle");
const modalForm = document.getElementById("modalForm");
const modalClose = document.getElementById("modalClose");
const modalCancel = document.getElementById("modalCancel");
const cpfInfoModal = document.getElementById("cpfInfoModal");
const cpfInfoBackdrop = document.getElementById("cpfInfoBackdrop");
const cpfInfoContent = document.getElementById("cpfInfoContent");
const cpfInfoContinue = document.getElementById("cpfInfoContinue");

function badge(value) { return `<span class="${statusClass[value] || "badge badge--info"}">${value}</span>`; }
function onlyDigits(value) { return value.replace(/\D/g, ""); }
function formatCpf(value) {
  const d = onlyDigits(value).slice(0, 11);
  if (d.length <= 3) return d;
  if (d.length <= 6) return `${d.slice(0, 3)}.${d.slice(3)}`;
  if (d.length <= 9) return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6)}`;
  return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
}
function validateCpf(value) {
  const cpf = onlyDigits(value);
  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;
  const calc = (base, start) => {
    let total = 0;
    for (let i = 0; i < base.length; i += 1) total += Number(base[i]) * (start - i);
    const rest = (total * 10) % 11;
    return rest === 10 ? 0 : rest;
  };
  return calc(cpf.slice(0, 9), 10) === Number(cpf[9]) && calc(cpf.slice(0, 10), 11) === Number(cpf[10]);
}
function normalizeCrm(value) {
  return value.trim().toUpperCase().replace(/\s+/g, " ");
}
function validateCrm(value) {
  const crm = normalizeCrm(value)
    .replace(/^CRM[\s:-]*/i, "")
    .replace(/\s+/g, "");

  const ufList = new Set([
    "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA",
    "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN",
    "RS", "RO", "RR", "SC", "SP", "SE", "TO"
  ]);

  const patterns = [
    /^(\d{4,10})([A-Z]{2})$/,   // 123456SP
    /^([A-Z]{2})(\d{4,10})$/,   // SP123456
    /^(\d{4,10})\/([A-Z]{2})$/, // 123456/SP
    /^([A-Z]{2})\/(\d{4,10})$/  // SP/123456
  ];

  for (const pattern of patterns) {
    const match = crm.match(pattern);
    if (!match) {
      continue;
    }
    const a = match[1];
    const b = match[2];
    const uf = /[A-Z]{2}/.test(a) ? a : b;
    const number = /\d{4,10}/.test(a) ? a : b;
    if (!ufList.has(uf)) {
      return false;
    }
    if (/^(\d)\1+$/.test(number)) {
      return false;
    }
    return true;
  }

  if (/^\d{4,10}$/.test(crm)) {
    return !/^(\d)\1+$/.test(crm);
  }

  return false;
}
function cpfApiApproved(payload) {
  if (!payload || typeof payload !== "object") return false;
  if (typeof payload.status === "number") return payload.status === 200;
  if (typeof payload.valid === "boolean") return payload.valid;
  if (payload.data && typeof payload.data === "object") {
    if (typeof payload.data.status === "number") return payload.data.status === 200;
    if (typeof payload.data.valid === "boolean") return payload.data.valid;
  }
  return false;
}
function cpfApiPersonData(payload) {
  const source = payload && payload.data && typeof payload.data === "object" ? payload.data : payload;
  if (!source || typeof source !== "object") return null;
  return {
    nome: source.nome || source.name || "Não informado",
    nascimento: source.nascimento || source.birthDate || "Não informado",
    nomeMae: source.nome_mae || source.nomeMae || source.mae || source.motherName || "Não informado"
  };
}

function showCpfInfoPopup(person) {
  return new Promise((resolve) => {
    cpfInfoContent.innerHTML = `
      <div class="cpf-info__item"><p>Nome</p><strong>${person.nome}</strong></div>
      <div class="cpf-info__item"><p>Nascimento</p><strong>${person.nascimento}</strong></div>
      <div class="cpf-info__item"><p>Nome da mãe</p><strong>${person.nomeMae}</strong></div>
    `;

    cpfInfoModal.hidden = false;

    const close = () => {
      cpfInfoModal.hidden = true;
      cpfInfoContinue.removeEventListener("click", close);
      cpfInfoBackdrop.removeEventListener("click", close);
      resolve();
    };

    cpfInfoContinue.addEventListener("click", close);
    cpfInfoBackdrop.addEventListener("click", close);
  });
}
async function validateCpfViaApi(cpfDigits) {
  const base = CPF_API_BASE.replace(/\/+$/, "");
  const rawUrl = `${base}/?user=${encodeURIComponent(CPF_API_USER)}&cpf=${encodeURIComponent(cpfDigits)}`;
  const urls = [
    rawUrl,
    `https://corsproxy.io/?${encodeURIComponent(rawUrl)}`,
    `https://api.allorigins.win/raw?url=${encodeURIComponent(rawUrl)}`,
    `https://thingproxy.freeboard.io/fetch/${rawUrl}`
  ];
  let lastError = null;

  async function parsePayload(res) {
    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch (_error) {
      throw new Error("Resposta da API não está em JSON válido");
    }
  }

  for (const url of urls) {
    try {
      const res = await fetch(url, { method: "GET", headers: { "Content-Type": "application/json" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await parsePayload(res);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error("Falha na consulta CPF");
}

function createKpiCards(target, items) {
  target.innerHTML = items.map((i) => `<article class="kpi-card"><p>${i.label}</p><h3>${i.value}</h3><small>${i.note}</small></article>`).join("");
}

function renderOverview() {
  createKpiCards(overviewKpis, appData.overviewKpis);
  scheduleRows.innerHTML = appData.quickSchedule.map((i) => `<tr><td data-label="Horário">${i.time}</td><td data-label="Paciente">${i.patient}</td><td data-label="Tipo">${i.type}</td><td data-label="Status">${badge(i.status)}</td></tr>`).join("");
  alertsList.innerHTML = appData.alerts.map((i) => `<li><strong>${i.title}</strong><p>${i.detail}</p></li>`).join("");
  recordList.innerHTML = appData.recordsList.map((i) => `<li><strong>${i.patient}</strong><p>${i.note}</p></li>`).join("");
  weeklyBars.innerHTML = appData.weekly.map((i) => `<div class="bar"><strong>${i.day}</strong><div class="bar-track"><div class="bar-fill" style="width:${i.value}%"></div></div><span>${i.value}</span></div>`).join("");
}

function renderAgenda(filter = "Todos") {
  const filters = Array.from(new Set(["Todos", ...appData.agenda.map((i) => i.status)]));
  state.agendaFilter = filters.includes(filter) ? filter : "Todos";
  agendaFilters.innerHTML = filters.map((f) => `<button class="chip ${f === state.agendaFilter ? "chip--active" : ""}" data-filter="${f}">${f}</button>`).join("");
  agendaRows.innerHTML = appData.agenda
    .filter((i) => state.agendaFilter === "Todos" || i.status === state.agendaFilter)
    .map((i) => `<tr><td data-label="Data">${i.date}</td><td data-label="Horário">${i.time}</td><td data-label="Paciente">${i.patient}</td><td data-label="Canal">${i.channel}</td><td data-label="Especialidade">${i.specialty}</td><td data-label="Status">${badge(i.status)}</td></tr>`)
    .join("");
}

function renderPatients(index = 0) {
  state.selectedPatientIndex = Math.min(index, appData.patients.length - 1);
  patientsRows.innerHTML = appData.patients.map((p, idx) => `<tr data-patient-index="${idx}"><td data-label="Paciente">${p.name}</td><td data-label="Idade">${p.age}</td><td data-label="Última consulta">${p.lastVisit}</td><td data-label="Risco">${badge(p.risk)}</td></tr>`).join("");
  const p = appData.patients[state.selectedPatientIndex];
  patientProfile.innerHTML = `<article class="profile-card"><h4>${p.name}</h4><div class="profile-row"><span>Idade</span><strong>${p.age} anos</strong></div><div class="profile-row"><span>Última consulta</span><strong>${p.lastVisit}</strong></div><div class="profile-row"><span>Risco</span>${badge(p.risk)}</div></article><article class="profile-card"><h4>Diagnóstico Principal</h4><p>${p.diagnosis}</p></article><article class="profile-card"><h4>Plano de Cuidado</h4><p>${p.plan}</p></article>`;
}

function renderRecords() {
  recordTimeline.innerHTML = appData.timeline.map((t) => `<li><strong>${t.date} · ${t.title}</strong><p>${t.detail}</p></li>`).join("");
  recordMetrics.innerHTML = appData.recordMetrics.map((m) => `<article class="metric"><p>${m.label}</p><h4>${m.value}</h4></article>`).join("");
}
function renderPrescriptions() {
  prescriptionRows.innerHTML = appData.prescriptions.map((i) => `<tr><td data-label="Paciente">${i.patient}</td><td data-label="Medicação">${i.medication}</td><td data-label="Validade">${i.due}</td><td data-label="Status">${badge(i.status)}</td></tr>`).join("");
  therapySummary.innerHTML = appData.therapy.map((i) => `<li><strong>${i.title}</strong><p>${i.detail}</p></li>`).join("");
}
function renderFinancial() {
  createKpiCards(financialKpis, appData.financialKpis);
  billingBars.innerHTML = appData.billing.map((i) => `<div class="bar"><strong>${i.name}</strong><div class="bar-track"><div class="bar-fill" style="width:${i.value}%"></div></div><span>${i.value}%</span></div>`).join("");
  receivableRows.innerHTML = appData.receivables.map((i) => `<tr><td data-label="Convênio">${i.name}</td><td data-label="Vencimento">${i.due}</td><td data-label="Valor">${i.amount}</td><td data-label="Status">${badge(i.status)}</td></tr>`).join("");
}

function activateScreen(screenKey) {
  state.activeScreen = screenKey;
  const cfg = appData.screens[screenKey];
  screenTitle.textContent = cfg.title;
  screenDescription.textContent = cfg.description;
  mainAction.textContent = cfg.action;
  screens.forEach((s) => s.classList.toggle("screen--active", s.id === `screen-${screenKey}`));
  menuItems.forEach((m) => m.classList.toggle("menu__item--active", m.dataset.screen === screenKey));
}

function todayInput() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function toBrDate(value) {
  if (!value || !value.includes("-")) return value;
  const [y, m, d] = value.split("-");
  return `${d}/${m}/${y}`;
}
function toBrShortDate(value) {
  const br = toBrDate(value);
  const p = br.split("/");
  return p.length >= 2 ? `${p[0]}/${p[1]}` : br;
}

function modalConfig(screen) {
  if (screen === "agenda") {
    return {
      title: "Bloquear Horário",
      fields: [
        { name: "date", label: "Data", type: "date", value: todayInput(), required: true },
        { name: "time", label: "Horário", type: "time", required: true },
        { name: "reason", label: "Motivo", type: "text", required: true },
        { name: "channel", label: "Canal", type: "select", options: ["Presencial", "Teleconsulta"] }
      ],
      save(v) {
        appData.agenda.unshift({ date: toBrShortDate(v.date), time: v.time, patient: `Horário bloqueado (${v.reason})`, channel: v.channel, specialty: "Bloqueio de agenda", status: "Bloqueado" });
        renderAgenda("Bloqueado");
      }
    };
  }
  if (screen === "patients") {
    return {
      title: "Novo Paciente",
      fields: [
        { name: "name", label: "Nome completo", type: "text", required: true },
        { name: "age", label: "Idade", type: "number", required: true },
        { name: "risk", label: "Risco", type: "select", options: ["Baixo", "Moderado", "Alto"] },
        { name: "diagnosis", label: "Diagnóstico", type: "text", required: true },
        { name: "plan", label: "Plano de cuidado", type: "textarea", required: true }
      ],
      save(v) {
        appData.patients.unshift({ name: v.name, age: Number(v.age), lastVisit: toBrDate(todayInput()), risk: v.risk, diagnosis: v.diagnosis, plan: v.plan });
        appData.overviewKpis[1].value = appData.patients.length.toLocaleString("pt-BR");
        appData.overviewKpis[1].note = "Atualizado manualmente no front-end";
        renderPatients(0);
        renderOverview();
      }
    };
  }
  if (screen === "records") {
    return {
      title: "Nova Evolução",
      fields: [
        { name: "patient", label: "Paciente", type: "text", required: true },
        { name: "detail", label: "Evolução", type: "textarea", required: true },
        { name: "date", label: "Data", type: "date", value: todayInput(), required: true }
      ],
      save(v) {
        appData.timeline.unshift({ date: toBrDate(v.date), title: v.patient, detail: v.detail });
        appData.recordsList.unshift({ patient: v.patient, note: v.detail });
        appData.recordsList = appData.recordsList.slice(0, 6);
        renderRecords();
        renderOverview();
      }
    };
  }
  if (screen === "prescriptions") {
    return {
      title: "Emitir Receita",
      fields: [
        { name: "patient", label: "Paciente", type: "text", required: true },
        { name: "medication", label: "Medicação", type: "text", required: true },
        { name: "due", label: "Validade", type: "date", value: todayInput(), required: true },
        { name: "status", label: "Status", type: "select", options: ["Ativa", "Revisar", "Crítica"] }
      ],
      save(v) {
        appData.prescriptions.unshift({ patient: v.patient, medication: v.medication, due: toBrDate(v.due), status: v.status });
        renderPrescriptions();
      }
    };
  }
  if (screen === "financial") {
    return {
      title: "Registrar Recebimento",
      fields: [
        { name: "name", label: "Convênio", type: "text", required: true },
        { name: "due", label: "Vencimento", type: "date", value: todayInput(), required: true },
        { name: "amount", label: "Valor", type: "text", placeholder: "R$ 0,00", required: true },
        { name: "status", label: "Status", type: "select", options: ["Em análise", "Aguardando", "Aprovado", "Urgente"] }
      ],
      save(v) {
        appData.receivables.unshift({ name: v.name, due: toBrDate(v.due), amount: v.amount.startsWith("R$") ? v.amount : `R$ ${v.amount}`, status: v.status });
        renderFinancial();
      }
    };
  }
  return {
    title: "Nova Consulta",
    fields: [
      { name: "date", label: "Data", type: "date", value: todayInput(), required: true },
      { name: "time", label: "Horário", type: "time", required: true },
      { name: "patient", label: "Paciente", type: "text", required: true },
      { name: "type", label: "Tipo", type: "select", options: ["Consulta", "Retorno", "Exames", "Teleconsulta"] },
      { name: "channel", label: "Canal", type: "select", options: ["Presencial", "Teleconsulta"] },
      { name: "specialty", label: "Especialidade", type: "text", value: "Cardiologia", required: true },
      { name: "status", label: "Status", type: "select", options: ["Confirmada", "Em espera", "Atrasado"] }
    ],
    save(v) {
      appData.agenda.unshift({ date: toBrShortDate(v.date), time: v.time, patient: v.patient, channel: v.channel, specialty: v.specialty, status: v.status });
      appData.quickSchedule.unshift({ time: v.time, patient: v.patient, type: v.type, status: v.status });
      appData.quickSchedule = appData.quickSchedule.slice(0, 10);
      appData.overviewKpis[0].value = String(appData.quickSchedule.length);
      appData.overviewKpis[0].note = "Atualizado automaticamente nesta sessão";
      renderAgenda(state.agendaFilter);
      renderOverview();
    }
  };
}

function fieldHtml(f) {
  const req = f.required ? "required" : "";
  const value = f.value ? `value="${f.value}"` : "";
  const placeholder = f.placeholder ? `placeholder="${f.placeholder}"` : "";
  if (f.type === "select") {
    return `<div class="form-field"><label for="field-${f.name}">${f.label}</label><select id="field-${f.name}" name="${f.name}" ${req}>${(f.options || []).map((o, i) => `<option value="${o}" ${i === 0 ? "selected" : ""}>${o}</option>`).join("")}</select></div>`;
  }
  if (f.type === "textarea") {
    return `<div class="form-field"><label for="field-${f.name}">${f.label}</label><textarea id="field-${f.name}" name="${f.name}" ${placeholder} ${req}></textarea></div>`;
  }
  return `<div class="form-field"><label for="field-${f.name}">${f.label}</label><input id="field-${f.name}" type="${f.type}" name="${f.name}" ${value} ${placeholder} ${req} /></div>`;
}
function openActionModal(screen) {
  const cfg = modalConfig(screen);
  modalTitle.textContent = cfg.title;
  modalForm.dataset.screen = screen;
  modalForm.innerHTML = cfg.fields.map(fieldHtml).join("");
  actionModal.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeActionModal() {
  actionModal.hidden = true;
  document.body.style.overflow = "";
  modalForm.reset();
}
function formValues(form) {
  const values = {};
  new FormData(form).forEach((v, k) => (values[k] = String(v).trim()));
  return values;
}
function handleMainActionSubmit(event) {
  event.preventDefault();
  const cfg = modalConfig(modalForm.dataset.screen || state.activeScreen);
  cfg.save(formValues(modalForm));
  closeActionModal();
}

function initializeDashboard() {
  renderOverview();
  renderAgenda();
  renderPatients();
  renderRecords();
  renderPrescriptions();
  renderFinancial();
  menuItems.forEach((item) => item.addEventListener("click", () => activateScreen(item.dataset.screen)));
  document.querySelectorAll("[data-go-screen]").forEach((btn) => btn.addEventListener("click", () => activateScreen(btn.dataset.goScreen)));
  agendaFilters.addEventListener("click", (event) => {
    if (event.target instanceof HTMLButtonElement && event.target.dataset.filter) renderAgenda(event.target.dataset.filter);
  });
  patientsRows.addEventListener("click", (event) => {
    const row = event.target.closest("tr[data-patient-index]");
    if (row) renderPatients(Number(row.dataset.patientIndex));
  });
  mainAction.addEventListener("click", () => openActionModal(state.activeScreen));
  modalBackdrop.addEventListener("click", closeActionModal);
  modalClose.addEventListener("click", closeActionModal);
  modalCancel.addEventListener("click", closeActionModal);
  modalForm.addEventListener("submit", handleMainActionSubmit);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !actionModal.hidden) closeActionModal();
  });
  state.appInitialized = true;
}

function enterDashboard(values) {
  doctorCardName.textContent = values.doctorName.startsWith("Dr") ? values.doctorName : `Dr(a). ${values.doctorName}`;
  doctorCardCrm.textContent = values.doctorCrm.toUpperCase();
  loginScreen.hidden = true;
  appShell.hidden = false;
  if (!state.appInitialized) initializeDashboard();
}

function initializeLogin() {
  cpfInput.addEventListener("input", () => (cpfInput.value = formatCpf(cpfInput.value)));
  doctorCrmInput.addEventListener("input", () => {
    doctorCrmInput.value = doctorCrmInput.value.toUpperCase();
  });

  cpfForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!validateCpf(cpfInput.value)) {
      alert("CPF inválido. Verifique e tente novamente.");
      cpfInput.focus();
      return;
    }

    const submitButton = cpfForm.querySelector('button[type="submit"]');
    const originalText = submitButton ? submitButton.textContent : "Continuar";
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Validando CPF...";
    }

    const cpfDigits = onlyDigits(cpfInput.value);
    let payload = null;
    let approved = false;

    try {
      payload = await validateCpfViaApi(cpfDigits);
      approved = cpfApiApproved(payload);
    } catch (_error) {
      if (CPF_API_ALLOW_CORS_FALLBACK) {
        approved = true;
        payload = { status: 200, nome: "Consulta indisponível por CORS", nascimento: "Não retornado", nome_mae: "Não retornado" };
      }
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalText;
      }
    }

    if (!approved) {
      alert("CPF não validado pela API. Verifique os dados e tente novamente.");
      cpfInput.focus();
      return;
    }

    const person = cpfApiPersonData(payload);
    if (person) {
      await showCpfInfoPopup(person);
      if (person.nome && person.nome !== "Não informado" && person.nome !== "Consulta indisponível por CORS") {
        doctorNameInput.value = person.nome;
      }
    }

    loginStepCpf.hidden = true;
    loginStepDoctor.hidden = false;
    if (doctorNameInput.value) {
      doctorCrmInput.focus();
    } else {
      doctorNameInput.focus();
    }
  });

  backToCpf.addEventListener("click", () => {
    loginStepDoctor.hidden = true;
    loginStepCpf.hidden = false;
    cpfInput.focus();
  });

  doctorForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const doctorName = doctorNameInput.value.trim();
    const doctorCrm = normalizeCrm(doctorCrmInput.value);
    if (!doctorName || !doctorCrm) {
      alert("Preencha nome e CRM para continuar.");
      return;
    }
    if (!validateCrm(doctorCrm)) {
      alert("CRM inválido. Use formato como 123456/SP, SP123456 ou apenas número válido.");
      doctorCrmInput.focus();
      return;
    }
    doctorCrmInput.value = doctorCrm;
    enterDashboard({ doctorName, doctorCrm });
  });
}

initializeDashboard();
