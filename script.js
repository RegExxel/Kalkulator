 const num1Input = document.getElementById('num1');
        const num2Input = document.getElementById('num2');
        const addBtn = document.getElementById('addBtn');
        const subtractBtn = document.getElementById('subtractBtn');
        const multiplyBtn = document.getElementById('multiplyBtn');
        const divideBtn = document.getElementById('divideBtn');
        const resultBox = document.getElementById('result');
        
        // Variabel untuk menyimpan operasi yang dipilih
        let selectedOperation = null;
        
        // Fungsi untuk melakukan perhitungan
        function calculate() {
            const num1 = num1Input.value.trim();
            const num2 = num2Input.value.trim();
            
            // Validasi input
            if (num1 === "" || num2 === "" || isNaN(parseFloat(num1)) || isNaN(parseFloat(num2))) {
                resultBox.textContent = "Input tidak valid harap masukkan angka yang benar";
                resultBox.classList.add("error-message");
                return;
            }
            
            // Menghapus kelas error jika ada
            resultBox.classList.remove("error-message");
            
            const num1Value = parseFloat(num1);
            const num2Value = parseFloat(num2);
            let result = 0;
            
            switch(selectedOperation) {
                case 'add':
                    result = num1Value + num2Value;
                    break;
                case 'subtract':
                    // Menggunakan nilai mutlak untuk hasil selalu positif
                    result = Math.abs(num1Value - num2Value);
                    break;
                case 'multiply':
                    result = num1Value * num2Value;
                    break;
                case 'divide':
                    if (num2Value !== 0) {
                        result = num1Value / num2Value;
                    } else {
                        result = "Error: Tidak bisa dibagi 0";
                        resultBox.classList.add("error-message");
                    }
                    break;
                default:
                    result = 0;
            }
            
            // Animasi untuk hasil
            resultBox.style.transform = 'scale(0.95)';
            setTimeout(() => {
                resultBox.textContent = typeof result === 'number' ? result.toLocaleString() : result;
                resultBox.style.transform = 'scale(1)';
            }, 100);
        }
        
        // Event listener untuk tombol operasi
        addBtn.addEventListener('click', function() {
            selectedOperation = 'add';
            calculate();
        });
        
        subtractBtn.addEventListener('click', function() {
            selectedOperation = 'subtract';
            calculate();
        });
        
        multiplyBtn.addEventListener('click', function() {
            selectedOperation = 'multiply';
            calculate();
        });
        
        divideBtn.addEventListener('click', function() {
            selectedOperation = 'divide';
            calculate();
        });
        
        // Event listener untuk input jika pengguna menekan Enter
        num1Input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && selectedOperation) {
                calculate();
            }
        });
        
        num2Input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && selectedOperation) {
                calculate();
            }
        });
        
        // Animasi untuk tombol operasi
        document.querySelectorAll('.operation-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 100);
            });
        });