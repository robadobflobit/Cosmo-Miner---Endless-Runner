class Credits extends Phaser.Scene {
    constructor() {
        super("creditsScene");
    }

    create() {
        this.add.bitmapText(centerX, centerY - textSpacer*4, 'midnew', 'Credits', 48).setOrigin(0.5);
        this.add.bitmapText(centerX, centerY - textSpacer*2, 'midnew', 'Created by Robert Lai', 32).setOrigin(0.5);
        this.add.bitmapText(centerX, centerY - textSpacer*1+20, 'midnew', 'Visual Assets and SFX by Robert Lai', 32).setOrigin(0.5);
        this.add.bitmapText(centerX, centerY + textSpacer, 'midnew', '"Sirius SciFi" Track by "Wee Free Music"', 32).setOrigin(0.5);
        this.add.bitmapText(centerX, centerY + textSpacer*2+20, 'midnew', '"Midnew" Font by "Khurasan"', 32).setOrigin(0.5);
        this.add.bitmapText(centerX, centerY + textSpacer*4, 'midnew', 'Press UP to Return to Title', 20).setOrigin(0.5);
        cursors = this.input.keyboard.createCursorKeys();
    }

    update() {
        if (Phaser.Input.Keyboard.JustDown(cursors.up)) {
            this.sound.play('select')
            this.scene.start("titleScene")
        }
    }
}