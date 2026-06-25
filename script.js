function login(){

let u=document.getElementById("user").value;
let s=document.getElementById("senha").value;

if(u==="admin" && s==="1234"){

document.getElementById("loginMsg").innerHTML=
"Administrador autenticado.";

}else{

document.getElementById("loginMsg").innerHTML=
"Paciente autenticado.";

}

}

function alternarTema(){

document.body.classList.toggle("dark");

}

function marcarConsulta(){

let nome=document.getElementById("nome").value;
let esp=document.getElementById("especialidade").value;
let data=document.getElementById("data").value;
let hora=document.getElementById("hora").value;

let medico="";
let preco="";

switch(esp){

case "Cardiologia":
medico="Dr. Manuel Silva";
preco="25.000 Kz";
break;

case "Pediatria":
medico="Dra. Ana Costa";
preco="18.000 Kz";
break;

case "Ginecologia":
medico="Dra. Sofia Martins";
preco="22.000 Kz";
break;

case "Ortopedia":
medico="Dr. Pedro Gomes";
preco="28.000 Kz";
break;

default:
medico="Dr. Carlos Mendes";
preco="15.000 Kz";
}

let protocolo="NMR"+Date.now();

let consulta={
nome,
esp,
medico,
preco,
data,
hora,
protocolo
};

localStorage.setItem(
protocolo,
JSON.stringify(consulta)
);

document.getElementById("confirmacao").innerHTML=

`
<h3>Consulta Confirmada</h3>
<p>Paciente: ${nome}</p>
<p>Médico: ${medico}</p>
<p>Preço: ${preco}</p>
<p>Data: ${data}</p>
<p>Hora: ${hora}</p>
<p>Protocolo: ${protocolo}</p>
`;

atualizarDashboard();

}

function atualizarDashboard(){

let consultas=0;

for(let i=0;i<localStorage.length;i++){

if(localStorage.key(i).startsWith("NMR")){

consultas++;

}

}

document.getElementById("totalConsultas").innerHTML=
consultas;

document.getElementById("totalPacientes").innerHTML=
consultas;

}

function verHistorico(){

let texto="";

for(let i=0;i<localStorage.length;i++){

let chave=localStorage.key(i);

if(chave.startsWith("NMR")){

let c=
JSON.parse(localStorage.getItem(chave));

texto+=`

<hr>

Paciente: ${c.nome}<br>
Médico: ${c.medico}<br>
Data: ${c.data}<br>
Hora: ${c.hora}<br>

`;

}

}

document.getElementById("historico").innerHTML=
texto;

}

function cancelarConsulta(){

let protocolo=
document.getElementById("cancelarProtocolo").value;

if(localStorage.getItem(protocolo)){

localStorage.removeItem(protocolo);

alert("Consulta cancelada.");

atualizarDashboard();

}else{

alert("Protocolo não encontrado.");

}

}

function pesquisarPaciente(){

let nome=
document.getElementById("pesquisaPaciente")
.value.toLowerCase();

for(let i=0;i<localStorage.length;i++){

let chave=localStorage.key(i);

if(chave.startsWith("NMR")){

let c=
JSON.parse(localStorage.getItem(chave));

if(c.nome.toLowerCase().includes(nome)){

alert(
"Paciente encontrado: "+
c.nome+
"\nMédico: "+
c.medico
);

}

}

}

}

atualizarDashboard();
