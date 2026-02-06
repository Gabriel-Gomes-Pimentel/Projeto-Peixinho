var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,


    scene: {
        preload: preload,
        create: create,
        update: update
    }

};

var game = new Phaser.Game(config);

var nemo;

function preload() {
    this.load.image('lago', './assets/bg_azul-escuro.png');
    this.load.image('logo', './assets/logo-inteli_branco.png');
    this.load.image('peixe', './assets/peixes/peixinho_laranja.png');
    this.load.image('alga', './assets/alga-marinha.png');
    this.load.image('pedra', './assets/pedrinha.png');
}

function create() {
    this.add.image(400, 300, 'lago');
    this.add.image(400, 100, 'logo').setScale(0.5);
    nemo = this.add.image(400, 300, 'peixe')
    nemo.setOrigin(0.5, 0.5).setFlip(true, false);
    this.add.image(150, 500, 'alga').setScale(0.7);
    this.add.image(640, 550, 'pedra').setScale(0.6);
}

function update() {
    nemo.x = this.input.x;
    nemo.y = this.input.y;
}