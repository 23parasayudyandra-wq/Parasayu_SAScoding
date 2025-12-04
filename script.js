document.addEventListener('DOMContentLoaded', () => {
    // Definisi Elemen
    const incomeInput = document.getElementById('income');
    const expenseInput = document.getElementById('expense');
    const analyzeBtn = document.getElementById('analyze-btn');
    const resultCard = document.getElementById('result-card');
    const statusText = document.getElementById('status-text');
    const savingsText = document.getElementById('savings-text');

    const targetItemInput = document.getElementById('target-item');
    const targetPriceInput = document.getElementById('target-price');
    const simulateBtn = document.getElementById('simulate-btn');
    const simulationResult = document.getElementById('simulation-result');

    let dailySavings = 0;

    // Fungsi utama Analisis - Literasi Keuangan
    analyzeBtn.addEventListener('click', () => {
        const income = parseFloat(incomeInput.value);
        const expense = parseFloat(expenseInput.value);

        if (isNaN(income) || isNaN(expense) || income < 0 || expense < 0) {
            alert("Harap masukkan angka yang valid dan positif.");
            return;
        }

        dailySavings = income - expense;
        
        // Tampilkan kartu hasil dengan efek tenang (inovatif)
        resultCard.classList.remove('hidden');
        resultCard.style.opacity = 0;
        setTimeout(() => {
            resultCard.style.transition = "opacity 0.5s ease";
            resultCard.style.opacity = 1;
        }, 10);

        // Logika Percabangan Cerita Finansial
        if (dailySavings < 0) {
            statusText.innerText = "🚨 Kamu boros banget!";
            statusText.className = "boros";
            savingsText.innerText = `Pengeluaranmu lebih besar Rp ${Math.abs(dailySavings).toLocaleString('id-ID')} dari uang sakumu. Bahaya!`;
        } else if (dailySavings === 0) {
            statusText.innerText = "⚖️ Pas-pasan!";
            statusText.className = "";
            savingsText.innerText = "Uang saku habis tak bersisa. Kamu tidak bisa menabung.";
        } else {
            statusText.innerText = "🎉 Wah, hemat!";
            statusText.className = "hemat";
            savingsText.innerText = `Kamu bisa menabung Rp ${dailySavings.toLocaleString('id-ID')} per hari. Pertahankan!`;
        }
        
        // Reset simulasi sebelumnya
        simulationResult.innerText = "";
    });

    // Fungsi Simulasi Menabung
    simulateBtn.addEventListener('click', () => {
        const item = targetItemInput.value || "barang impianmu";
        const price = parseFloat(targetPriceInput.value);

        if (isNaN(price) || price <= 0) {
            alert("Harap masukkan harga barang yang valid.");
                return;
        }

        if (dailySavings <= 0) {
            simulationResult.innerText = `Yah, gimana mau beli ${item}, kalau nabung aja belum bisa? Atur ulang pengeluaranmu dulu ya.`;
            return;
        }

        // Hitung logika waktu
        const daysNeeded = Math.ceil(price / dailySavings);
        const monthsNeeded = (daysNeeded / 30).toFixed(1);

        // Hasil Cerita Interaktif
        simulationResult.innerText = `Dengan menabung Rp ${dailySavings.toLocaleString('id-ID')} per hari, kamu bisa beli ${item} seharga Rp ${price.toLocaleString('id-ID')} dalam ${daysNeeded} hari (sekitar ${monthsNeeded} bulan)!`;
    });
});