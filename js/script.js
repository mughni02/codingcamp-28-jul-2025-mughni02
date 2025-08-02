
// Memanggil fungsi sapaan selamat datang saat halaman dimuat
welcomeMessage();

// Fungsi untuk menampilkan sapaan selamat datang
function welcomeMessage() {
    // Prompt the user for their name and display it in the welcome speech element
    const popup = prompt('Please enter your name:');

    // If the user provides a name, display it in the welcome speech element
    if (popup) {
        // Get the welcome speech element and set its text content
        const welcomeElement = document.getElementById('welcome-speech');
        // update the text content with the user's name
        welcomeElement.textContent = popup;
    }
}

// Fungsi untuk memvalidasi dan memproses formulir
function validateForm() {
    // 1. Mengambil nilai dari semua input form
    const name = document.getElementById('name-input').value;
    const birthDate = document.getElementById('birth-date-input').value;
    const gender = document.querySelector('input[name="gender"]:checked');
    const message = document.getElementById('message-input').value;

    // 2. Validasi: Memeriksa apakah ada input yang kosong
    if (name === "" || birthDate === "" || !gender || message === "") {
        alert("Semua kolom wajib diisi!");
        return false; // Menghentikan proses submit
    }

    // Mengambil nilai dari radio button yang dipilih
    const genderValue = gender.value;

    // 3. Menampilkan hasil input ke area output
    document.getElementById('output-time').textContent = new Date().toLocaleString('id-ID');
    document.getElementById('output-name').textContent = name;
    document.getElementById('output-birth-date').textContent = birthDate;
    document.getElementById('output-gender').textContent = genderValue;
    document.getElementById('output-message').textContent = message;

    // Mencegah form melakukan reload halaman
    return false;
}