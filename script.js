const floatingEmojis = ['🎉', '🎂', '✨', '💖', '🎈', '🌟'];
const burstEmojiList = ['🎉', '🎂', '✨', '💖'];
const fallingLogos = [
    { name: 'GitHub', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/github.svg', color: '#181717' },
    { name: 'Google', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/google.svg', color: '#4285F4' },
    { name: 'Microsoft', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoft.svg', color: '#F65314' },
    { name: 'Linux', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/linux.svg', color: '#FCC624' },
    { name: 'Samsung', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/samsung.svg', color: '#1428A0' },
    { name: 'HP', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/hp.svg', color: '#0096D6' },
    { name: 'Apple', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/apple.svg', color: '#000000' },
    { name: 'Asus', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/asus.svg', color: '#1B1464' },
    { name: 'Amazon', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazon.svg', color: '#FF9900' },
    { name: 'Intel', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/intel.svg', color: '#0071C5' },
    { name: 'Nvidia', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/nvidia.svg', color: '#76B900' },
    { name: 'IBM', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ibm.svg', color: '#0530AD' },
    { name: 'Cisco', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/cisco.svg', color: '#1BA0E2' },
    { name: 'Oracle', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/oracle.svg', color: '#F80000' },
    { name: 'Facebook', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/facebook.svg', color: '#1877F2' },
    { name: 'Twitter', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/twitter.svg', color: '#1DA1F2' },
    { name: 'Docker', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/docker.svg', color: '#2496ED' },
    { name: 'Firebase', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/firebase.svg', color: '#FFCA28' },
    { name: 'Ubuntu', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ubuntu.svg', color: '#E95420' },
    { name: 'Tesla', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/tesla.svg', color: '#CC0000' },
    { name: 'AMD', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amd.svg', color: '#ED1C24' },
    { name: 'Spotify', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/spotify.svg', color: '#1DB954' },
    { name: 'Slack', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/slack.svg', color: '#4A154B' },
    { name: 'Adobe', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/adobe.svg', color: '#FF0000' },
    { name: 'GitLab', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/gitlab.svg', color: '#FC6D26' }
];

async function loadLogoImage(img, config) {
    try {
        const response = await fetch(config.src);
        let svgText = await response.text();
        if (config.color) {
            svgText = svgText.replace(/currentColor/g, config.color);
            svgText = svgText.replace(/fill="none"/g, 'fill="' + config.color + '"');
        }
        const encoded = btoa(unescape(encodeURIComponent(svgText)));
        img.src = `data:image/svg+xml;base64,${encoded}`;
    } catch (error) {
        console.warn('Could not load colored logo, falling back to default:', config.name, error);
        img.src = config.src;
    }
}

function createFloatingEmojis() {
    const container = document.getElementById('floating-emojis');
    for (let i = 0; i < 20; i++) {
        const emoji = document.createElement('div');
        emoji.className = 'emoji';
        emoji.textContent = floatingEmojis[Math.floor(Math.random() * floatingEmojis.length)];
        emoji.style.left = Math.random() * 100 + '%';
        emoji.style.animationDelay = Math.random() * 10 + 's';
        emoji.style.fontSize = (Math.random() * 1.5 + 1) + 'em';
        container.appendChild(emoji);
    }
}

function createFallingLogos() {
    const container = document.getElementById('falling-logos');
    for (let i = 0; i < 24; i++) {
        const config = fallingLogos[i % fallingLogos.length];
        const logo = document.createElement('div');
        logo.className = 'logo-item';
        logo.style.left = Math.random() * 90 + '%';
        logo.style.top = Math.random() * 80 + '%';
        logo.style.animationDelay = `${Math.random() * 8}s`;
        logo.style.animationDuration = `${10 + Math.random() * 6}s`;
        logo.style.opacity = 0.8 + Math.random() * 0.2;

        const img = document.createElement('img');
        img.alt = config.name;
        img.className = 'logo-icon';
        loadLogoImage(img, config);
        logo.appendChild(img);
        
        container.appendChild(logo);
    }
}

function burstEmojis() {
    const container = document.getElementById('floating-emojis');
    for (let i = 0; i < 50; i++) {
        const emoji = document.createElement('div');
        emoji.className = 'emoji burst';
        emoji.textContent = burstEmojiList[Math.floor(Math.random() * burstEmojiList.length)];
        emoji.style.left = '50%';
        emoji.style.top = '50%';
        const angle = Math.random() * 2 * Math.PI;
        emoji.style.setProperty('--x', Math.cos(angle));
        emoji.style.setProperty('--y', Math.sin(angle));
        container.appendChild(emoji);

        setTimeout(() => {
            emoji.remove();
        }, 2000);
    }
}

function startCountdown() {
    const countdownEl = document.getElementById('countdown');
    let count = 3;
    countdownEl.textContent = count;
    console.log('Countdown started:', count);

    const interval = setInterval(() => {
        count--;
        console.log('Count:', count);
        if (count > 0) {
            countdownEl.textContent = count;
        } else {
            clearInterval(interval);
            console.log('Countdown finished');
            countdownEl.classList.add('hidden');
            document.getElementById('falling-logos').classList.remove('hidden');
            document.getElementById('floating-emojis').classList.remove('hidden');
            document.querySelector('.container').classList.remove('hidden');
            createFallingLogos();
            createFloatingEmojis();
            burstEmojis();
            playBirthdayMusic();
        }
    }, 1000);
}

function playBirthdayMusic() {
    const audio = document.getElementById('birthday-music');
    if (!audio) {
        console.log('Audio element not found');
        return;
    }
    
    console.log('Setting up audio for playback...');
    audio.volume = 1;
    
    // Function to unmute and play
    const unmuteAndPlay = () => {
        audio.muted = false;
        const playPromise = audio.play();
        
        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    console.log('✓ Music is now playing!');
                    // Remove the listener after first successful play
                    document.removeEventListener('click', unmuteAndPlay);
                    document.removeEventListener('touchstart', unmuteAndPlay);
                })
                .catch(error => {
                    console.log('Play error:', error.message);
                });
        }
    };
    
    // Listen for first user interaction
    document.addEventListener('click', unmuteAndPlay, { once: false });
    document.addEventListener('touchstart', unmuteAndPlay, { once: false });
    
    console.log('Audio ready. Click anywhere to start music if it hasn\'t started yet.');
}

window.addEventListener('load', () => {
    console.log('Page loaded');
    startCountdown();
});

window.addEventListener('resize', () => {
    // Adjust if needed
});