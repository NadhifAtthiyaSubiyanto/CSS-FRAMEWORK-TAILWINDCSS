function login(){

    let username =
    document.getElementById("username").value;

    let password =
    document.getElementById("password").value;

    if(username==="nadhif" && password==="123"){

        alert("Login Berhasil");

        window.location.href =
        "dashboard.html";
    }
    else{

        alert("Username atau Password Salah");

    }
}

function updateSensor(){

    let suhu =
    Math.floor(Math.random()*10)+25;

    let kelembaban =
    Math.floor(Math.random()*20)+60;

    let cahaya =
    Math.floor(Math.random()*500)+200;

    if(document.getElementById("suhu")){

        document.getElementById("suhu")
        .innerHTML = suhu+" °C";

        document.getElementById("kelembaban")
        .innerHTML = kelembaban+" %";

        document.getElementById("cahaya")
        .innerHTML = cahaya+" Lux";
    }
}

function kontrol(alat){

    let waktu =
    new Date().toLocaleTimeString();

    let li =
    document.createElement("li");

    li.className =
    "border-l-4 border-cyan-500 pl-3";

    li.innerHTML =
    waktu + " - " + alat + " diaktifkan";

    document.getElementById("logAktivitas")
    .appendChild(li);
}

if(document.getElementById("suhu")){

    updateSensor();

    setInterval(updateSensor,2000);
}
let statusPerangkat = {
    Lampu: false,
    Kipas: false,
    Pompa: false
};

function togglePerangkat(alat){

    statusPerangkat[alat] =
    !statusPerangkat[alat];

    let tombol =
    document.getElementById(
        alat.toLowerCase() + "Btn"
    );

    let waktu =
    new Date().toLocaleTimeString();

    let li =
    document.createElement("li");

    li.className =
    "border-l-4 border-cyan-500 pl-3";

    if(statusPerangkat[alat]){

        tombol.innerHTML =
        alat + " ON";

        tombol.classList.remove(
        "bg-gray-500");

        tombol.classList.add(
        "bg-green-500");

        li.innerHTML =
        waktu + " - " +
        alat + " dinyalakan";

    }else{

        tombol.innerHTML =
        alat + " OFF";

        tombol.classList.remove(
        "bg-green-500");

        tombol.classList.add(
        "bg-gray-500");

        li.innerHTML =
        waktu + " - " +
        alat + " dimatikan";
    }

    document
    .getElementById("logAktivitas")
    .appendChild(li);
}