        const SVG_DATA = `data:image/svg+xml;charset=utf-8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" fill="none"><path fill="#ffffff" d="M384.058 246.907c-69.514 0-115.53 29.373-140.987 64.619l-6.853-54.828H106v496.395h144.904V440.767c20.56-29.373 47.975-57.766 92.033-57.766 47.976 0 74.412 37.205 74.412 92.033v278.059h144.903V440.767c19.58-30.354 47.975-57.766 91.053-57.766 47.974 0 75.391 37.205 75.391 92.033v45.536a154.65 154.65 0 0 1 70.23-16.869 154.66 154.66 0 0 1 59.173 11.769v.001c5.31 2.2 10.483 4.69 15.496 7.455v-55.724c.003-134.135-62.653-220.295-178.191-220.295-76.366 0-127.277 35.249-162.525 85.183-29.371-53.852-79.304-85.183-148.821-85.183Z"/><path fill="#6F00FF" d="M798.923 563.595a94.683 94.683 0 0 0-66.986 27.746v.002a94.744 94.744 0 0 0-27.751 66.988 94.69 94.69 0 0 0 27.75 66.987v.003a94.683 94.683 0 0 0 66.986 27.746 94.703 94.703 0 0 0 66.988-27.747 94.71 94.71 0 0 0 27.746-66.989 94.698 94.698 0 0 0-7.212-36.251v-.008a94.779 94.779 0 0 0-20.529-30.728 94.799 94.799 0 0 0-30.735-20.537 94.77 94.77 0 0 0-36.254-7.212h-.003Z"/></svg>')}`;

        const UNIVERSE_NEON = [

            { 
                id: 'mosaik', type: 'mothership', name: 'MOSAIK', r: 80, x: 0, y: -600, 
                sub: 'Mothership', 
                desc: 'Das zentrale Interface für digitales Design und kreative Entwicklung. Hier verschmelzen Code und Ästhetik zu neuen Universen.',
                stats: { "Klasse": "Mothership", "Status": "Online", "System": "Neon Core" }, 
                comp: 'Pixel, Vektoren, Code-Fragmente.', 
                missions: 'Design Innovation, Branding, Web Development.',
                link: 'https://mosaik-design.at/'
            },
            { id: 'bh', type: 'planet', name: 'Singularität', r: 150, color: '#000', x: 0, y: 0, glow: '#d946ef', sub: 'Schwarzes Loch', desc: 'Ein Punkt im Raum mit unendlicher Dichte. Die Gravitation ist so stark, dass nicht einmal Licht entkommen kann.', stats:{"Masse":"4 Mio Sonnen", "Horizont": "12 Mio km"}, comp:"Raumzeit-Krümmung", missions:"-" },
            { id: 'crystal', type: 'planet', name: 'Xylos', r: 90, color: '#10b981', x: 1800, y: 400, glow: '#34d399', sub: 'Kohlenstoff-Welt', desc: 'Ein hypothetischer Planet, der hauptsächlich aus kristallinem Kohlenstoff (Diamant) besteht.', stats:{"Härte":"10 (Mohs)", "Wert": "Unbezahlbar"}, comp:"Reiner Kohlenstoff", missions:"-" },
            { id: 'wormhole_return', type: 'wormhole', name: 'Riss', r: 60, color: '#fff', x: -1000, y: 0, glow: '#0ea5e9', sub: 'Portal', desc: 'Weg zurück in das Sol-System.', stats:{}, comp:"-", missions:"-" }
        ];

    const STATE = {
        hp: 100,
        maxHp: 100,
        hasCannon: false,
        isSuper: false,
        neonTime: 0, // Zeit im Neon Universum (für Schwierigkeit)
        projectiles: [],
        enemyProjectiles: [],
        enemies: [],
        easterEgg: null, // {x, y, type: 'unicorn'|'ufo'}
        lastShot: 0
    };

    const newNeonObjects = [
        { 
            id: 'cyber_prime', type: 'planet', name: 'Cyber Prime', r: 110, color: '#2dd4bf', x: -1500, y: 800, glow: '#5eead4',
            sub: 'Daten-Archiv', 
            desc: 'Ein Planet vollständig aus vernetzten Server-Farmen. Die Atmosphäre besteht aus verdampftem Kühlmittel.',
            stats: {"Speicher": "999 Yottabyte", "Latenz": "0ms", "Bevölkerung": "K.I. Cluster"}, 
            comp: 'Silizium, Graphen, Lichtleiter.', missions: '-'
        },
        { 
            id: 'void_echo', type: 'planet', name: 'Void Echo', r: 70, color: '#4c1d95', x: 2200, y: -900, glow: '#8b5cf6',
            sub: 'Geisterwelt', 
            desc: 'Dieser Planet flackert in und aus der Existenz. Sensoren spielen verrückt.',
            stats: {"Phase": "Instabil", "Gefahr": "Hoch"}, comp: 'Dunkle Materie.', missions: '-'
        },

        {
            id: 'weapon_gateway', type: 'station', name: 'Ares Armory', r: 35, color: '#ef4444', x: -500, y: -1200, glow: '#f87171',
            sub: 'Waffen-Systeme', desc: 'Docken Sie hier an, um Verteidigungssysteme zu installieren.'
        }
    ];

UNIVERSE_NEON.push(...newNeonObjects);
    function extensionUpdate() {
        const isNeon = currentUniverseId === 'NEON';


        updateProjectiles();

        if (isNeon) {
            STATE.neonTime++;
            handleEnemies();
            handleEasterEgg();
            checkCollisions();

            if (STATE.isSuper && STATE.hp < STATE.maxHp) STATE.hp += 0.05;
        } else {

            STATE.enemies = [];
            STATE.enemyProjectiles = [];
            STATE.neonTime = 0;
            STATE.hp=Math.min(STATE.hp+0.1,STATE.maxHp); // Langsame Reparatur in Sol
        }
    }

    function handleEnemies() {


        const difficulty = Math.floor(STATE.neonTime / 600) + 1;
        const maxEnemies = 2 + difficulty; 
        const spawnChance = 0.01 + (difficulty * 0.002);

        if (STATE.enemies.length < maxEnemies && Math.random() < spawnChance) {
            spawnEnemy(difficulty);
        }

        STATE.enemies.forEach(e => {

            const dx = rocket.x - e.x;
            const dy = rocket.y - e.y;
            const dist = Math.hypot(dx, dy);
            const angle = Math.atan2(dy, dx);

            if (dist > 300) {
                e.vx += Math.cos(angle) * 0.2;
                e.vy += Math.sin(angle) * 0.2;
            } else {

                e.vx *= 0.95;
                e.vy *= 0.95;
            }

            const speed = Math.hypot(e.vx, e.vy);
            if (speed > e.maxSpeed) {
                e.vx = (e.vx / speed) * e.maxSpeed;
                e.vy = (e.vy / speed) * e.maxSpeed;
            }

            e.x += e.vx;
            e.y += e.vy;

            e.cooldown--;
            if (e.cooldown <= 0 && dist < 800) {
                shootEnemyProjectile(e);
                e.cooldown = 100 - (difficulty * 5); // Schnelleres Schießen bei höherer Schwierigkeit
                if (e.cooldown < 30) e.cooldown = 30;
            }
        });
    }

    function spawnEnemy(difficulty) {

        const angle = Math.random() * Math.PI * 2;
        const dist = 1000 + Math.random() * 500;
        const type = difficulty > 5 ? (Math.random() > 0.5 ? 'heavy' : 'scout') : 'scout';
        
        STATE.enemies.push({
            x: rocket.x + Math.cos(angle) * dist,
            y: rocket.y + Math.sin(angle) * dist,
            vx: 0, vy: 0,
            hp: type === 'heavy' ? 50 : 20,
            maxHp: type === 'heavy' ? 50 : 20,
            type: type,
            maxSpeed: type === 'heavy' ? 3 : 6,
            cooldown: 50,
            size: type === 'heavy' ? 25 : 15,
            color: type === 'heavy' ? '#f59e0b' : '#ef4444'
        });
    }

    function shootEnemyProjectile(enemy) {
        const angle = Math.atan2(rocket.y - enemy.y, rocket.x - enemy.x);

        const spread = (Math.random() - 0.5) * 0.2;
        
        STATE.enemyProjectiles.push({
            x: enemy.x, y: enemy.y,
            vx: Math.cos(angle + spread) * 8,
            vy: Math.sin(angle + spread) * 8,
            life: 120,
            dmg: enemy.type === 'heavy' ? 20 : 10
        });
    }

    function handleEasterEgg() {
        if (!STATE.easterEgg) {

            if (Math.random() < 0.0005) {
                const angle = Math.random() * Math.PI * 2;
                STATE.easterEgg = {
                    x: rocket.x + Math.cos(angle) * 800,
                    y: rocket.y + Math.sin(angle) * 800,
                    type: Math.random() > 0.5 ? 'unicorn' : 'ufo',
                    angle: 0
                };
                showNotification(STATE.easterEgg.type === 'unicorn' ? "MAGISCHE ENERGIE ORTET" : "FREUNDLICHES SIGNAL ORTET");
            }
        } else {

            STATE.easterEgg.x += Math.sin(Date.now() * 0.001) * 2;
            STATE.easterEgg.y += Math.cos(Date.now() * 0.001) * 2;
            STATE.easterEgg.angle += 0.01;

            const dist = Math.hypot(rocket.x - STATE.easterEgg.x, rocket.y - STATE.easterEgg.y);
            if (dist < 50) {
                activateSuperMode();
                STATE.easterEgg = null;
            }

            if (dist > 3000) STATE.easterEgg = null;
        }
    }

    function activateSuperMode() {
        STATE.isSuper = true;
        STATE.maxHp = 200;
        STATE.hp = 200;
        STATE.hasCannon = true; // Super mode gibt automatisch Waffen
        showNotification("SUPER-SCHIFF AKTIVIERT!");

        for(let i=0; i<50; i++) {
            particles.push({
                x: rocket.x, y: rocket.y,
                vx: (Math.random()-0.5)*10, vy: (Math.random()-0.5)*10,
                life: 60, color: '#fff'
            });
        }
    }

    function updateProjectiles() {

        for (let i = STATE.projectiles.length - 1; i >= 0; i--) {
            let p = STATE.projectiles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.life--;
            if (p.life <= 0) STATE.projectiles.splice(i, 1);
        }

        for (let i = STATE.enemyProjectiles.length - 1; i >= 0; i--) {
            let p = STATE.enemyProjectiles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.life--;
            if (p.life <= 0) STATE.enemyProjectiles.splice(i, 1);
        }
    }

    function checkCollisions() {

        STATE.projectiles.forEach((p, pIdx) => {
            STATE.enemies.forEach((e, eIdx) => {
                const dist = Math.hypot(p.x - e.x, p.y - e.y);
                if (dist < e.size + 10) {

                    e.hp -= 10; // Player dmg
                    p.life = 0; // Kugel weg

                    particles.push({x: e.x, y: e.y, vx: p.vx*0.2, vy: p.vy*0.2, life: 10, color: '#fff'});
                    
                    if (e.hp <= 0) {

                        for(let k=0; k<10; k++) {
                            particles.push({
                                x: e.x, y: e.y, 
                                vx: (Math.random()-0.5)*5, vy: (Math.random()-0.5)*5, 
                                life: 30, color: e.color
                            });
                        }
                        STATE.enemies.splice(eIdx, 1);
                    }
                }
            });
        });

        STATE.enemyProjectiles.forEach((p, pIdx) => {
            const dist = Math.hypot(p.x - rocket.x, p.y - rocket.y);
            if (dist < 20) {
                takeDamage(p.dmg);
                p.life = 0;
            }
        });
    }

    function takeDamage(amount) {
        if (STATE.isSuper) amount *= 0.5; // Armor im Super Mode
        STATE.hp -= amount;

        cam.x += (Math.random()-0.5) * 20;
        cam.y += (Math.random()-0.5) * 20;

        showNotification("WARNUNG: HÜLLENSCHADEN");

        if (STATE.hp <= 0) {
            playerDie();
        }
    }

    function playerDie() {

        for(let i=0; i<100; i++) {
            particles.push({
                x: rocket.x, y: rocket.y,
                vx: (Math.random()-0.5)*15, vy: (Math.random()-0.5)*15,
                life: 100, color: '#f00'
            });
        }
        
        STATE.hp = STATE.maxHp;
        STATE.enemies = [];
        STATE.enemyProjectiles = [];
        STATE.isSuper = false; // Super mode verlieren



        warp('SOL');
        showNotification("KRITISCHER FEHLER - NOTFALL WARP EINGELEITET");
    }

    /**
     * VISUALS
     */
    function extensionDraw() {
        const ctx = document.getElementById('canvas').getContext('2d');
        const cx = cam.x;
        const cy = cam.y;

        if (STATE.easterEgg) {
            const e = STATE.easterEgg;
            ctx.save();
            ctx.translate(e.x - cx, e.y - cy);
            ctx.rotate(e.angle);
            ctx.font = "40px Arial";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(e.type === 'unicorn' ? '🦄' : '🛸', 0, 0);

            ctx.shadowBlur = 20;
            ctx.shadowColor = '#fff';
            ctx.beginPath(); ctx.arc(0,0,25,0,Math.PI*2); ctx.strokeStyle = "rgba(255,255,255,0.5)"; ctx.stroke();
            ctx.restore();
        }

        ctx.shadowBlur = 10; ctx.shadowColor = '#0ff';
        ctx.fillStyle = '#ccfbf1';
        STATE.projectiles.forEach(p => {
            ctx.beginPath(); ctx.arc(p.x - cx, p.y - cy, 3, 0, Math.PI*2); ctx.fill();
        });

        STATE.enemies.forEach(e => {
            ctx.save();
            ctx.translate(e.x - cx, e.y - cy);

            ctx.rotate(Math.atan2(e.vy, e.vx) + Math.PI/2);
            
            ctx.shadowBlur = 10; ctx.shadowColor = e.color;
            ctx.fillStyle = e.color;

            ctx.beginPath();
            ctx.moveTo(0, -e.size);
            ctx.lineTo(e.size/2, e.size);
            ctx.lineTo(-e.size/2, e.size);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = 'red';
            ctx.fillRect(-10, -e.size - 10, 20, 3);
            ctx.fillStyle = '#0f0';
            ctx.fillRect(-10, -e.size - 10, 20 * (e.hp / e.maxHp), 3);

            ctx.restore();
        });

        ctx.shadowColor = '#f00';
        ctx.fillStyle = '#fca5a5';
        STATE.enemyProjectiles.forEach(p => {
            ctx.beginPath(); ctx.arc(p.x - cx, p.y - cy, 4, 0, Math.PI*2); ctx.fill();
        });
        ctx.shadowBlur = 0;

        drawPlayerHUD(ctx);
    }

    function drawPlayerHUD(ctx) {

        if (STATE.isSuper) {
            const rx = rocket.x - cam.x;
            const ry = rocket.y - cam.y;
            ctx.save();
            ctx.translate(rx, ry);
            ctx.rotate(Date.now() * 0.005);
            ctx.strokeStyle = `hsl(${Date.now() % 360}, 100%, 50%)`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, 30, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        }


        if (currentUniverseId === 'NEON' || STATE.hp < STATE.maxHp) {
            const rx = rocket.x - cam.x;
            const ry = rocket.y - cam.y;
            
            const barW = 40;
            const barH = 4;
            const yOff = 30;

            ctx.fillStyle = 'rgba(0,0,0,0.5)';
            ctx.fillRect(rx - barW/2, ry + yOff, barW, barH);
            
            const hpPerc = Math.max(0, STATE.hp / STATE.maxHp);
            ctx.fillStyle = hpPerc > 0.5 ? '#10b981' : (hpPerc > 0.2 ? '#f59e0b' : '#ef4444');
            ctx.fillRect(rx - barW/2, ry + yOff, barW * hpPerc, barH);
        }
    }

    window.addEventListener('keydown', (e) => {
        if (!modal.open && !e.target.closest('button') && e.code === 'Space') {
            if (!STATE.hasCannon) {

                if (Date.now() - STATE.lastShot > 2000) { // Spam verhindern
                    showNotification("KEINE WAFFENSYSTEME INSTALLIERT");
                    STATE.lastShot = Date.now();
                }
                return;
            }

            const now = Date.now();
            const fireRate = STATE.isSuper ? 100 : 300; // Schneller im Super Mode
            
            if (now - STATE.lastShot > fireRate) {
                STATE.lastShot = now;

                const speed = 15;
                const offset = 20;

                if (STATE.isSuper) {
                    [-0.2, 0, 0.2].forEach(angleOffset => {
                        STATE.projectiles.push({
                            x: rocket.x + Math.cos(rocket.angle) * offset,
                            y: rocket.y + Math.sin(rocket.angle) * offset,
                            vx: Math.cos(rocket.angle + angleOffset) * speed + rocket.vx,
                            vy: Math.sin(rocket.angle + angleOffset) * speed + rocket.vy,
                            life: 60
                        });
                    });
                } else {

                    STATE.projectiles.push({
                        x: rocket.x + Math.cos(rocket.angle) * offset,
                        y: rocket.y + Math.sin(rocket.angle) * offset,
                        vx: Math.cos(rocket.angle) * speed + rocket.vx,
                        vy: Math.sin(rocket.angle) * speed + rocket.vy,
                        life: 50
                    });
                }
            }
        }
    });
