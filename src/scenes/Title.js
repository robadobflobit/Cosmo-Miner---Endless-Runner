class Title extends Phaser.Scene {
    constructor() {
        super("titleScene");
    }

    create() {

        let title01 = this.add.bitmapText(centerX, centerY - textSpacer*3, 'midnew', 'C   SM    MINER', 64).setOrigin(0.5);
        
        this.add.bitmapText(centerX, centerY - textSpacer, 'midnew', 'Press UP to Start', 32).setOrigin(0.5);
        this.add.bitmapText(centerX, centerY + textSpacer*0.5, 'midnew', 'Use Arrow Keys to Move', 32).setOrigin(0.5);
        this.add.bitmapText(centerX, centerY + textSpacer, 'midnew', 'Harvest Asteroids and Avoid Mines', 28).setOrigin(0.5);
        this.add.bitmapText(centerX, h - textSpacer, 'midnew', 'Created by Robert Lai 2026', 20).setOrigin(0.5);
        this.add.bitmapText(centerX, h - textSpacer*0.5, 'midnew', 'Press DOWN for Credits', 20).setOrigin(0.5);
        this.add.image(centerX-14, centerY - textSpacer*2.9, 'asteroid').setScale(1.8)
        this.add.image(centerX*0.6+15, centerY - textSpacer*2.9, 'mine').setScale(1.8)

        cursors = this.input.keyboard.createCursorKeys()
    }

    update() {
        if (Phaser.Input.Keyboard.JustDown(cursors.up)) {
            this.sound.play('select')
            this.scene.start("playScene")
        }
        if (Phaser.Input.Keyboard.JustDown(cursors.down)) {
            this.sound.play('select')
            this.scene.start("creditsScene")
        }
    }
}