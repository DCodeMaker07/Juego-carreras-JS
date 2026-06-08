var juego = new Phaser.Game(290, 540, Phaser.CANVAS, 'bloque_juego');

juego.state.add('Juego', Juego);
juego.state.start('Juego');

var Principal = {

    create: function(){

        juego.add.text(
            40,
            150,
            "CARRERAS",
            {
                font:"40px Arial",
                fill:"#ffffff"
            }
        );

        juego.add.text(
            20,
            220,
            "Elio David",
            {
                font:"30px Arial",
                fill:"#ffff00"
            }
        );

        juego.add.text(
            20,
            320,
            "Presiona ESPACIO",
            {
                font:"24px Arial",
                fill:"#ffffff"
            }
        );

        var tecla =
            juego.input.keyboard.addKey(
                Phaser.Keyboard.SPACEBAR
            );

        tecla.onDown.add(function(){

            juego.state.start("Juego");

        });
    }
};