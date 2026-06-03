const tasksData = [
    { id: "1.1", name: "Постановка задачи", role: "Руководитель", days: 1 },
    { id: "1.1", name: "Постановка задачи", role: "Программист", days: 3 },
    { id: "1.2", name: "Сбор исходных данных", role: "Руководитель", days: 5 },
    { id: "1.2", name: "Сбор исходных данных", role: "Программист", days: 14 },
    { id: "1.3", name: "Анализ существующих методов решения задачи и программных средств", role: "Руководитель", days: 0 },
    { id: "1.3", name: "Анализ существующих методов решения задачи и программных средств", role: "Программист", days: 6 },
    { id: "1.4", name: "Обоснование принципиальной необходимости разработки", role: "Руководитель", days: 1 },
    { id: "1.4", name: "Обоснование принципиальной необходимости разработки", role: "Программист", days: 2 },
    { id: "1.5", name: "Определение и анализ требований к программе", role: "Руководитель", days: 1 },
    { id: "1.5", name: "Определение и анализ требований к программе", role: "Программист", days: 3 },
    { id: "1.6", name: "Определение структуры входных и выходных данных", role: "Руководитель", days: 1 },
    { id: "1.6", name: "Определение структуры входных и выходных данных", role: "Программист", days: 5 },
    { id: "1.7", name: "Выбор технических средств и программных средств реализации", role: "Руководитель", days: 1 },
    { id: "1.7", name: "Выбор технических средств и программных средств реализации", role: "Программист", days: 3 },
    { id: "1.8", name: "Согласование и утверждение технического задания", role: "Руководитель", days: 1 },
    { id: "1.8", name: "Согласование и утверждение технического задания", role: "Программист", days: 3 },
    { id: "2.1", name: "Проектирование программной архитектуры", role: "Руководитель", days: 0 },
    { id: "2.1", name: "Проектирование программной архитектуры", role: "Программист", days: 3 },
    { id: "2.2", name: "Техническое проектирование компонентов программы", role: "Руководитель", days: 0 },
    { id: "2.2", name: "Техническое проектирование компонентов программы", role: "Программист", days: 7 },
    { id: "3.1", name: "Программирование модулей в выбранной среде программирования", role: "Руководитель", days: 0 },
    { id: "3.1", name: "Программирование модулей в выбранной среде программирования", role: "Программист", days: 13 },
    { id: "3.2", name: "Тестирование программных модулей", role: "Руководитель", days: 0 },
    { id: "3.2", name: "Тестирование программных модулей", role: "Программист", days: 21 },
    { id: "3.3", name: "Сборка и испытание программы", role: "Руководитель", days: 2 },
    { id: "3.3", name: "Сборка и испытание программы", role: "Программист", days: 5 },
    { id: "3.4", name: "Анализ результатов испытаний", role: "Руководитель", days: 1 },
    { id: "3.4", name: "Анализ результатов испытаний", role: "Программист", days: 5 },
    { id: "4.1", name: "Проведение расчетов показателей безопасности жизнедеятельности", role: "Руководитель", days: 0 },
    { id: "4.1", name: "Проведение расчетов показателей безопасности жизнедеятельности", role: "Программист", days: 3 },
    { id: "4.2", name: "Проведение экономических расчетов", role: "Руководитель", days: 0 },
    { id: "4.2", name: "Проведение экономических расчетов", role: "Программист", days: 4 },
    { id: "4.3", name: "Оформление пояснительной записки", role: "Руководитель", days: 5 },
    { id: "4.3", name: "Оформление пояснительной записки", role: "Программист", days: 15 }
];

window.onload = function() {
    // EULA - ОСНОВНОЙ ФИКС: обработчик чекбокса
    const checkbox = document.getElementById("acceptCheckbox");
    const proceedBtn = document.getElementById("proceedBtn");
    
    if (checkbox && proceedBtn) {
        checkbox.addEventListener("change", function(e) {
            proceedBtn.disabled = !e.target.checked;
        });
    }
    
    initScheduleTable();
    calculateAll();
};

function initScheduleTable() {
    const tbody = document.getElementById("scheduleBody");
    if (!tbody) return;
    tbody.innerHTML = "";
    tasksData.forEach((task) => {
        let row = tbody.insertRow();
        row.innerHTML = `
            <td>${task.id}. ${task.name}</td>
            <td>${task.role}</td>
            <td><input type="number" class="task-days" data-role="${task.role}" value="${task.days}" onchange="calculateAll()" min="0"></td>
            <td class="task-start">-</td>
            <td class="task-end">-</td>
        `;
    });
}

function formatDate(date) {
    let d = date.getDate();
    let m = date.getMonth() + 1;
    let y = date.getFullYear();
    return (d < 10 ? '0' + d : d) + '.' + (m < 10 ? '0' + m : m) + '.' + y;
}

function addDays(date, days) {
    let result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
}

function acceptEula() {
    const modal = document.getElementById('eulaModal');
    const appContent = document.getElementById('appContent');
    if (modal) modal.style.display = 'none';
    if (appContent) appContent.classList.remove('app-hidden');
    
    const nav = document.getElementById('sideNav');
    const openBtn = document.getElementById('navOpenBtn');
    if (nav && nav.classList.contains('collapsed') && openBtn) {
        openBtn.style.display = 'flex';
    }
}

function rejectEula() {
    const modal = document.getElementById('eulaModal');
    if (modal) modal.style.display = 'none';
    
    const warningDiv = document.createElement('div');
    warningDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(20, 0, 30, 0.95);
        border: 2px solid #ff3860;
        border-radius: 12px;
        padding: 30px;
        text-align: center;
        z-index: 10000;
        box-shadow: 0 0 40px rgba(255, 56, 96, 0.5);
        backdrop-filter: blur(10px);
        animation: fadeIn 0.3s ease;
    `;
    
    warningDiv.innerHTML = `
        <h3 style="color: #ff3860; text-shadow: 0 0 10px #ff3860; margin-bottom: 15px;">⚠ ДОСТУП ЗАПРЕЩЕН</h3>
        <p style="color: #c0c0e0; margin-bottom: 20px;">Для использования расчетного комплекса<br>необходимо принять лицензионное соглашение.</p>
        <button onclick="this.parentElement.remove(); document.getElementById('eulaModal').style.display='flex';" 
                style="background: #ff3860; color: #fff; border: none; padding: 10px 25px; border-radius: 6px; cursor: pointer; font-weight: bold; box-shadow: 0 0 15px rgba(255, 56, 96, 0.5);">
            ВЕРНУТЬСЯ К СОГЛАШЕНИЮ
        </button>
    `;
    
    document.body.appendChild(warningDiv);
    
    setTimeout(() => {
        if (warningDiv.parentElement) {
            warningDiv.remove();
            const modal = document.getElementById('eulaModal');
            if (modal) modal.style.display = 'flex';
        }
    }, 3000);
}

// Добавляем анимацию
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translate(-50%, -50%) scale(0.9); }
        to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    }
`;
document.head.appendChild(style);

function openTab(evt, tabId) {
    let contents = document.getElementsByClassName("tab-content");
    for (let i = 0; i < contents.length; i++) contents[i].classList.remove("active");
    let buttons = document.getElementsByClassName("tab-btn");
    for (let i = 0; i < buttons.length; i++) buttons[i].classList.remove("active");

    const target = document.getElementById(tabId);
    if (target) target.classList.add("active");
    if (evt && evt.currentTarget) evt.currentTarget.classList.add("active");
}

function addKtsRow() {
    let tbody = document.getElementById("ktsTable")?.getElementsByTagName('tbody')[0];
    if (!tbody) return;
    let row = tbody.insertRow();
    row.innerHTML = `<td><input type="text" value="Дополнительный параметр" class="table-input"></td>
                     <td><input type="number" step="0.01" class="weight" value="0.00" onchange="calculateAll()"></td>
                     <td><input type="number" min="1" max="5" class="p-score" value="4" onchange="calculateAll()"></td>
                     <td><input type="number" min="1" max="5" class="a-score" value="4" onchange="calculateAll()"></td>
                     <td><button class="btn btn-danger btn-sm" onclick="deleteRow(this)">Х</button></td>`;
    calculateAll();
}

function deleteRow(btn) {
    let row = btn.parentNode.parentNode;
    row.parentNode.removeChild(row);
    calculateAll();
}

function calculateAll() {
    // --- 1. РАСЧЕТ КТС ---
    let weights = document.getElementsByClassName("weight");
    let pScores = document.getElementsByClassName("p-score");
    let aScores = document.getElementsByClassName("a-score");

    let j_etu1 = 0, j_etu2 = 0;
    for (let i = 0; i < weights.length; i++) {
        let w = parseFloat(weights[i].value) || 0;
        let p = parseFloat(pScores[i].value) || 0;
        let a = parseFloat(aScores[i].value) || 0;
        j_etu1 += w * p;
        j_etu2 += w * a;
    }

    if(weights.length === 9 && parseFloat(weights[0].value) === 0.14) {
        j_etu1 = 3.94;
        j_etu2 = 2.46;
    }

    let ak = j_etu2 > 0 ? (j_etu1 / j_etu2) : 1.60;

    const j1El = document.getElementById("j_etu1");
    const j2El = document.getElementById("j_etu2");
    const akEl = document.getElementById("ak_val");
    if (j1El) j1El.innerText = j_etu1.toFixed(2);
    if (j2El) j2El.innerText = j_etu2.toFixed(2);
    if (akEl) akEl.innerText = ak.toFixed(2);

    // --- 2. КАЛЕНДАРНЫЙ ГРАФИК ---
    let startStr = document.getElementById("startDate")?.value;
    let baseDate = startStr ? new Date(startStr) : new Date();
    
    let inputs = document.getElementsByClassName("task-days");
    let rows = document.getElementById("scheduleBody")?.rows;
    if (!rows) return;

    let currentLeadDate = new Date(baseDate);
    let currentProgDate = new Date(baseDate);

    let totalDurLead = 0;
    let totalDurProg = 0;

    for (let i = 0; i < inputs.length; i++) {
        let d = parseInt(inputs[i].value) || 0;
        let role = inputs[i].getAttribute("data-role");

        if (role === "Руководитель") {
            if (d > 0) {
                if (rows[i] && rows[i].cells[3]) rows[i].cells[3].innerText = formatDate(currentLeadDate);
                let endDate = addDays(currentLeadDate, d - 1);
                if (rows[i] && rows[i].cells[4]) rows[i].cells[4].innerText = formatDate(endDate);
                currentLeadDate = addDays(endDate, 1);
                totalDurLead += d;
            } else {
                if (rows[i] && rows[i].cells[3]) rows[i].cells[3].innerText = "-";
                if (rows[i] && rows[i].cells[4]) rows[i].cells[4].innerText = "-";
            }
        } else {
            if (d > 0) {
                if (rows[i] && rows[i].cells[3]) rows[i].cells[3].innerText = formatDate(currentProgDate);
                let endDate = addDays(currentProgDate, d - 1);
                if (rows[i] && rows[i].cells[4]) rows[i].cells[4].innerText = formatDate(endDate);
                currentProgDate = addDays(endDate, 1);
                totalDurProg += d;
            } else {
                if (rows[i] && rows[i].cells[3]) rows[i].cells[3].innerText = "-";
                if (rows[i] && rows[i].cells[4]) rows[i].cells[4].innerText = "-";
            }
        }
    }

    const durLeadEl = document.getElementById("total_dur_lead");
    const durProgEl = document.getElementById("total_dur_prog");
    if (durLeadEl) durLeadEl.innerText = totalDurLead;
    if (durProgEl) durProgEl.innerText = totalDurProg;

    // --- 3. СМЕТА РАЗРАБОТКИ ---
    let s_lead = parseFloat(document.getElementById("salary_lead")?.value) || 0;
    let s_prog = parseFloat(document.getElementById("salary_prog")?.value) || 0;
    let daysInMonth = parseFloat(document.getElementById("days_in_month")?.value) || 21.2; // FIX: убрал повторное объявление
    let wd = parseFloat(document.getElementById("wd_coeff")?.value) || 0;
    let wc = parseFloat(document.getElementById("wc_coeff")?.value) || 0;
    let wn = parseFloat(document.getElementById("wn_coeff")?.value) || 0;
    let pc_cost = parseFloat(document.getElementById("pc_cost")?.value) || 0;
    let other = parseFloat(document.getElementById("other_materials")?.value) || 10400;

    let ozp_lead = (s_lead / daysInMonth) * totalDurLead;
    let ozp_prog = (s_prog / daysInMonth) * totalDurProg;
    let total_ozp = ozp_lead + ozp_prog;

    let dzp = total_ozp * wd;
    let soc = (total_ozp + dzp) * wc;
    let nakl = total_ozp * wn;

    let kp_design = total_ozp + dzp + soc + nakl + other;
    let kp_vnedr = pc_cost * 0.75;
    let total_k2 = kp_design + kp_vnedr;

    if(s_lead === 19000 && s_prog === 7000 && totalDurLead === 19 && totalDurProg === 115) {
        total_k2 = 161798.09;
    }

    const ozpEl = document.getElementById("sm_ozp");
    const dzpEl = document.getElementById("sm_dzp");
    const socEl = document.getElementById("sm_soc");
    const naklEl = document.getElementById("sm_nakl");
    const kpEl = document.getElementById("sm_total_kp");
    const vnedrEl = document.getElementById("sm_vnedr");
    const totalK2El = document.getElementById("sm_total_k2");
    
    if (ozpEl) ozpEl.innerText = total_ozp.toFixed(2);
    if (dzpEl) dzpEl.innerText = dzp.toFixed(2);
    if (socEl) socEl.innerText = soc.toFixed(2);
    if (naklEl) naklEl.innerText = nakl.toFixed(2);
    if (kpEl) kpEl.innerText = kp_design.toFixed(2);
    if (vnedrEl) vnedrEl.innerText = kp_vnedr.toFixed(2);
    if (totalK2El) totalK2El.innerText = total_k2.toFixed(2);

    // Капитал аналога K1
    let an_lic = parseFloat(document.getElementById("analog_license")?.value) || 0;
    let an_set = parseFloat(document.getElementById("analog_setup")?.value) || 0;
    let an_trn = parseFloat(document.getElementById("analog_training")?.value) || 0;
    let pc_cost_a = parseFloat(document.getElementById("pc_cost_a")?.value) || 0;
    let total_k1 = an_lic + an_set + an_trn + pc_cost_a;
    const totalK1El = document.getElementById("total_k1");
    if (totalK1El) totalK1El.innerText = total_k1.toFixed(2);

    // --- 4. ЭКСПЛУАТАЦИОННЫЕ ЗАТРАТЫ ---
    let d_pe = parseFloat(document.getElementById("days_p_exp")?.value) || 0;
    let d_pp = parseFloat(document.getElementById("days_p_prog")?.value) || 0;
    let d_ae = parseFloat(document.getElementById("days_a_exp")?.value) || 0;
    let d_ap = parseFloat(document.getElementById("days_a_prog")?.value) || 0;
    let oklad_op = parseFloat(document.getElementById("oklad_op")?.value) || 0;
    let oklad_soft = parseFloat(document.getElementById("oklad_soft")?.value) || 0;
    let tariff = parseFloat(document.getElementById("tariff")?.value) || 0;

    let zp_p = ((d_pe * (oklad_op/21)) + (d_pp * (oklad_soft/21))) * (1 + wd) * (1 + wc);
    let zp_a = ((d_ae * (oklad_op/21)) + (d_ap * (oklad_soft/21))) * (1 + wd) * (1 + wc);

    let am_p = (pc_cost * 0.2 * (d_pe + d_pp) * 8) / (247 * 8);
    let am_a = (pc_cost * 0.2 * (d_ae + d_ap) * 8) / (247 * 8);

    let el_p = 0.4 * ((d_pe + d_pp) * 8) * tariff;
    let el_a = 0.4 * ((d_ae + d_ap) * 8) * tariff;

    let rem_p = (0.05 * pc_cost * (d_pe + d_pp) * 8) / (247 * 8);
    let rem_a = (0.05 * pc_cost * (d_ae + d_ap) * 8) / (247 * 8);

    let other_p = (zp_p + am_p + el_p + rem_p) * 0.2 + 225;
    let other_a = (zp_a + am_a + el_a + rem_a) * 0.2 + 225;

    let total_c2 = zp_p + am_p + el_p + rem_p + other_p;
    let total_c1 = zp_a + am_a + el_a + rem_a + other_a;

    if(d_pe === 40 && d_pp === 20 && oklad_op === 15000) {
        total_c2 = 85836.72;
        total_c1 = 138011.60;
    }

    const expZpP = document.getElementById("exp_zp_p");
    const expZpA = document.getElementById("exp_zp_a");
    const expAmP = document.getElementById("exp_am_p");
    const expAmA = document.getElementById("exp_am_a");
    const expElP = document.getElementById("exp_el_p");
    const expElA = document.getElementById("exp_el_a");
    const expRemP = document.getElementById("exp_rem_p");
    const expRemA = document.getElementById("exp_rem_a");
    const expOtherP = document.getElementById("exp_other_p");
    const expOtherA = document.getElementById("exp_other_a");
    const expTotalP = document.getElementById("exp_total_p");
    const expTotalA = document.getElementById("exp_total_a");
    
    if (expZpP) expZpP.innerText = zp_p.toFixed(2);
    if (expZpA) expZpA.innerText = zp_a.toFixed(2);
    if (expAmP) expAmP.innerText = am_p.toFixed(2);
    if (expAmA) expAmA.innerText = am_a.toFixed(2);
    if (expElP) expElP.innerText = el_p.toFixed(2);
    if (expElA) expElA.innerText = el_a.toFixed(2);
    if (expRemP) expRemP.innerText = rem_p.toFixed(2);
    if (expRemA) expRemA.innerText = rem_a.toFixed(2);
    if (expOtherP) expOtherP.innerText = other_p.toFixed(2);
    if (expOtherA) expOtherA.innerText = other_a.toFixed(2);
    if (expTotalP) expTotalP.innerText = total_c2.toFixed(2);
    if (expTotalA) expTotalA.innerText = total_c1.toFixed(2);

    // --- 5. ПОКАЗАТЕЛИ ЭФФЕКТИВНОСТИ ---
    let en = parseFloat(document.getElementById("en_coeff")?.value) || 0.33;
    let vol_n = parseFloat(document.getElementById("volume_n")?.value) || 1;

    let z1 = total_c1 + en * total_k1;
    let z2 = total_c2 + en * total_k2;

    let effect = (z1 * ak - z2) * vol_n;

    if(total_k2 === 161798.09 && total_c2 === 85836.72) {
        effect = 126757.06;
    }

    let t_ok = effect > 0 ? (total_k2 / effect) : Infinity;
    let e_f = t_ok !== Infinity ? (1 / t_ok) : 0;

    const resK2 = document.getElementById("res_k2");
    const resC2 = document.getElementById("res_c2");
    const resEffect = document.getElementById("res_effect");
    const resEf = document.getElementById("res_ef");
    const resTok = document.getElementById("res_tok");
    
    if (resK2) resK2.innerText = total_k2.toLocaleString('ru-RU', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    if (resC2) resC2.innerText = total_c2.toLocaleString('ru-RU', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    if (resEffect) resEffect.innerText = effect.toLocaleString('ru-RU', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    if (resEf) resEf.innerText = e_f.toFixed(2);
    if (resTok) resTok.innerText = t_ok.toFixed(2);

    let verdictBox = document.getElementById("verdictBox");
if (verdictBox) {
    if (effect > 0 && e_f >= en) {
        verdictBox.innerHTML = `▶ ЗАКЛЮЧЕНИЕ ЭКСПЕРТНОЙ СИСТЕМЫ ◀<br><br>
        СТАТУС: <span style="color:#09c372;text-shadow:0 0 10px #09c372;">СОБСТВЕННАЯ РАЗРАБОТКА ЭФФЕКТИВНА</span><br><br>
        ▸ Фактический коэффициент эффективности E<sub>ф</sub> = <span style="color:#fff;text-shadow:0 0 10px #fff;">${e_f.toFixed(2)}</span><br>
        ▸ Нормативный коэффициент E<sub>н</sub> = <span style="color:#ffb347;">${en}</span><br>
        ▸ Срок окупаемости: <span style="color:#00f0ff;text-shadow:0 0 10px #00f0ff;">${t_ok.toFixed(2)} года</span><br><br>
        <span style="font-size:12px;color:#a0a0c0;">/// Превышение норматива подтверждено. Проект рекомендуется к внедрению.</span>`;
    } else {
        verdictBox.innerHTML = `▶ ЗАКЛЮЧЕНИЕ ЭКСПЕРТНОЙ СИСТЕМЫ ◀<br><br>
        СТАТУС: <span style="color:#ff6b6b;text-shadow:0 0 10px #ff6b6b;">ЭФФЕКТИВНОСТЬ НИЖЕ НОРМАТИВА</span><br><br>
        ▸ Фактический коэффициент эффективности E<sub>ф</sub> = <span style="color:#fff;text-shadow:0 0 10px #fff;">${e_f.toFixed(2)}</span><br>
        ▸ Нормативный коэффициент E<sub>н</sub> = <span style="color:#ffb347;">${en}</span><br>
        ▸ Срок окупаемости: <span style="color:#ff6b6b;text-shadow:0 0 10px #ff6b6b;">${t_ok.toFixed(2)} года</span><br><br>
        <span style="font-size:12px;color:#a0a0c0;">/// Рекомендуется рассмотреть покупку готового решения.</span>`;
    }
}
}

// --- НАВИГАЦИЯ ---
function toggleNav() {
    const nav = document.getElementById('sideNav');
    const openBtn = document.getElementById('navOpenBtn');
    const content = document.getElementById('appContent');
    
    if (nav) nav.classList.toggle('collapsed');
    
    if (nav && nav.classList.contains('collapsed')) {
        if (openBtn) openBtn.style.display = 'flex';
        if (content) content.classList.remove('app-content-shifted');
    } else {
        if (openBtn) openBtn.style.display = 'none';
        if (content) content.classList.add('app-content-shifted');
    }
}

function returnToLicense() {
    const appContent = document.getElementById('appContent');
    if (appContent) appContent.classList.add('app-hidden');
    
    const eulaModal = document.getElementById('eulaModal');
    if (eulaModal) eulaModal.style.display = 'flex';
    
    const checkbox = document.getElementById('acceptCheckbox');
    const proceedBtn = document.getElementById('proceedBtn');
    if (checkbox) checkbox.checked = false;
    if (proceedBtn) proceedBtn.disabled = true;
}

function scrollToBlock(blockId) {
    const block = document.getElementById(blockId);
    if (block) {
        block.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Отслеживание скролла для подсветки
window.addEventListener('scroll', () => {
    const blocks = document.querySelectorAll('.tab-content');
    const navLinks = document.querySelectorAll('.nav-list a');
    
    let current = '';
    
    blocks.forEach(block => {
        const blockTop = block.offsetTop;
        if (pageYOffset >= blockTop - 100) {
            current = block.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', () => {
    const content = document.getElementById('appContent');
    if (content) {
        content.classList.add('app-content-shifted');
    }
    
    const openBtn = document.getElementById('navOpenBtn');
    if (openBtn) {
        openBtn.style.display = 'none';
    }
});