var scoreElement;
var vidasElement;
var nivelElement;

var fondo;
var carro;
var cursores;

var enemigos;
var gasolinas;

var timer;
var timerGasolina;

var score = 0;
var vidas = 3;
var nivel = 1;

var musica;
var sonidoChoque;
var sonidoGasolina;

var Juego = {

    preload: function () {

        // Sonidos
        juego.load.audio('fondo', 'sound/bardock-8bit.mp3');
        juego.load.audio('choque', 'sound/hit-sound.m4a');
        juego.load.audio('gasolina', 'sound/gasolina.m4a');

        // Imágenes
        juego.load.image('bg', 'img/bg.png');
        juego.load.image('carro', 'img/carro.png');
        juego.load.image('carroMalo', 'img/carroMalo.png');
        juego.load.image('carroMalo1', 'img/carroMalo1.png');
        juego.load.image('gasolina', 'img/gas.png');

        juego.forceSingleUpdate = true;
    },

    create: function () {

        juego.physics.startSystem(Phaser.Physics.ARCADE);

        // HUD HTML
        scoreElement = document.getElementById("score");
        vidasElement = document.getElementById("vidas");
        nivelElement = document.getElementById("nivel");

        scoreElement.textContent = score;
        vidasElement.textContent = vidas;
        nivelElement.textContent = nivel;

        // Sonidos
        musica = juego.add.audio('fondo');
        musica.loopFull(0.5);

        sonidoChoque = juego.add.audio('choque');
        sonidoGasolina = juego.add.audio('gasolina');

        // Fondo
        fondo = juego.add.tileSprite(0, 0, 290, 540, 'bg');

        // Jugador
        carro = juego.add.sprite(juego.width / 2, 496, 'carro');
        carro.anchor.setTo(0.5);

        juego.physics.arcade.enable(carro);

        // Enemigos
        enemigos = juego.add.group();
        enemigos.enableBody = true;

        enemigos.createMultiple(20, 'carroMalo');

        enemigos.setAll('anchor.x', 0.5);
        enemigos.setAll('anchor.y', 0.5);
        enemigos.setAll('outOfBoundsKill', true);
        enemigos.setAll('checkWorldBounds', true);

        // Gasolinas
        gasolinas = juego.add.group();
        gasolinas.enableBody = true;

        gasolinas.createMultiple(20, 'gasolina');

        gasolinas.setAll('anchor.x', 0.5);
        gasolinas.setAll('anchor.y', 0.5);
        gasolinas.setAll('outOfBoundsKill', true);
        gasolinas.setAll('checkWorldBounds', true);

        // Timers
        timer = juego.time.events.loop(
            1500,
            this.crearCarroMalo,
            this
        );

        timerGasolina = juego.time.events.loop(
            1500,
            this.crearGasolina,
            this
        );

        // Teclado
        cursores = juego.input.keyboard.createCursorKeys();
    },

    update: function () {

        fondo.tilePosition.y += 3;

        juego.physics.arcade.overlap(
            carro,
            enemigos,
            this.colisionEnemigo,
            null,
            this
        );

        juego.physics.arcade.overlap(
            carro,
            gasolinas,
            this.colisionGasolina,
            null,
            this
        );

        if (cursores.right.isDown && carro.position.x < 245) {
            carro.position.x += 5;
        }
        else if (cursores.left.isDown && carro.position.x > 45) {
            carro.position.x -= 5;
        }
    },

    crearCarroMalo: function () {

        var posicion = Math.floor(Math.random() * 3) + 1;

        var enemigo = enemigos.getFirstDead();

        if (!enemigo) return;

        enemigo.reset(posicion * 73, 0);

        if (nivel === 1) {

            enemigo.loadTexture('carroMalo');
            enemigo.body.velocity.y = 200;

        } else {

            enemigo.loadTexture('carroMalo1');
            enemigo.body.velocity.y = 350;
        }

        enemigo.anchor.setTo(0.5);
    },

    crearGasolina: function () {

        var posicion = Math.floor(Math.random() * 3) + 1;

        var gasolina = gasolinas.getFirstDead();

        if (!gasolina) return;

        gasolina.reset(posicion * 73, 0);

        gasolina.body.velocity.y = 200;

        gasolina.anchor.setTo(0.5);
    },

    colisionEnemigo: function (carro, enemigo) {

        enemigo.kill();

        vidas--;

        vidasElement.textContent = vidas;

        sonidoChoque.play();

        if (vidas <= 0) {

            musica.stop();

            alert("VUELVE A INTENTARLO");

            location.reload();
        }
    },

    colisionGasolina: function (carro, gasolina) {

        gasolina.kill();

        score++;

        scoreElement.textContent = score;

        sonidoGasolina.play();

        this.verificarNivel();
    },

    verificarNivel: function () {

        if (score >= 3 && nivel === 1) {

            nivel = 2;

            nivelElement.textContent = nivel;

            alert("🚗 NIVEL 2");

            juego.time.events.remove(timer);

            timer = juego.time.events.loop(
                1000,
                this.crearCarroMalo,
                this
            );
        }

        if (score >= 6) {

            musica.stop();

            alert(
                "GANASTE\n\nPuntaje: " + score
            );

            location.reload();
        }
    }
};