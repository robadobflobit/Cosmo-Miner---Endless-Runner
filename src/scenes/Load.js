class Load extends Phaser.Scene {
    constructor() {
        super("loadScene");
    }

    preload() {

        let loadingBar = this.add.graphics()
        this.load.on('progress', (value) => {
            loadingBar.clear()
            loadingBar.fillStyle(0xffffff, 1)
            loadingBar.fillRect(0, centerY, w * value, 5)
        })
        this.load.on('complete', () => {
            loadingBar.destroy()
        })
        this.load.path = './assets/'
        this.load.bitmapFont('midnew', 'fonts/midnew.png', 'fonts/midnew.xml')
        this.load.image('asteroid', 'images/asteroid.png')
        this.load.image('mine', 'images/mine.png')
        this.load.image('fireParticle', 'images/fireParticle.png')
        this.load.image('rockParticle', 'images/rockParticle.png')
        this.load.spritesheet('cosmonaut', 'images/cosmonaut.spr.png', {frameWidth: 64, frameHeight: 64})
        this.load.audio('break', 'audio/snd_asteroid_break.wav')
        this.load.audio('mine', 'audio/snd_mine_explosion.wav')
        this.load.audio('select', 'audio/blipSelect.wav')
        this.load.audio('music', 'audio/music.mp3')
    }
    
    create() {
        window.localStorage ? console.log('Local storage supported') : console.log('Local storage not supported')
        this.scene.start('titleScene')
    }      
}