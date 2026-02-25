class Play extends Phaser.Scene {
    constructor() {
        super("playScene");
    }

    init() {
        this.asteroidSpawnDelay = 2500
        this.asteroidSpeed = -450
        this.asteroidSpeedMax = -1000

        this.mineSpawnDelay = 3000
        this.mineSpeed = -300
        this.mineSpeedMax = -1200

        this.cosmonautWidth = 32
        this.cosmonautHeight = 32
        this.cosmonautVelocity = 150
        this.cosmonautX = 32
        this.cosmonautMaxVelocity = 600
        this.cosmonautBounce = 0.5
        this.cosmonautDragY = 100
        this.cosmonautDragX = 100

        this.score = 0
        this.difficulty2 = 10
        this.difficulty3 = 20
    }

    create() {
        this.music = this.sound.add('music', {
            loop: true,
            volume: 0.5
        })
        this.music.play()

        this.cosmonaut = this.physics.add.sprite(this.cosmonautX, centerY, 'cosmonaut').setOrigin(0.5)
        this.cosmonaut.setCollideWorldBounds(true)
        this.cosmonaut.setBounce(this.cosmonautBounce)
        this.cosmonaut.setImmovable()
        this.cosmonaut.setMaxVelocity(this.cosmonautMaxVelocity, this.cosmonautMaxVelocity)
        this.cosmonaut.setDrag(this.cosmonautDragX, this.cosmonautDragY)
        this.cosmonaut.setDepth(1)
        this.cosmonaut.destroyed = false

        let scoreConfig = {
            fontFamily: 'midnew',
            fontSize: '32px',
            color: '#ffffff',
            align: 'center'
        }
        this.scoreText = this.add.bitmapText(centerX, textSpacer*0.5, 'midnew', `Score: ${this.score}`, 24).setOrigin(0.5).setDepth(1)
        

        this.anims.create({
            key: 'idle',
            frameRate: 0,
            repeat: -1,
            frames: this.anims.generateFrameNumbers('cosmonaut', {
                start: 0,
                end: 0
            })
        })

        this.anims.create({
            key: 'float',
            frameRate: 4,
            repeat: -1,
            frames: this.anims.generateFrameNumbers('cosmonaut', {
                start: 0,
                end: 1
            })
        })
        this.anims.create({
            key: 'mine',
            frameRate: 4,
            repeat: 1,
            frames: this.anims.generateFrameNumbers('cosmonaut', {
                start: 2,
                end: 3
            })
        })
        this.anims.create({
            key: 'hit',
            frameRate: 1,
            repeat: -1,
            frames: this.anims.generateFrameNumbers('cosmonaut', {
                start: 4,
                end: 0
            })
        })

        this.asteroidGroup = this.add.group({
            runChildUpdate: true
        })
        this.time.delayedCall(this.asteroidSpawnDelay, () => {
            this.addAsteroid()
        })

        this.mineGroup = this.add.group({
            runChildUpdate: true
        })
        this.time.delayedCall(this.mineSpawnDelay, () => {
            this.addMine()
        })

        cursors = this.input.keyboard.createCursorKeys()
    }

    addAsteroid() {
        let speedVarience = Phaser.Math.Between(0, 100)
        let asteroid = new Asteroid(this, this.asteroidSpeed - speedVarience, this.cosmonautWidth, this.cosmonautHeight)
        this.asteroidGroup.add(asteroid)
    }

    addMine() {
        let speedVarience = Phaser.Math.Between(0, 20)
        let mine = new Mine(this, this.mineSpeed - speedVarience, this.cosmonautWidth, this.cosmonautHeight)
        this.mineGroup.add(mine)

    }

    update() {

        if(!this.cosmonaut.destroyed) {
            if (cursors.left.isDown) {
                this.cosmonaut.setAccelerationX(-this.cosmonautVelocity)
                this.cosmonaut.anims.play('float', true)
            } else if (cursors.right.isDown) {
                this.cosmonaut.setAccelerationX(this.cosmonautVelocity)
                this.cosmonaut.anims.play('float', true)
            } else {
                this.cosmonaut.setAccelerationX(0)
                this.cosmonaut.anims.play('idle', true)
            }
    
            if (cursors.up.isDown) {
                this.cosmonaut.setAccelerationY(-this.cosmonautVelocity)
                this.cosmonaut.anims.play('float', true)
            } else if (cursors.down.isDown) {
                this.cosmonaut.setAccelerationY(this.cosmonautVelocity)
                this.cosmonaut.anims.play('float', true)
            } else {
                this.cosmonaut.setAccelerationY(0)
                this.cosmonaut.anims.play('idle', true)
            }

            this.physics.world.collide(this.cosmonaut, this.asteroidGroup, this.asteroidCollision, null, this)
            this.physics.world.collide(this.cosmonaut, this.mineGroup, this.mineCollision, null, this)
        }
    }

    asteroidCollision() {
        this.cosmonaut.anims.play('mine')
        this.sound.play('break')
        this.score += 1
        this.scoreText.setText(`Score: ${this.score}`)
        this.cameras.main.shake(100, 0.0075)

        if(this.score === this.difficulty2) {
            this.asteroidSpawnDelay -= 500
            this.asteroidSpeed -= 100
            this.mineSpawnDelay -= 500
            this.mineSpeed -= 100
        } else if(this.score === this.difficulty3) {
            this.asteroidSpawnDelay -= 500
            this.asteroidSpeed -= 100
            this.mineSpawnDelay -= 500
            this.mineSpeed -= 100
        }
        let asteroidBreak = this.cosmonaut.getBounds()
        
        let breakEmitter = this.add.particles(0,0, 'rockParticle', {
            alpha: { start: 1, end: 0 },
            scale: { start: 1, end: 0 },
            speed: { min: -100, max: 100 },
            lifespan: 1000,
            blendMode: 'ADD',
            emitZone: {
                source: new Phaser.Geom.Rectangle(asteroidBreak.x, asteroidBreak.y, asteroidBreak.width, asteroidBreak.height),
                type: 'edge',
                quantity: 50
            }
        })
        breakEmitter.explode(50)
    }

    mineCollision() {
        this.cosmonaut.anims.play('hit')
        this.sound.play('mine')
        this.cosmonaut.destroyed = true
        this.cameras.main.shake(500, 0.075)
        this.tweens.add({
            targets: this.music,
            volume:0,
            ease: 'Linear',
            duration: 2000
        })
        this.tweens.add({
            targets: this.cosmonaut,
            alpha: 0,
            duration: 2000,
            onComplete: () => {
                this.cosmonaut.destroy()
                this.time.delayedCall(1000, () => {this.scene.start("gameOverScene", {level: this.score})})
            }
        })
        let explosion = this.cosmonaut.getBounds()

            let explosionEmitter = this.add.particles(0,0, 'fireParticle', {
                alpha: { start: 1, end: 0 },
                scale: { start: 1, end: 0 },
                speed: { min: -100, max: 100 },
                lifespan: 1000,
                blendMode: 'ADD',
                emitZone: {
                    source: new Phaser.Geom.Rectangle(explosion.x, explosion.y, explosion.width, explosion.height),
                    type: 'edge',
                    quantity: 200
                }
            })

            explosionEmitter.explode(200)
    }
}
