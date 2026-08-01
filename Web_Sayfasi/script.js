const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

// Kalp Geometrisi Parametrik Fonksiyonu
function pointOnHeart(t) {
    return {
        x: 160 * Math.pow(Math.sin(t), 3),
        y: -(130 * Math.cos(t) - 50 * Math.cos(2 * t) - 20 * Math.cos(3 * t) - 10 * Math.cos(4 * t))
    };
}

// Parçacık Sınıfı
class Particle {
    constructor() {
        this.t = Math.random() * Math.PI * 2;
        const pos = pointOnHeart(this.t);
        
        // Kalp çizgisinin etrafına biraz rastgele dağılım ekle
        this.homeX = pos.x + (Math.random() - 0.5) * 35;
        this.homeY = pos.y + (Math.random() - 0.5) * 35;
        
        this.x = (Math.random() - 0.5) * width;
        this.y = (Math.random() - 0.5) * height;
        
        this.size = Math.random() * 2 + 1;
        this.color = `hsla(${340 + Math.random() * 30}, 100%, ${60 + Math.random() * 20}%, ${Math.random() * 0.7 + 0.3})`;
        this.speed = Math.random() * 0.04 + 0.02;
    }

    update(beatScale) {
        // Kalbin atış efektine göre hedef pozisyonu ölçekle
        const targetX = this.homeX * beatScale;
        const targetY = this.homeY * beatScale;

        // Yumuşak hareket (Lerp)
        this.x += (targetX - this.x) * this.speed;
        this.y += (targetY - this.y) * this.speed;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(width / 2 + this.x, height / 2 + this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// 450 adet parçacık oluştur
const particles = [];
for (let i = 0; i < 450; i++) {
    particles.push(new Particle());
}

let step = 0;

// Çizim & Döngü Fonksiyonu
function animate() {
    // İz bırakma efekti için yarı saydam siyah ile temizle
    ctx.fillStyle = "rgba(5, 5, 5, 0.15)";
    ctx.fillRect(0, 0, width, height);

    step += 0.05;
    // Kalp atışı ritmi (Nabız efekti)
    const beatScale = 1 + Math.sin(step) * 0.08 + Math.pow(Math.sin(step * 2), 4) * 0.05;

    particles.forEach(p => {
        p.update(beatScale);
        p.draw();
    });

    requestAnimationFrame(animate);
}

animate();