(function () {

    'use strict';

    function initOliv8Christmas() {

        /* =====================================
           CONFIGURACOES
        ===================================== */

        const firstDelay = 2500;

        const repeatDelay = 15000;

        const desktopDuration = 14000;
        const mobileDuration = 10000;

        const enableStars = true;
        const enableWheels = true;
        const enableLights = true;

        // Substitui por um asset de demonstracao se quiseres anonimizar o repo
        const imageURL =
            'https://oliv8.pt/wp-content/uploads/2026/12/Trator-de-Natal-OLIV8-com-Presentes.png';

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        );

        /* =====================================
           CALENDARIO AUTOMATICO ANUAL
           1 DE DEZEMBRO A 6 DE JANEIRO
        ===================================== */

        function isChristmasSeason() {

            const parts = new Intl.DateTimeFormat(
                'pt-PT',
                {
                    timeZone: 'Europe/Lisbon',
                    month: 'numeric',
                    day: 'numeric'
                }
            ).formatToParts(new Date());

            const month = Number(
                parts.find(p => p.type === 'month').value
            );

            const day = Number(
                parts.find(p => p.type === 'day').value
            );

            return month === 12 ||
                (month === 1 && day <= 6);

        }

        if (!isChristmasSeason()) return;
        if (reducedMotion.matches) return;
        if (window.__oliv8ChristmasInitialized) return;

        window.__oliv8ChristmasInitialized = true;

        /* CRIAR ESTRUTURA */

        const overlay = document.createElement('div');

        overlay.id = 'oliv8-natal';
        overlay.setAttribute('aria-hidden', 'true');

        const tractor = document.createElement('div');

        tractor.id = 'oliv8-trator';

        overlay.appendChild(tractor);
        document.body.appendChild(overlay);

        /* COORDENADAS DAS RODAS */

        const wheels = [
            { x: 270, y: 756, radius: 43, speed: 1.05 },
            { x: 708, y: 689, radius: 72, speed: 1.75 },
            { x: 1088, y: 758, radius: 37, speed: .95 },
            { x: 1453, y: 758, radius: 37, speed: .95 }
        ];

        let starTimer = null;
        let cycleTimer = null;
        let finishTimer = null;
        let driving = false;
        let stopped = false;

        /* =====================================
           CONSTRUIR TRATOR
        ===================================== */

        function buildTractor() {

            let definitions = '';
            let animatedWheels = '';
            let animatedLights = '';

            /* ROTACAO DAS RODAS */

            if (enableWheels) {

                wheels.forEach(function (wheel, index) {

                    const clipID =
                        'oliv8-rim-clip-' + index;

                    definitions += `
                        <clipPath id="${clipID}">
                            <circle
                                cx="${wheel.x}"
                                cy="${wheel.y}"
                                r="${wheel.radius}"
                            />
                        </clipPath>
                    `;

                    animatedWheels += `
                        <g clip-path="url(#${clipID})">

                            <image
                                href="${imageURL}"
                                x="0"
                                y="0"
                                width="1672"
                                height="941"
                            >

                                <animateTransform
                                    attributeName="transform"
                                    type="rotate"
                                    from="0 ${wheel.x} ${wheel.y}"
                                    to="-360 ${wheel.x} ${wheel.y}"
                                    dur="${wheel.speed}s"
                                    repeatCount="indefinite"
                                />

                            </image>

                        </g>
                    `;

                });

            }

            /* LUZES NATALICIAS */

            if (enableLights) {

                definitions += `

                    <radialGradient id="oliv8-light-glow">

                        <stop offset="0%"
                            stop-color="#FFF8D6"
                            stop-opacity=".95"/>

                        <stop offset="30%"
                            stop-color="#FFDB84"
                            stop-opacity=".7"/>

                        <stop offset="100%"
                            stop-color="#FFBD40"
                            stop-opacity="0"/>

                    </radialGradient>

                `;

                const lights = [
                    [190, 421, 19],
                    [280, 445, 15],
                    [340, 475, 15],
                    [420, 435, 16],
                    [665, 463, 17],
                    [760, 481, 15],
                    [932, 570, 17],
                    [1035, 584, 17],
                    [1150, 589, 18],
                    [1370, 585, 16],
                    [1500, 570, 17]
                ];

                lights.forEach(function (light, index) {

                    const delay =
                        (index * .27).toFixed(2);

                    animatedLights += `

                        <circle
                            cx="${light[0]}"
                            cy="${light[1]}"
                            r="${light[2]}"
                            fill="url(#oliv8-light-glow)"
                            opacity="0"
                        >

                            <animate
                                attributeName="opacity"
                                values="0;.85;0"
                                dur="2.2s"
                                begin="${delay}s"
                                repeatCount="indefinite"
                            />

                        </circle>

                    `;

                });

            }

            tractor.innerHTML = `

                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    xmlns:xlink="http://www.w3.org/1999/xlink"
                    viewBox="0 0 1672 860"
                    preserveAspectRatio="xMidYMax meet"
                    aria-hidden="true"
                >

                    <defs>
                        ${definitions}
                    </defs>

                    <image
                        href="${imageURL}"
                        x="0"
                        y="0"
                        width="1672"
                        height="941"
                    />

                    ${animatedWheels}

                    ${animatedLights}

                </svg>

            `;

        }

        /* =====================================
           ESTRELAS DOURADAS
        ===================================== */

        function createStar() {

            if (
                !enableStars ||
                !driving ||
                document.hidden
            ) return;

            const rect = tractor.getBoundingClientRect();

            if (
                rect.right > window.innerWidth ||
                rect.right < 0
            ) return;

            const star = document.createElement('span');

            star.className = 'oliv8-star';

            star.textContent =
                Math.random() > .5 ? '✦' : '✧';

            star.style.left = rect.right + 'px';

            star.style.top = (
                rect.top +
                rect.height * .6 +
                Math.random() * 12
            ) + 'px';

            star.style.fontSize = (
                7 + Math.random() * 7
            ) + 'px';

            const cleanup = function () {
                star.remove();
            };

            star.addEventListener('animationend', cleanup, { once: true });
            const fallbackTimer = setTimeout(cleanup, 2000);
            star.addEventListener('animationend', function () {
                clearTimeout(fallbackTimer);
            }, { once: true });

            overlay.appendChild(star);

        }

        /* =====================================
           LIMPAR PASSAGEM
        ===================================== */

        function clearPassage() {

            clearInterval(starTimer);
            clearTimeout(finishTimer);

            starTimer = null;
            finishTimer = null;
            driving = false;

            tractor.classList.remove('oliv8-active');

            tractor.innerHTML = '';

        }

        /* =====================================
           TERMINAR ANIMACAO
        ===================================== */

        function stopChristmas() {

            stopped = true;

            clearTimeout(cycleTimer);
            clearPassage();

            overlay.remove();

            document.removeEventListener(
                'visibilitychange',
                handleVisibility
            );

            reducedMotion.removeEventListener(
                'change',
                handleMotionPreference
            );

        }

        /* =====================================
           AGENDAR PROXIMA PASSAGEM
        ===================================== */

        function scheduleNext(delay) {

            clearTimeout(cycleTimer);

            if (stopped) return;

            cycleTimer = setTimeout(
                playTractor,
                delay
            );

        }

        /* =====================================
           REPRODUZIR TRATOR
        ===================================== */

        function playTractor() {

            if (stopped || driving) return;

            if (
                !isChristmasSeason() ||
                reducedMotion.matches
            ) {

                stopChristmas();
                return;

            }

            /* SEPARADOR INATIVO */

            if (document.hidden) {

                scheduleNext(1000);
                return;

            }

            clearPassage();

            const duration =
                window.innerWidth <= 767
                    ? mobileDuration
                    : desktopDuration;

            tractor.style.setProperty(
                '--oliv8-duration',
                duration + 'ms'
            );

            buildTractor();

            driving = true;

            /* FORCAR REINICIO DA ANIMACAO */

            void tractor.offsetWidth;

            tractor.classList.add('oliv8-active');

            if (enableStars) {

                starTimer = setInterval(
                    createStar,
                    200
                );

            }

            /* TERMINAR E REPETIR AUTOMATICAMENTE */

            finishTimer = setTimeout(function () {

                clearPassage();

                scheduleNext(repeatDelay);

            }, duration + 100);

        }

        /* =====================================
           REGRESSO AO SEPARADOR
        ===================================== */

        function handleVisibility() {

            if (stopped) return;

            if (document.hidden) {

                clearTimeout(cycleTimer);
                clearPassage();

                overlay.querySelectorAll('.oliv8-star')
                    .forEach(star => star.remove());

            } else {

                scheduleNext(firstDelay);

            }

        }

        document.addEventListener(
            'visibilitychange',
            handleVisibility
        );

        function handleMotionPreference(event) {

            if (event.matches) {
                stopChristmas();
            }

        }

        reducedMotion.addEventListener(
            'change',
            handleMotionPreference
        );

        /* =====================================
           CARREGAR IMAGEM E INICIAR CICLO
        ===================================== */

        const preload = new Image();

        preload.onload = function () {

            scheduleNext(firstDelay);

        };

        preload.onerror = function () {

            stopChristmas();

        };

        preload.src = imageURL;

    }

    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            initOliv8Christmas
        );

    } else {

        initOliv8Christmas();

    }

})();
