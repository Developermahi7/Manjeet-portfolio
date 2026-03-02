// Scroll function
function scrollToSection() {
    document.getElementById("about").scrollIntoView({ behavior: "smooth" });
}

// GSAP Animation
gsap.from(".profile-card", {
    opacity: 0,
    y: 100,
    duration: 1.5,
    ease: "power3.out"
});

// THREE JS BACKGROUND

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({alpha: true});
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById("canvas-container").appendChild(renderer.domElement);

const geometry = new THREE.TorusKnotGeometry(10, 3, 100, 16);
const material = new THREE.MeshBasicMaterial({color: 0x00ffff, wireframe: true});
const torus = new THREE.Mesh(geometry, material);
scene.add(torus);

camera.position.z = 30;

function animate() {
    requestAnimationFrame(animate);
    torus.rotation.x += 0.01;
    torus.rotation.y += 0.01;
    renderer.render(scene, camera);
}
// Add this at the top of main.js to keep track of the voice
let synth = window.speechSynthesis;
let isSpeaking = false;

function toggleVoice() {
    const status = document.getElementById("ai-status");
    
    // Check if browser supports speech
    if (!('speechSynthesis' in window)) {
        status.innerText = "System: Speech Not Supported";
        return;
    }

    // Visual feedback
    status.innerText = "System: Listening...";
    status.style.color = "#00ffff";

    // Create the message
    const welcomeText = "System online. Hello Manjeet. I am your AI assistant. I can help visitors navigate your .NET Core and SQL expertise. What shall we demonstrate first?";
    
    // GOD LEVEL TIP: Use a small delay to ensure the click event is fully registered by the browser
    setTimeout(() => {
        speak(welcomeText);
    }, 300);
}

function speak(text) {
    // Cancel any ongoing speech
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Find a "God Level" futuristic voice (usually 'Google UK English Male' or 'Microsoft Natural')
    const voices = synth.getVoices();
    // Prefer a deeper, professional voice
    utterance.voice = voices.find(v => v.name.includes('Male') || v.name.includes('Google')) || voices[0];
    
    utterance.pitch = 0.85; // Slightly lower for a "Tech" feel
    utterance.rate = 0.95;  // Slightly slower for clarity
    utterance.volume = 1;

    utterance.onstart = () => {
        document.getElementById("ai-status").innerText = "System: Transmitting...";
    };

    utterance.onend = () => {
        document.getElementById("ai-status").innerText = "System: Ready";
    };

    utterance.onerror = (event) => {
        console.error("SpeechSynthesis Error:", event);
        document.getElementById("ai-status").innerText = "System: Error";
    };

    synth.speak(utterance);
}

// Crucial: Pre-load voices (some browsers need this)
window.speechSynthesis.onvoiceschanged = () => {
    synth.getVoices();
};
animate();