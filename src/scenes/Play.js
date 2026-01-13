class Play extends Phaser.Scene {
    constructor() {
        super('playScene');
        console.log('Play: constructor');
    }

    // If you pass an object to scene.start, it will automatically
    // pass that object as a parameter to the init of the scene it started
    init(stats) {
        console.log('Play: init');
        this.HP = stats.HP;
        this.EXP = stats.EXP;
    }

    create() {
        console.log('Play: create');
        console.log(`HP: ${this.HP} EXP: ${this.EXP}`);

        // Adding a scene that is not given in the initial config
        this.scene.add('statsoverlayScene', StatsOverlay, false);
        //                  ^^                  ^^
        //            name in scene        js class name

        // start a new scene WITHOUT killing the caller
        this.scene.launch('statsoverlayScene');
    }

    update() {
        //console.log('Play: update');
    }
}
