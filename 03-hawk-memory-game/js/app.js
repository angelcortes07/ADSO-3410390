    $(document).ready(function () {
    // Imágenes de los 6 pares de Hawk
    const pigImages = [
        'img/imagen1.jpeg',
        'img/imagen2.jpeg',
        'img/imagen3.jpeg',
        'img/imagen4.jpeg',
        'img/imagen5.jpeg',
        'img/imagen6.jpeg'
    ];

    let cards = [];
    let flippedCards = [];
    let matchedPairs = 0;
    let moves = 0;
    let seconds = 0;
    let timerInterval = null;
    let gameStarted = false;
    let lockBoard = false;

    // Barajar aleatoriamente (Fisher-Yates)
    function shuffle(array) {
        let currentIndex = array.length, randomIndex;
        while (currentIndex !== 0) {
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;
            [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
        }
        return array;
    }

    // Iniciar reloj
    function startTimer() {
        if (gameStarted) return;
        gameStarted = true;
        timerInterval = setInterval(function () {
            seconds++;
            $('#timer').text(`${seconds} Seconds`);
        }, 1000);
    }

    // Detener reloj
    function stopTimer() {
        clearInterval(timerInterval);
        timerInterval = null;
    }

    // Crear tablero
    function initGame() {
        stopTimer();
        flippedCards = [];
        matchedPairs = 0;
        moves = 0;
        seconds = 0;
        gameStarted = false;
        lockBoard = false;

        $('#timer').text('0 Seconds');
        $('#moves').text('0 Moves');
        $('#win-modal').addClass('hidden');

        // Duplicar las 6 imágenes para formar 12 cartas (6 pares) y barajar
        cards = shuffle([...pigImages, ...pigImages]);

        const $board = $('#board');
        $board.empty();

        cards.forEach((imgSrc, index) => {
            const cardHTML = `
                <div class="card" data-image="${imgSrc}" data-index="${index}">
                    <div class="card-face card-back">
                        <img src="img/reverso.jpg" alt="Reverso" class="card-back-img">
                    </div>
                    <div class="card-face card-front">
                        <img src="${imgSrc}" alt="Hawk">
                    </div>
                </div>
            `;
            $board.append(cardHTML);
        });
    }

    // Evento al tocar una carta
    $('#board').on('click', '.card', function () {
        const $clickedCard = $(this);

        if (lockBoard || $clickedCard.hasClass('flipped') || $clickedCard.hasClass('matched')) {
            return;
        }

        startTimer();

        $clickedCard.addClass('flipped');
        flippedCards.push($clickedCard);

        if (flippedCards.length === 2) {
            moves++;
            $('#moves').text(`${moves} Moves`);
            checkForMatch();
        }
    });

    // Comprobar pareja
    function checkForMatch() {
        lockBoard = true;
        const [$card1, $card2] = flippedCards;
        const isMatch = $card1.data('image') === $card2.data('image');

        if (isMatch) {
            $card1.addClass('matched');
            $card2.addClass('matched');
            matchedPairs++;
            flippedCards = [];
            lockBoard = false;

            if (matchedPairs === pigImages.length) {
                stopTimer();
                setTimeout(() => {
                    $('#final-time').text(`${seconds} Seconds`);
                    $('#final-moves').text(`${moves} Moves`);
                    $('#win-modal').removeClass('hidden');
                }, 500);
            }
        } else {
            setTimeout(() => {
                $card1.removeClass('flipped');
                $card2.removeClass('flipped');
                flippedCards = [];
                lockBoard = false;
            }, 800);
        }
    }

    // Botones de reinicio
    $('#restart-btn, #play-again-btn').on('click', function () {
        initGame();
    });

    // Iniciar partida al cargar
    initGame();
});