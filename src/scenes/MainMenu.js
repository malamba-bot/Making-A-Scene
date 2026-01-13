class MainMenu extends Phaser.Scene {
    constructor() {
        super('mainmenuScene');
        console.log('MainMenu: constructor');
    }

    init() {
        console.log('MainMenu: init');
        this.HP = 100;
        this.EXP = 0;
        console.log(`HP: ${this.HP} EXP: ${this.EXP}`);
        console.log(this);
    }

    create() {
        console.log('MainMenu: create');

        let playerStats = {
            HP: this.HP,
            EXP: this.EXP
        }
        console.log(playerStats);
        // Start a new scene, calling its name in the config we passed to
        // Phaser.Game(). The object literal we passed will be given to the
        // init() of the called scene
        this.scene.start('playScene', playerStats);
    }
}
