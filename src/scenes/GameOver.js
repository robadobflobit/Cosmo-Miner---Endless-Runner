class GameOver extends Phaser.Scene {
    constructor() {
        super("gameOverScene");
    }

    init(data) {
        this.level = data.level
    }

    create() {
        if(localStorage.getItem('highScore') != null) {
            let storedScore = parseInt(localStorage.getItem('highScore'))
            if(this.level > storedScore) {
                localStorage.setItem('highScore', this.level.toString())
                highScore = this.level
                newHighScore = true
            } else {
                highScore = parseInt(localStorage.getItem('highScore'))
                newHighScore = false
            }
        } else {
            highScore = this.level
            localStorage.setItem('highScore', highScore.toString())
            newHighScore = true
        }
        if(newHighScore) {
            this.add.bitmapText(centerX, centerY - textSpacer, 'midnew', 'New High Score!', 32).setOrigin(0.5);
        }
        this.add.bitmapText(centerX, centerY, 'midnew', `       You Salvaged ${this.level} Asteroids \nfrom the Mining Ship Wreckage!`, 48).setOrigin(0.5);
        this.add.bitmapText(centerX, centerY + textSpacer, 'midnew', `High Score: ${highScore}`, 32).setOrigin(0.5);
        this.add.bitmapText(centerX, h - textSpacer*0.5, 'midnew', 'Press UP to Restart', 32).setOrigin(0.5);
        cursors = this.input.keyboard.createCursorKeys();
    }

    update() {
        if(Phaser.Input.Keyboard.JustDown(cursors.up)) {
            this.scene.start("playScene")
        }
    }
}