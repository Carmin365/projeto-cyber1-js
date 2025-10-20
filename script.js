document.addEventListener('DOMContentLoaded', () => {
    const passwordInput = document.getElementById('passwordInput');
    const strengthBar = document.getElementById('strengthBar');
    const feedbackText = document.getElementById('feedbackText');

    passwordInput.addEventListener('input', () => {
        const password = passwordInput.value;
        const score = checkPasswordStrength(password);
        updateUI(score);
    });

    function checkPasswordStrength(password) {
        let score = 0;
        if (!password) {
            return 0;
        }

        // Critérios de pontuação
        if (password.length >= 8) {
            score += 1;
        }
        if (/[a-z]/.test(password)) {
            score += 1;
        }
        if (/[A-Z]/.test(password)) {
            score += 1;
        }
        if (/[0-9]/.test(password)) {
            score += 1;
        }
        if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/.test(password)) {
            score += 1;
        }

        return score;
    }

    function updateUI(score) {
        let color = '#ddd';
        let text = 'Fraca';

        if (score === 1) {
            color = '#ff4d4d';
            text = 'Muito Fraca';
        } else if (score === 2) {
            color = '#ff914d';
            text = 'Fraca';
        } else if (score === 3) {
            color = '#ffcc00';
            text = 'Média';
        } else if (score === 4) {
            color = '#79d453';
            text = 'Forte';
        } else if (score === 5) {
            color = '#00a300';
            text = 'Muito Forte';
        } else {
            text = 'Digite uma senha para verificar a força.';
        }

        strengthBar.style.width = `${(score / 5) * 100}%`;
        strengthBar.style.backgroundColor = color;
        feedbackText.textContent = text;
        feedbackText.style.color = color === '#ddd' ? '#555' : color;
    }
});