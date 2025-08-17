function showRegister() {
    document.getElementById("login").classList.remove("active");
    document.getElementById("register").classList.add("active");
}

function showLogin() {
    document.getElementById("register").classList.remove("active");
    document.getElementById("login").classList.add("active");
}

// Kayıt ol
function register() {
    let user = document.getElementById("regUser").value;
    let pass = document.getElementById("regPass").value;
    if (user && pass) {
        localStorage.setItem("user", JSON.stringify({ username: user, password: pass }));
        document.getElementById("regSuccess").style.display = "block";
    }
}

// Giriş yap
function login() {
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;
    let savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser && savedUser.username === user && savedUser.password === pass) {
        document.getElementById("login").classList.remove("active");
        document.getElementById("dashboard").classList.add("active");
        loadCharts();
    } else {
        document.getElementById("loginError").style.display = "block";
    }
}

// Chart'lar
function loadCharts() {
    new Chart(document.getElementById('salesChart'), {
        type: 'bar',
        data: {
            labels: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs'],
            datasets: [{
                label: 'Satışlar',
                data: [120, 190, 300, 250, 400],
                backgroundColor: ['#667eea', '#764ba2', '#43cea2', '#ff6a00', '#ff4b1f']
            }]
        }
    });

    new Chart(document.getElementById('usersChart'), {
        type: 'line',
        data: {
            labels: ['Pzt', 'Salı', 'Çar', 'Per', 'Cum'],
            datasets: [{
                label: 'Aktif Kullanıcılar',
                data: [5, 10, 8, 12, 15],
                borderColor: '#43cea2',
                backgroundColor: '#43cea250',
                fill: true,
                tension: 0.4
            }]
        }
    });
}

// Tablo arama
function searchTable() {
    let input = document.getElementById("search").value.toLowerCase();
    let rows = document.querySelectorAll("#userTable tr");
    rows.forEach(row => {
        row.style.display = row.innerText.toLowerCase().includes(input) ? "" : "none";
    });
}