// level_001.js

var levelData = {
    id: 'level_001',
    name: 'Neighborhood Street',
    musicId: 'dark_woods',
    worldWidth: 7000,
    activePlayer: 'Teri',
    items: [
        // Obstacles
        {
            type: 'obstacle',
            name: 'Crate01',
            x: 600,
            offsetY: -80,
            width: 80,
            height: 20,
            bgcolor: 'rgb(139, 90, 43)',
            texture: ''
        },
        {
            type: 'obstacle',
            name: 'Platform01',
            x: 900,
            offsetY: -100,
            width: 180,
            height: 25,
            bgcolor: 'rgb(90, 90, 100)',
            texture: ''
        },
        {
            type: 'obstacle',
            name: 'Crate02',
            x: 1400,
            offsetY: -100,
            width: 100,
            height: 100,
            bgcolor: 'rgb(139, 90, 43)',
            texture: ''
        },

        // House 1 (Joan)
        {
            type: 'scenery',
            name: 'vacuum',
            x: 2100,
            offsetY: -180,
            width: 120,
            height: 120,
            bgcolor: 'transparent',
            texture: 'src/textures/vacuum/vacuum_001.gif',
            zIndex: 1
        },
        {
            type: 'scenery',
            name: 'monica_cleaning',
            x: 2330,
            offsetY: -165,
            width: 120,
            height: 120,
            bgcolor: 'transparent',
            texture: 'src/textures/vacuum/vacuum_002.gif',
            zIndex: 1
        },
        {
            type: 'scenery',
            name: 'joan_house',
            x: 2000,
            offsetY: -500,
            width: 500,
            height: 500,
            bgcolor: 'transparent',
            texture: 'src/textures/house/house_001_windows.webp',
            zIndex: 2
        },

        // House 2 (Teri)
        {
            type: 'scenery',
            name: 'monica_cleaning_small_vacuum',
            x: 2565,
            offsetY: -161,
            width: 90,
            height: 90,
            bgcolor: 'transparent',
            texture: 'src/textures/vacuum/vacuum_004.gif',
            zIndex: 1
        },
        {
            type: 'scenery',
            name: 'random_vacuum',
            x: 2795,
            offsetY: -160,
            width: 90,
            height: 90,
            bgcolor: 'transparent',
            texture: 'src/textures/vacuum/vacuum_003.gif',
            zIndex: 1
        },
        {
            type: 'scenery',
            name: 'teri_house',
            x: 2470,
            offsetY: -500,
            width: 500,
            height: 500,
            bgcolor: 'transparent',
            texture: 'src/textures/house/house_001_windows.webp',
            zIndex: 2
        },

        // House 3 (Debra)
        {
            type: 'scenery',
            name: 'brady_vacuum',
            x: 3066,
            offsetY: -150,
            width: 90,
            height: 90,
            bgcolor: 'transparent',
            texture: 'src/textures/vacuum/vacuum_001.gif',
            zIndex: 1
        },
        {
            type: 'scenery',
            name: 'kitchen',
            x: 3300,
            offsetY: -143,
            width: 90,
            height: 90,
            bgcolor: 'transparent',
            texture: 'src/textures/vacuum/kitchen_001.gif',
            zIndex: 1
        },
        {
            type: 'scenery',
            name: 'debra_house',
            x: 2970,
            offsetY: -500,
            width: 500,
            height: 500,
            bgcolor: 'transparent',
            texture: 'src/textures/house/house_001_windows.webp',
            zIndex: 2
        },

        // Room + Video
        {
            type: 'video',
            name: 'VacuumVideo',
            x: 3670,
            offsetY: -170,
            width: 280,
            videoSrc: 'src/textures/vacuum/vacuum_001.mp4',
            zIndex: 1
        },
        {
            type: 'scenery',
            name: 'room',
            x: 3600,
            offsetY: -350,
            width: 370,
            height: 350,
            bgcolor: 'transparent',
            texture: 'src/textures/house/room_001.webp',
            zIndex: 2
        },

        // Characters
        {
            type: 'entity',
            name: 'Teri',
            x: 3150,
            offsetY: -140,
            width: 80,
            height: 140,
            bgcolor: 'transparent',
            frames: teri_textures,
            frameDelay: 200,
            animSets: {
                idle:
                {
                    frames: [teri_textures[0]],
                    frameDelay: 60
                },
                walk:
                {
                    frames: teri_textures,
                    frameDelay: 14
                },
                jump:
                {
                    frames: [teri_textures[2]],
                    frameDelay: 60
                },
                fall:
                {
                    frames: [teri_textures[3]],
                    frameDelay: 60
                },
                happy:
                {
                    frames: [teri_textures[1], teri_textures[2]],
                    frameDelay: 22
                },
                sad:
                {
                    frames: [teri_textures[0]],
                    frameDelay: 120
                }
            }
        },
        {
            type: 'entity',
            name: 'Joan',
            x: 3200,
            offsetY: -140,
            width: 70,
            height: 140,
            bgcolor: 'transparent',
            frames: joan_textures,
            frameDelay: 200
        },
        {
            type: 'entity',
            name: 'Brie',
            x: 3300,
            offsetY: -140,
            width: 80,
            height: 140,
            bgcolor: 'transparent',
            frames: brie_textures,
            frameDelay: 200
        }
    ]
};

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

