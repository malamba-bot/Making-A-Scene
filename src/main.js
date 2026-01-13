// Code Practice: Making a Scene
// Name: Max Kinet
// Date: 1/12/2026 

"use strict"

let config = {
    type: Phaser.AUTO,
    scene: [MainMenu, Play]
    //^^ Must be singular
}

let game = new Phaser.Game(config)
