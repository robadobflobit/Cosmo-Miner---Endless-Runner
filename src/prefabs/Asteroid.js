class Asteroid extends Phaser.GameObjects.Sprite {
    constructor(scene, velocity, asteroidWidth, asteroidHeight) {

        super(scene, game.config.width + asteroidWidth, Phaser.Math.Between(asteroidHeight/2, game.config.height - asteroidHeight/2), 'asteroid')
        this.parentScene = scene
        this.parentScene.add.existing(this)
        this.parentScene.physics.add.existing(this)
        this.body.setVelocityX(velocity)
        this.body.setImmovable()
        this.newAsteroid = true
    }

    update() {
        if(this.newAsteroid && this.x < centerX) {
            this.parentScene.addAsteroid(this.parentContainer, this.velocity)
            this.newAsteroid = false
        }
        if(this.x < - this.width) {
            this.destroy()
        }
    }
}