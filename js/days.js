// days.js

// Настройте эти даты под вашу ситуацию
const startDate = new Date('2025-10-23'); // Дата призыва
const endDate = new Date('2026-10-23');   // Дата дембеля

function updateCounters() {
    const now = new Date();
    
    // Считаем прошедшие дни
    const timePassed = now.getTime() - startDate.getTime();
    const daysPassed = Math.floor(timePassed / (1000 * 3600 * 24));
    
    // Считаем оставшееся время
    const timeLeft = endDate.getTime() - now.getTime();
    
    // Обновляем отображение дней
    document.getElementById('days-passed').textContent = daysPassed;
    
    // Обновляем обратный отсчет
    updateCountdown(timeLeft);
    
    // Обновляем прогресс-бар
    updateProgressBar(timePassed);
    
    // Добавляем визуальные эффекты
    updateCounterStyles(daysPassed);
}

function updateCountdown(timeLeft) {
    if (timeLeft <= 0) {
        // Если время вышло
        document.getElementById('countdown-days').textContent = '0';
        document.getElementById('countdown-hours').textContent = '00';
        document.getElementById('countdown-minutes').textContent = '00';
        document.getElementById('countdown-seconds').textContent = '00';
        
        document.querySelector('.countdown-section h2').textContent = 'Служба завершена! 🎉';
        document.querySelector('.countdown-section h2').style.color = '#27ae60';
        return;
    }
    
    // Рассчитываем дни, часы, минуты, секунды
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
    
    // Обновляем отображение
    document.getElementById('countdown-days').textContent = days;
    document.getElementById('countdown-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('countdown-minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('countdown-seconds').textContent = String(seconds).padStart(2, '0');
    
    // Меняем цвет в зависимости от оставшегося времени
    updateCountdownStyles(days);
}

function updateCountdownStyles(days) {
    const countdownNumbers = document.querySelectorAll('.countdown-number');
    const countdownTitle = document.querySelector('.countdown-section h2');
    
    if (days < 7) {
        // Меньше недели - красный цвет
        countdownNumbers.forEach(el => el.style.color = '#e74c3c');
        countdownTitle.style.color = '#e74c3c';
    } else if (days < 30) {
        // Меньше месяца - оранжевый
        countdownNumbers.forEach(el => el.style.color = '#f39c12');
        countdownTitle.style.color = '#f39c12';
    } else {
        // Больше месяца - зеленый
        countdownNumbers.forEach(el => el.style.color = '#27ae60');
        countdownTitle.style.color = '#34495e';
    }
}

function updateProgressBar(timePassed) {
    const totalServiceTime = endDate.getTime() - startDate.getTime();
    const progress = Math.min(100, (timePassed / totalServiceTime) * 100);
    
    const containerId = 'progress-container';
    let container = document.getElementById(containerId);
    
    // Создаем контейнер если его нет
    if (!container) {
        const box = document.querySelector('.box');
        container = document.createElement('div');
        container.className = 'progress-container';
        container.id = containerId;
        
        container.innerHTML = `
            <div class="progress-label">
                <span>Общий прогресс службы:</span>
                <span class="progress-percent">0%</span>
            </div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: 0%"></div>
            </div>
        `;
        
        box.appendChild(container);
    }
    
    // Анимируем изменение прогресса
    const fill = container.querySelector('.progress-fill');
    const percent = container.querySelector('.progress-percent');
    
    fill.style.width = `${progress}%`;
    percent.textContent = `${Math.round(progress)}%`;
    
    // Меняем цвет в зависимости от прогресса
    if (progress < 33) {
        fill.style.background = '#e74c3c';
    } else if (progress < 66) {
        fill.style.background = '#f39c12';
    } else {
        fill.style.background = '#27ae60';
    }
}

function updateCounterStyles(daysPassed) {
    const passedElement = document.getElementById('days-passed');
    
    // Меняем цвет в зависимости от количества дней
    if (daysPassed > 365) {
        passedElement.style.color = '#27ae60';
    } else if (daysPassed > 180) {
        passedElement.style.color = '#f39c12';
    } else {
        passedElement.style.color = '#e74c3c';
    }
}

// Обновляем счетчики сразу при загрузке
document.addEventListener('DOMContentLoaded', function() {
    updateCounters();
    
    // Обновляем обратный отсчет каждую секунду
    setInterval(function() {
        const now = new Date();
        const timeLeft = endDate.getTime() - now.getTime();
        updateCountdown(timeLeft);
    }, 1000);
    
    // Обновляем остальные счетчики каждую минуту
    setInterval(updateCounters, 60000);
});

// Также обновляем в полночь
function setMidnightUpdate() {
    const now = new Date();
    const night = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1,
        0, 0, 0
    );
    const timeToMidnight = night.getTime() - now.getTime();
    
    setTimeout(function() {
        updateCounters();
        setMidnightUpdate();
    }, timeToMidnight);
}

setMidnightUpdate();