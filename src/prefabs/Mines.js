class Mine extends Phaser.GameObjects.Sprite {
    constructor(scene, velocity, mineWidth, mineHeight) {

        super(scene, game.config.width + mineWidth, Phaser.Math.Between(mineHeight/2, game.config.height - mineHeight/2), 'mine')
        this.parentScene = scene
        this.parentScene.add.existing(this)
        this.parentScene.physics.add.existing(this)
        this.body.setVelocityX(velocity)
        this.body.setImmovable()
        this.newMine = true
    }

    update() {
        if(this.newMine && this.x < centerX) {
            this.parentScene.addMine(this.parentContainer, this.velocity)
            this.newMine = false
        }
        if(this.x < - this.width) {
            this.destroy()
            
        }
    }
}