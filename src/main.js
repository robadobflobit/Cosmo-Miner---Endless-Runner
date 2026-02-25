// Robert Lai
// Cosmo Miner
// ~ 15 Hours spent
// A mining frigate exploded on its way back from the asteroid belt, spraying its cargo of precious
// minerals across space! Your company has hired you to salvage as much of the valuable material as you
// can, but be careful! The ship's cargo also included some volatile explosive charges.

// Use arrow keys to move in zero gravity and collect asteroids while avoiding mines.

// Sources and Inspiration:
// Paddle Parkour, 2 Rocket 2 Patrol by Robert Lai, Phaser Docs
// Music: "Sirius SciFi" by "Wee Free Music"
// Font: "Midnew" by "Khurasan"

// I explained in an email to Nathan, but I ran into trouble with the deadline for this assignment so I didn't get to spend as much time as I would have liked. A finished version of this would have had fire trails for the asteroids, an intro cutscene showing the cargo ship exploding, a more interesting background, and a more reliable scoring system, since the current one occasionally counts asteroids multiple times.

// I think the most technically "interesting" thing that I did in this project was 
// The most visually interesting thing that I did in this project was the particle effects for the mines and asteroids.
'use strict'

let config = {
    parent: 'myGame',
    type: Phaser.AUTO,
    height: 640,
    width: 960,
    scale: {
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: {
                x: 0,
                y:0
            }
        }
    },
    scene: [ Load, Title, Play, GameOver, Credits]
}
let game = new Phaser.Game(config);

let centerX = game.config.width/2
let centerY = game.config.height/2
let w = game.config.width
let h = game.config.height
const textSpacer = 64

let highScore
let newHighScore = false
let cursors