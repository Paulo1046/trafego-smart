const TEMPO_ATRASO = 5 * 60 * 1000;

/* ====== CARREGAR DADOS ====== */
let motoristas = JSON.parse(localStorage.getItem("motoristas")) || [];
let celulares = JSON.parse(localStorage.getItem("celulares")) || [];
let entregas  = JSON.parse(localStorage.getItem("entregas"))  || [];

/* ====== SALVAR ====== */
function salvarDados() {
  localStorage.setItem("motoristas", JSON.stringify(motoristas));
  localStorage.setItem("celulares", JSON.stringify(celulares));
  localStorage.setItem("entregas", JSON.stringify(entregas));
}

/* ====== MOTORISTAS ====== */
function cadastrarMotorista() {
  if (!motoristaNome.value || !motoristaSetor.value) {
    return alert("Preencha nome e setor");
  }

  motoristas.push({
    nome: motoristaNome.value,
    setor: motoristaSetor.value
  });

  motoristaNome.value = "";
  motoristaSetor.value = "";
  salvarDados();
  atualizarTudo();
}

function excluirMotorista(i) {
  motoristas.splice(i, 1);
  salvarDados();
  atualizarTudo();
}

/* ====== CELULARES ====== */
function cadastrarCelular() {
  if (!celularPatrimonio.value) {
    return alert("Informe o patrimônio");
  }

  celulares.push({
    patrimonio: celularPatrimonio.value,
    status: "disponivel"
  });

  celularPatrimonio.value = "";
  salvarDados();
  atualizarTudo();
}

function excluirCelular(i) {
  celulares.splice(i, 1);
  salvarDados();
  atualizarTudo();
}

/* ====== ENTREGA ====== */
function entregarCelular() {
  const m = motoristas[selectMotorista.value];
  const c = celulares[selectCelular.value];

  if (!m || !c) return alert("Selecione motorista e celular");

  c.status = "em uso";

  entregas.push({
    motorista: m.nome,
    setor: m.setor,
    celular: c.patrimonio,
    hora: new Date().toISOString(),
    status: "⏳ Aguardando"
  });

  salvarDados();
  atualizarTudo();
}

function excluirEntrega(i) {
  entregas.splice(i, 1);
  salvarDados();
  atualizarTudo();
}

function marcarIniciada(i) {
  entregas[i].status = "✅ Frota iniciada";
  salvarDados();
  atualizarTudo();
}

/* ====== TELA ====== */
function atualizarTudo() {
  atualizarSelects();
  atualizarListas();
}

function atualizarSelects() {
  selectMotorista.innerHTML = motoristas
    .map((m, i) => `<option value="${i}">${m.nome} - ${m.setor}</option>`)
    .join("");

  selectCelular.innerHTML = celulares
    .filter(c => c.status === "disponivel")
    .map((c, i) => `<option value="${i}">${c.patrimonio}</option>`)
    .join("");
}

function atualizarListas() {
  listaMotoristas.innerHTML = motoristas
    .map((m, i) => `
      <li>${m.nome} (${m.setor})
        <button onclick="excluirMotorista(${i})">❌</button>
      </li>
    `).join("");

  listaCelulares.innerHTML = celulares
    .map((c, i) => `
      <li>${c.patrimonio}
        <button onclick="excluirCelular(${i})">❌</button>
      </li>
    `).join("");

  listaEntregas.innerHTML = "";
  const agora = new Date();

  entregas.forEach((e, i) => {
    const tempo = agora - new Date(e.hora);

    if (tempo > TEMPO_ATRASO && e.status === "⏳ Aguardando") {
      e.status = "❌ Não iniciou";
      salvarDados();
    }

    listaEntregas.innerHTML += `
      <li class="entrega">
        👷 ${e.motorista} | 🏭 ${e.setor} | 📱 ${e.celular}
        <strong>${e.status}</strong>
        <button onclick="marcarIniciada(${i})">✅</button>
        <button onclick="excluirEntrega(${i})">❌</button>
      </li>
    `;
  });
}

setInterval(atualizarListas, 10000);
atualizarTudo();
