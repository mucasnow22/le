document.addEventListener('DOMContentLoaded', () => {
    const steps = document.querySelectorAll('.step');
    const backBtn = document.getElementById('back-btn');
    const progressFill = document.getElementById('progress-fill');
    const appHeader = document.getElementById('app-header');
    const progressContainer = document.getElementById('progress-container');
    const dynamicBodyPartText = document.getElementById('dynamic-body-part');
    
    let historyStack = [];

    // Step to Progress percentage lookup map
    const stepProgressMap = {
        'step-1': 0,
        'step-2': 5,
        'step-3': 10,
        'step-4': 15,
        'step-5': 20,
        'step-6': 25,
        'step-7': 30,
        'step-8': 35,
        'step-9': 40,
        'step-10': 45,
        'step-11': 50,
        'step-12': 55,
        'step-13': 60,
        'step-14': 65,
        'step-15': 70,
        'step-16': 75,
        'step-17': 80,
        'step-18': 85,
        'step-19': 90,
        'step-20': 92,
        'step-21': 94,
        'step-22': 96,
        'step-23': 98,
        'step-24': 98.5,
        'step-25': 99,
        'step-26': 99.4,
        'step-27': 99.8,
        'step-28': 100
    };

    // Initialize progress
    updateProgressForStep('step-1'); 

    // Single select options (Step 2, Step 3)
    const singleOptions = document.querySelectorAll('.option-single');
    singleOptions.forEach(option => {
        option.addEventListener('click', function() {
            const siblings = this.parentElement.querySelectorAll('.option-single');
            siblings.forEach(sib => sib.classList.remove('selected'));
            
            this.classList.add('selected');

            const nextStepId = this.getAttribute('data-next');

            setTimeout(() => {
                goToStep(nextStepId);
            }, 300);
        });
    });

    // Multi select options (Step 4)
    const multiOptions = document.querySelectorAll('.option-multi');
    multiOptions.forEach(option => {
        option.addEventListener('click', function() {
            this.classList.toggle('selected');
        });
    });

    // Continue buttons (Start Quiz, Step 4, Step 5, Step 6, Step 8)
    const continueBtns = document.querySelectorAll('[data-next]:not(.option-single)');
    continueBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const nextStepId = this.getAttribute('data-next');

            if (this.id === 'btn-continue-step-4') {
                updateDynamicText();
            }

            if (this.id === 'btn-continue-step-6') {
                const inputEl = document.getElementById('user-name-input');
                const nameInput = inputEl.value.trim();
                if (!nameInput) {
                    inputEl.classList.add('input-error');
                    let errMsg = document.getElementById('name-error-msg');
                    if (!errMsg) {
                        errMsg = document.createElement('p');
                        errMsg.id = 'name-error-msg';
                        errMsg.className = 'error-msg';
                        errMsg.textContent = 'Por favor, digite seu nome para continuar 🌸';
                        inputEl.parentNode.insertBefore(errMsg, inputEl.nextSibling);
                    }
                    inputEl.focus();
                    return;
                } else {
                    inputEl.classList.remove('input-error');
                    const errMsg = document.getElementById('name-error-msg');
                    if (errMsg) errMsg.remove();
                }

                const nameToDisplay = nameInput;
                const dynamicNames = document.querySelectorAll('.dynamic-name');
                dynamicNames.forEach(el => {
                    el.textContent = nameToDisplay;
                });
            }

            goToStep(nextStepId);
        });
    });

    // Back button
    backBtn.addEventListener('click', () => {
        if (historyStack.length > 0) {
            const prevState = historyStack.pop();
            
            document.querySelector('.step.active').classList.remove('active');
            document.getElementById(prevState.stepId).classList.add('active');
            updateProgressForStep(prevState.stepId);
            updateHeaderVisibility(prevState.stepId);

            if (historyStack.length === 0 || prevState.stepId === 'step-1') {
                backBtn.style.visibility = 'hidden';
            }
        }
    });

    function goToStep(nextStepId) {
        if (!nextStepId || nextStepId === 'checkout') return;

        // If going to Step 21, compute values and render chart
        if (nextStepId === 'step-21') {
            const weight = parseInt(document.getElementById('val-weight').textContent) || 75;
            const goal = parseInt(document.getElementById('val-goal').textContent) || 65;
            let diff = weight - goal;
            if (diff < 0) diff = 0;
            
            const extraGoal = goal - 2;
            const extraDiff = diff + 2;

            const projWeight = document.getElementById('proj-weight');
            const projGoal = document.getElementById('proj-goal');
            const projDiff = document.getElementById('proj-diff');
            const projExtra = document.getElementById('proj-extra');
            const projExtraDiff = document.getElementById('proj-extra-diff');

            if (projWeight) projWeight.textContent = weight;
            if (projGoal) projGoal.textContent = goal;
            if (projDiff) projDiff.textContent = diff;
            if (projExtra) projExtra.textContent = extraGoal;
            if (projExtraDiff) projExtraDiff.textContent = extraDiff;

            renderDynamicChart(weight, goal);
        }

        if (nextStepId === 'step-24') {
            startLoadingRoutineAnalysis();
        }
        if (nextStepId === 'step-27') {
            startLoadingRoutineChecklist();
        }

        const currentStep = document.querySelector('.step.active');

        historyStack.push({
            stepId: currentStep.id
        });

        currentStep.classList.remove('active');

        const nextStep = document.getElementById(nextStepId);
        if (nextStep) {
            nextStep.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        updateProgressForStep(nextStepId);
        updateHeaderVisibility(nextStepId);
    }

    // Dynamic Chart Renderer
    function renderDynamicChart(weight, goal) {
        const container = document.getElementById('projection-chart-container');
        if (!container) return;

        const diff = weight - goal;
        const extraGoal = goal - 2;
        
        // Milestones
        const w0 = weight;
        const w7 = Math.round(weight - diff * 0.45);
        const w14 = Math.round(weight - diff * 0.8);
        const wExtra = extraGoal;

        // Custom responsive SVG line chart
        const svgHTML = `
            <svg viewBox="0 0 400 220" class="dynamic-chart-svg" style="width: 100%; height: auto; display: block; overflow: visible;">
                <defs>
                    <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="var(--primary-orange)" stop-opacity="0.25"/>
                        <stop offset="100%" stop-color="var(--primary-orange)" stop-opacity="0.0"/>
                    </linearGradient>
                    <linearGradient id="line-grad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stop-color="var(--primary-orange)"/>
                        <stop offset="50%" stop-color="#ff8800"/>
                        <stop offset="100%" stop-color="var(--green)"/>
                    </linearGradient>
                </defs>
                
                <!-- Grid Lines -->
                <line x1="50" y1="40" x2="350" y2="40" stroke="#E6D5C9" stroke-width="1" stroke-dasharray="3,3"/>
                <line x1="50" y1="85" x2="350" y2="85" stroke="#E6D5C9" stroke-width="1" stroke-dasharray="3,3"/>
                <line x1="50" y1="130" x2="350" y2="130" stroke="#E6D5C9" stroke-width="1" stroke-dasharray="3,3"/>
                <line x1="50" y1="175" x2="350" y2="175" stroke="#E6D5C9" stroke-width="1" stroke-dasharray="3,3"/>
                
                <!-- Area Gradient Fill -->
                <path d="M 50 175 C 100 130, 150 95, 200 80 S 300 120, 350 120 L 350 175 Z" fill="url(#chart-grad)" opacity="0.6"/>
                
                <!-- Trajectory Line -->
                <path d="M 50 40 C 100 60, 150 85, 200 110 S 300 145, 350 145" fill="none" stroke="url(#line-grad)" stroke-width="4" stroke-linecap="round"/>
                
                <!-- Data Nodes -->
                <!-- Today -->
                <circle cx="50" cy="40" r="5" fill="#fff" stroke="var(--primary-orange)" stroke-width="3"/>
                <text x="50" y="24" font-family="'Montserrat', sans-serif" font-weight="800" font-size="11" fill="var(--text-color)" text-anchor="middle">${w0} kg</text>
                <text x="50" y="195" font-family="'Montserrat', sans-serif" font-weight="600" font-size="9" fill="#888" text-anchor="middle">Hoje</text>

                <!-- Week 1 -->
                <circle cx="150" cy="85" r="5" fill="#fff" stroke="var(--primary-orange)" stroke-width="3"/>
                <text x="150" y="69" font-family="'Montserrat', sans-serif" font-weight="800" font-size="11" fill="var(--text-color)" text-anchor="middle">${w7} kg</text>
                <text x="150" y="195" font-family="'Montserrat', sans-serif" font-weight="600" font-size="9" fill="#888" text-anchor="middle">Dia 7</text>

                <!-- Week 2 -->
                <circle cx="250" cy="120" r="5" fill="#fff" stroke="#ff8800" stroke-width="3"/>
                <text x="250" y="104" font-family="'Montserrat', sans-serif" font-weight="800" font-size="11" fill="var(--text-color)" text-anchor="middle">${w14} kg</text>
                <text x="250" y="195" font-family="'Montserrat', sans-serif" font-weight="600" font-size="9" fill="#888" text-anchor="middle">Dia 14</text>

                <!-- Target / Goal (Extra) -->
                <circle cx="350" cy="145" r="7" fill="var(--green)" stroke="#fff" stroke-width="3"/>
                <text x="350" y="129" font-family="'Montserrat', sans-serif" font-weight="800" font-size="11" fill="var(--green)" text-anchor="middle">${wExtra} kg</text>
                <text x="350" y="195" font-family="'Montserrat', sans-serif" font-weight="700" font-size="9" fill="var(--green)" text-anchor="middle">Meta</text>
            </svg>
        `;
        container.innerHTML = svgHTML;
    }

    // Numeric inputs adjust logic (Steps 16-18)
    const adjustBtns = document.querySelectorAll('.adjust-btn');
    adjustBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const step = parseInt(this.getAttribute('data-step'));
            const targetEl = document.getElementById(targetId);
            
            if (targetEl) {
                let currentVal = parseInt(targetEl.textContent);
                currentVal += step;

                if (targetId === 'val-height') {
                    if (currentVal < 100) currentVal = 100;
                    if (currentVal > 250) currentVal = 250;
                } else if (targetId === 'val-weight' || targetId === 'val-goal') {
                    if (currentVal < 30) currentVal = 30;
                    if (currentVal > 300) currentVal = 300;
                }

                targetEl.textContent = currentVal;

                if (targetId === 'val-weight' || targetId === 'val-goal') {
                    const weight = parseInt(document.getElementById('val-weight').textContent);
                    const goal = parseInt(document.getElementById('val-goal').textContent);
                    const diffEl = document.getElementById('val-diff');
                    if (diffEl) {
                        let diff = weight - goal;
                        if (diff < 0) diff = 0;
                        diffEl.textContent = diff;
                    }
                }
            }
        });
    });

    function updateProgressForStep(stepId) {
        const percentage = stepProgressMap[stepId];
        if (typeof percentage === 'number') {
            progressFill.style.width = percentage + '%';
        }
    }

    function updateHeaderVisibility(stepId) {
        if (stepId === 'step-1' || stepId === 'step-5') {
            appHeader.style.display = 'none';
            progressContainer.style.display = 'none';
        } else {
            appHeader.style.display = 'flex';
            progressContainer.style.display = 'block';
            backBtn.style.visibility = 'visible';
        }
    }

    function updateDynamicText() {
        const selectedOptions = document.querySelectorAll('.option-multi.selected');
        let parts = [];
        selectedOptions.forEach(opt => {
            parts.push(opt.getAttribute('data-body-part'));
        });

        if (parts.length === 0) {
            dynamicBodyPartText.textContent = 'no corpo';
            return;
        }

        let text = '';
        if (parts.length === 1) {
            text = parts[0];
        } else if (parts.length === 2) {
            text = parts[0] + ' e ' + parts[1];
        } else {
            const last = parts.pop();
            text = parts.join(', ') + ' e ' + last;
        }

        dynamicBodyPartText.textContent = text;
    }

    function startLoadingRoutineAnalysis() {
        let progress = 0;
        const totalTasks = 4;
        const mainFill = document.getElementById('main-loading-fill');
        const mainText = document.getElementById('main-loading-text');

        // Reset tasks
        for (let i = 1; i <= totalTasks; i++) {
            const taskEl = document.getElementById('task-' + i);
            if (taskEl) {
                taskEl.className = 'loading-task pending';
                let fillBar = taskEl.querySelector('.task-progress-bar');
                if (!fillBar) {
                    fillBar = document.createElement('div');
                    fillBar.className = 'task-progress-bar';
                    fillBar.innerHTML = '<div class="task-progress-fill" style="width: 0%"></div>';
                    taskEl.appendChild(fillBar);
                } else {
                    const fill = fillBar.querySelector('.task-progress-fill');
                    if (fill) fill.style.width = '0%';
                }
            }
        }
        if (mainFill) mainFill.style.width = '0%';
        if (mainText) mainText.textContent = '0% concluído';

        const interval = setInterval(() => {
            progress += 1;
            if (mainFill) mainFill.style.width = progress + '%';
            if (mainText) mainText.textContent = progress + '% concluído';

            if (progress < 25) {
                updateTaskState(1, progress * 4);
            } else if (progress === 25) {
                completeTaskItem(1);
                updateTaskState(2, 0);
            } else if (progress > 25 && progress < 50) {
                updateTaskState(2, (progress - 25) * 4);
            } else if (progress === 50) {
                completeTaskItem(2);
                updateTaskState(3, 0);
            } else if (progress > 50 && progress < 75) {
                updateTaskState(3, (progress - 50) * 4);
            } else if (progress === 75) {
                completeTaskItem(3);
                updateTaskState(4, 0);
            } else if (progress > 75 && progress < 100) {
                updateTaskState(4, (progress - 75) * 4);
            }

            if (progress >= 100) {
                clearInterval(interval);
                completeTaskItem(4);
                setTimeout(() => {
                    goToStep('step-25');
                }, 500);
            }
        }, 40);
    }

    function updateTaskState(taskIndex, percent) {
        for (let i = 1; i <= 4; i++) {
            const task = document.getElementById('task-' + i);
            if (task) {
                if (i === taskIndex) {
                    task.className = 'loading-task active';
                    const fill = task.querySelector('.task-progress-fill');
                    if (fill) fill.style.width = percent + '%';
                } else if (i < taskIndex) {
                    task.className = 'loading-task completed';
                    const fill = task.querySelector('.task-progress-fill');
                    if (fill) fill.style.width = '100%';
                } else {
                    task.className = 'loading-task pending';
                }
            }
        }
    }

    function completeTaskItem(taskIndex) {
        const task = document.getElementById('task-' + taskIndex);
        if (task) {
            task.className = 'loading-task completed';
            const fill = task.querySelector('.task-progress-fill');
            if (fill) fill.style.width = '100%';
        }
    }

    function startLoadingRoutineChecklist() {
        let progress = 0;
        const items = document.querySelectorAll('.routine-checklist li');
        const mainFill = document.getElementById('routine-loading-fill');
        const routineTextEl = document.getElementById('routine-loading-text');
        
        items.forEach((item, index) => {
            if (index === 0) {
                item.className = 'checked';
                item.innerHTML = '<span class="check-icon">✅</span> Montando sua rotina de 21 dias';
            } else if (index === 1) {
                item.className = 'processing';
                item.innerHTML = '<span class="hourglass-icon">⏳</span> Personalizando seu Código Metabólico 40+';
            } else {
                item.className = 'pending';
                const text = item.textContent.replace('⬜', '').trim();
                item.innerHTML = '<span class="empty-square">⬜</span> ' + text;
            }
        });
        if (mainFill) mainFill.style.width = '0%';
        if (routineTextEl) routineTextEl.textContent = '0%';

        const texts = [
            'Montando sua rotina de 21 dias',
            'Personalizando seu Código Metabólico 40+',
            'Calculando ingredientes e receitas',
            'Preparando seus bônus exclusivos',
            'Rotina Pronta'
        ];

        const interval = setInterval(() => {
            progress += 2;
            if (mainFill) mainFill.style.width = progress + '%';
            if (routineTextEl) routineTextEl.textContent = progress + '%';

            let currentIdx = Math.floor(progress / 25) + 1;
            if (currentIdx > 4) currentIdx = 4;

            for (let i = 0; i < items.length; i++) {
                if (i < currentIdx) {
                    items[i].className = 'checked';
                    items[i].innerHTML = '<span class="check-icon">✅</span> ' + texts[i];
                } else if (i === currentIdx) {
                    items[i].className = 'processing';
                    items[i].innerHTML = '<span class="hourglass-icon">⏳</span> ' + texts[i];
                } else {
                    items[i].className = 'pending';
                    items[i].innerHTML = '<span class="empty-square">⬜</span> ' + texts[i];
                }
            }

            if (progress >= 100) {
                clearInterval(interval);
                items[4].className = 'checked';
                items[4].innerHTML = '<span class="check-icon">✅</span> ' + texts[4];
                setTimeout(() => {
                    goToStep('step-28');
                }, 500);
            }
        }, 40);
    }

    // FAQ Toggle
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                item.classList.toggle('active');
            });
        }
    });
});
