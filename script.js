document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const cells = document.querySelectorAll('.cell');
    const statusText = document.querySelector('.status');
    const currentPlayerSpan = document.querySelector('.current-player');
    const resetBtn = document.querySelector('.reset-btn');
    
    // Modal Elements
    const gameModal = document.getElementById('gameModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');
    const modalBtn = document.getElementById('modalBtn');

    // Game State
    let currentPlayer = 'X';
    let board = ['', '', '', '', '', '', '', '', ''];
    let gameActive = true;

    // Winning combinations
    const winConditions = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], 
        [0, 3, 6], [1, 4, 7], [2, 5, 8], 
        [0, 4, 8], [2, 4, 6]             
    ];

    // Initialize Game
    function initGame() {
        cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('x', 'o', 'win');
            cell.addEventListener('click', handleCellClick);
        });
        
        currentPlayer = 'X';
        board = ['', '', '', '', '', '', '', '', ''];
        gameActive = true;
        
        updateStatus();
        hideModal(); // Ensure modal is hidden on restart
    }

    // Handle Cell Click
    function handleCellClick(e) {
        const cell = e.target;
        const index = cell.getAttribute('data-index');

        if (board[index] !== '' || !gameActive) return;

        board[index] = currentPlayer;
        cell.textContent = currentPlayer;
        cell.classList.add(currentPlayer.toLowerCase());

        if (checkWin()) {
            statusText.innerHTML = `Player <span class="current-player">${currentPlayer}</span> Wins! 🎉`;
            gameActive = false;
            showModal('Victory! 🏆', `Player ${currentPlayer} wins the game!`);
            return;
        }

        if (checkDraw()) {
            statusText.textContent = "It's a Draw! 🤝";
            gameActive = false;
            showModal('Draw! 🤝', "Nobody wins this time. Try again!");
            return;
        }

        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        updateStatus();
    }

    // Check for Win
    function checkWin() {
        for (let condition of winConditions) {
            const [a, b, c] = condition;
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                cells[a].classList.add('win');
                cells[b].classList.add('win');
                cells[c].classList.add('win');
                return true;
            }
        }
        return false;
    }

    // Check for Draw
    function checkDraw() {
        return board.every(cell => cell !== '');
    }

    // Update Status Text
    function updateStatus() {
        statusText.innerHTML = `Player <span class="current-player">${currentPlayer}</span>'s turn`;
        currentPlayerSpan.style.color = currentPlayer === 'X' ? 'var(--x-color)' : 'var(--o-color)';
        currentPlayerSpan.style.textShadow = `0 0 10px ${currentPlayer === 'X' ? 'var(--x-color)' : 'var(--o-color)'}`;
    }

    // --- Modal Functions ---
    function showModal(title, message) {
        modalTitle.textContent = title;
        modalMessage.textContent = message;
        gameModal.classList.add('active');
    }

    function hideModal() {
        gameModal.classList.remove('active');
    }

    // Event Listeners for Buttons
    resetBtn.addEventListener('click', initGame);
    modalBtn.addEventListener('click', initGame);

    // Start the game
    initGame();
});