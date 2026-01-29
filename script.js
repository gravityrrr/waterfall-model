// Grade Point Map
const GRADE_POINTS = {
    'O': 10,
    'A+': 9,
    'A': 8,
    'B+': 7,
    'B': 6,
    'C': 5,
    'P': 4,
    'F': 0
};

document.addEventListener('DOMContentLoaded', () => {
    setupTabs();
    setupSGPA();
    setupCGPA();
    setupGoalPredictor();
});

// --- Tab System ---
function setupTabs() {
    const startTabInx = 0;
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-content');

    function switchTab(index) {
        tabs.forEach(t => {
            t.classList.remove('tab-active');
            t.classList.add('tab-inactive');
        });
        contents.forEach(c => c.classList.add('hidden'));

        tabs[index].classList.remove('tab-inactive');
        tabs[index].classList.add('tab-active');
        contents[index].classList.remove('hidden');
    }

    tabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => switchTab(idx));
    });

    // Init
    switchTab(startTabInx);
}

// --- Feature 1: SGPA Calculator ---
function setupSGPA() {
    const list = document.getElementById('sgpa-list');
    const addBtn = document.getElementById('add-subject-btn');
    const calcBtn = document.getElementById('calc-sgpa-btn');
    const resultDisplay = document.getElementById('sgpa-result');
    const resultValue = document.getElementById('sgpa-value');

    // Add initial row
    addSGPARow();

    addBtn.addEventListener('click', addSGPARow);
    
    calcBtn.addEventListener('click', () => {
        const rows = document.querySelectorAll('.sgpa-row');
        let totalCredits = 0;
        let weightedSum = 0;
        let valid = true;

        rows.forEach(row => {
            const creditInput = row.querySelector('.credit-input');
            const gradeSelect = row.querySelector('.grade-select');
            
            const credits = parseFloat(creditInput.value);
            const grade = gradeSelect.value;
            const points = GRADE_POINTS[grade];

            if (isNaN(credits) || points === undefined) {
                // If empty ignore? No, strict basic validation
                // Assuming empty rows are skipped
                if(creditInput.value.trim() !== '') valid = false;
                return; 
            }

            totalCredits += credits;
            weightedSum += (credits * points);
        });

        if (totalCredits === 0) {
            resultDisplay.classList.remove('hidden');
            resultValue.innerText = "0.00";
            return;
        }

        const sgpa = weightedSum / totalCredits;
        resultValue.innerText = sgpa.toFixed(2);
        resultDisplay.classList.remove('hidden');
    });

    function addSGPARow() {
        const row = document.createElement('div');
        row.className = 'sgpa-row flex gap-2 mb-2 items-center slide-in';
        row.innerHTML = `
            <input type="text" placeholder="Subject (Optional)" class="glass-input flex-1 p-2 rounded text-sm bg-transparent">
            <input type="number" placeholder="Credits" class="credit-input glass-input w-20 p-2 rounded text-sm text-center" min="1" max="10">
            <select class="grade-select glass-input w-24 p-2 rounded text-sm">
                <option value="O">O (10)</option>
                <option value="A+">A+ (9)</option>
                <option value="A">A (8)</option>
                <option value="B+">B+ (7)</option>
                <option value="B">B (6)</option>
                <option value="C">C (5)</option>
                <option value="P">P (4)</option>
                <option value="F">F (0)</option>
            </select>
            <button class="remove-btn text-gray-500 hover:text-red-500 transition-colors px-2">
                &times;
            </button>
        `;

        row.querySelector('.remove-btn').addEventListener('click', () => {
            if (document.querySelectorAll('.sgpa-row').length > 1) {
                row.remove();
            }
        });

        list.appendChild(row);
    }
}

// --- Feature 2: CGPA Calculator ---
function setupCGPA() {
    const list = document.getElementById('cgpa-list');
    const addBtn = document.getElementById('add-sem-btn');
    const calcBtn = document.getElementById('calc-cgpa-btn');
    const resultDisplay = document.getElementById('cgpa-result');
    const resultValue = document.getElementById('cgpa-value');

    addCGPARow();

    addBtn.addEventListener('click', addCGPARow);

    calcBtn.addEventListener('click', () => {
        const rows = document.querySelectorAll('.cgpa-row');
        let totalCredits = 0;
        let weightedSum = 0;

        rows.forEach(row => {
            const sgpa = parseFloat(row.querySelector('.sem-sgpa').value);
            const credits = parseFloat(row.querySelector('.sem-credits').value);

            if (!isNaN(sgpa) && !isNaN(credits)) {
                weightedSum += (sgpa * credits);
                totalCredits += credits;
            }
        });

        if (totalCredits === 0) {
            resultDisplay.classList.remove('hidden');
            resultValue.innerText = "0.00";
            return;
        }

        const cgpa = weightedSum / totalCredits;
        resultValue.innerText = cgpa.toFixed(2);
        resultDisplay.classList.remove('hidden');
    });

    function addCGPARow() {
        const row = document.createElement('div');
        row.className = 'cgpa-row flex gap-3 mb-2 items-center slide-in';
        row.innerHTML = `
            <div class="flex-1 flex gap-2">
                <span class="text-gray-500 self-center text-sm font-mono w-16">SEM ${document.querySelectorAll('.cgpa-row').length + 1}</span>
                <input type="number" placeholder="SGPA" class="sem-sgpa glass-input flex-1 p-2 rounded text-sm" step="0.01" max="10">
                <input type="number" placeholder="Total Credits" class="sem-credits glass-input flex-1 p-2 rounded text-sm" min="1">
            </div>
            <button class="remove-btn text-gray-500 hover:text-red-500 transition-colors px-2">
                &times;
            </button>
        `;
        
        row.querySelector('.remove-btn').addEventListener('click', () => {
             if (document.querySelectorAll('.cgpa-row').length > 1) {
                row.remove();
                // Renumber sems
                document.querySelectorAll('.cgpa-row').forEach((r, i) => {
                    r.querySelector('span').innerText = `SEM ${i + 1}`;
                });
            }
        });

        list.appendChild(row);
    }
}

// --- Feature 3: Goal Predictor ---
function setupGoalPredictor() {
    const currentCgpa = document.getElementById('goal-current-cgpa');
    const completedCredits = document.getElementById('goal-completed-credits');
    const totalCredits = document.getElementById('goal-total-credits');
    const targetCgpa = document.getElementById('goal-target-cgpa');
    const predictBtn = document.getElementById('predict-btn');
    const resultBox = document.getElementById('goal-result-box');

    predictBtn.addEventListener('click', () => {
        const current = parseFloat(currentCgpa.value);
        const completed = parseFloat(completedCredits.value);
        const total = parseFloat(totalCredits.value);
        const target = parseFloat(targetCgpa.value);

        // Validation
        if ([current, completed, total, target].some(isNaN)) {
            showGoalResult("Please fill in all fields.", "error");
            return;
        }
        if (total <= completed) {
             showGoalResult("Total credits must be greater than completed credits.", "error");
             return;
        }

        const remainingCredits = total - completed;
        const requiredScore = ((target * total) - (current * completed)) / remainingCredits;

        if (requiredScore > 10) {
            showGoalResult(`Impossible. You would need a ${requiredScore.toFixed(2)} SGPA in remaining semesters (max is 10).`, "impossible");
        } else if (requiredScore <= 0) {
            showGoalResult("You have already achieved this target!", "success");
        } else {
            showGoalResult(`You need to average <span class="text-3xl font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">${requiredScore.toFixed(2)}</span> SGPA in your remaining semesters.`, "neutral");
        }
    });

    function showGoalResult(html, type) {
        resultBox.classList.remove('hidden');
        resultBox.innerHTML = html;
        
        resultBox.className = "mt-6 p-4 rounded-lg text-center border transition-all duration-500";
        
        if (type === 'error') {
            resultBox.classList.add('bg-red-900/50', 'border-red-500', 'text-white');
        } else if (type === 'impossible') {
             resultBox.classList.add('bg-red-950', 'border-red-500', 'text-red-200', 'font-mono');
        } else if (type === 'success') {
             resultBox.classList.add('bg-green-900/50', 'border-green-500', 'text-green-300');
        } else { // Neutral/Result
             resultBox.classList.add('bg-blue-900/40', 'border-blue-400', 'text-blue-100');
        }
    }
}
