// Tab switching
function switchTab(tabName) {
	const tabs = ['login', 'register', 'recovery'];
	const tabButtons = document.querySelectorAll('.tab-button');
	const forms = ['login-form', 'register-form', 'recovery-form'];
	tabs.forEach((tab, index) => {
		if (tab === tabName) {
			tabButtons[index].classList.add('active');
			document.getElementById(forms[index]).classList.remove('hidden');
		} else {
			tabButtons[index].classList.remove('active');
			document.getElementById(forms[index]).classList.add('hidden');
		}
	});
	hideMessage();
}
// Tab button event listeners
document.querySelectorAll('.tab-button').forEach(button => {
	button.addEventListener('click', () => {
		switchTab(button.dataset.tab);
	});
});
// Password toggle
function togglePassword(inputId) {
	const input = document.getElementById(inputId);
	input.type = input.type === 'password' ? 'text' : 'password';
}
// Password strength checker
document.getElementById('register-password')?.addEventListener('input', function (e) {
	const password = e.target.value;
	const strengthBar = document.getElementById('password-strength');
	const strengthText = document.getElementById('strength-text');
	let strength = 0;
	if (password.length >= 8) strength += 25;
	if (/[a-z]/.test(password)) strength += 25;
	if (/[A-Z]/.test(password)) strength += 25;
	if (/[0-9]/.test(password)) strength += 25;
	strengthBar.style.width = strength + '%';
	if (strength <= 25) {
		strengthBar.className = 'h-full bg-red-500 transition-all duration-300';
		strengthText.textContent = 'Слабый';
		strengthText.className = 'text-xs text-red-500';
	} else if (strength <= 50) {
		strengthBar.className = 'h-full bg-yellow-500 transition-all duration-300';
		strengthText.textContent = 'Средний';
		strengthText.className = 'text-xs text-yellow-500';
	} else if (strength <= 75) {
		strengthBar.className = 'h-full bg-blue-500 transition-all duration-300';
		strengthText.textContent = 'Хороший';
		strengthText.className = 'text-xs text-blue-500';
	} else {
		strengthBar.className = 'h-full bg-green-500 transition-all duration-300';
		strengthText.textContent = 'Отличный';
		strengthText.className = 'text-xs text-green-500';
	}
});// Show message
function showMessage(message, type = 'success') {
	const container = document.getElementById('message-container');
	const bgColor = type === 'success' ? 'bg-green-100 border-green-400 text-green-700' : 'bgred-100 border-red-400 text-red-700';
	const icon = type === 'success' ?
		'<svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00 - 1.414 1.414l2 2a1 1 0 001.414 0l4 - 4z" clip-rule="evenodd"/></svg>' :
	'<svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l - 1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414 - 1.414L11.414 10l1.293 - 1.293a1 1 0 00 - 1.414 - 1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/></svg>';
	container.innerHTML = `
	<div class="${bgColor} border px-4 py-3 rounded-lg success-message flex items-center">
	${icon}
	<span>${message}</span>
	</div>
	`;
	container.classList.remove('hidden');
	setTimeout(() => {
		hideMessage();
	}, 5000);
}
// Hide message
function hideMessage() {
	const container = document.getElementById('message-container');
	container.classList.add('hidden');
	container.innerHTML = '';
}
// Form handlers function 
function handleLogin(event) {
	event.preventDefault();
	const email = document.getElementById('login-email').value;
	const password = document.getElementById('login-password').value;
	// Simulate login
	if (email && password) {
		showMessage('Успешный вход! Перенаправление...', 'success');
		// Here you would typically make an API call
	} else {
		showMessage('Пожалуйста, заполните все поля', 'error');
	}
}
function handleRegister(event) {
	event.preventDefault();
	const name = document.getElementById('register-name').value;
	const email = document.getElementById('register-email').value;
	const password = document.getElementById('register-password').value;
	const confirm = document.getElementById('register-confirm').value;
	const terms = document.getElementById('register-terms').checked;
	if (password !== confirm) {
		showMessage('Пароли не совпадают', 'error');
		return;
	}
	if (!terms) {
		showMessage('Необходимо принять условия использования', 'error');
		return;
	}
	// Simulate registration
	if (name && email && password) {
		showMessage('Регистрация успешна! Проверьте email для подтверждения', 'success');
		// Here you would typically make an API call
	}
}
function handleRecovery(event) {
	event.preventDefault();
	const email = document.getElementById('recovery-email').value;
	// Simulate recovery
	if (email) {
		showMessage('Инструкции по восстановлению отправлены на ваш email', 'success');
		// Here you would typically make an API call
	}
}
// Initialize
document.addEventListener('DOMContentLoaded', () => {
	switchTab('login');
});