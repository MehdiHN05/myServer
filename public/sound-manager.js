// Advanced Sound Manager with Web Audio API
class SoundManager {
    constructor() {
        this.audioContext = null;
        this.settings = {
            enableEffects: true,
            enableMusic: true,
            masterVolume: 0.7,
            effectsVolume: 0.7,
            musicVolume: 0.3
        };
        this.oscillators = [];
        this.loadSettings();
        this.initAudioContext();
        this.setupAudioResumeListener();
    }

    initAudioContext() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            console.log('✅ Web Audio API initialized');
        } catch (e) {
            console.warn('⚠️ Web Audio API not supported:', e);
        }
    }

    setupAudioResumeListener() {
        document.addEventListener('click', () => {
            if (this.audioContext && this.audioContext.state === 'suspended') {
                this.audioContext.resume().then(() => {
                    console.log('✅ Audio context resumed');
                });
            }
        }, { once: true });
    }

    async loadSettings() {
        const saved = localStorage.getItem('soundSettings');
        if (saved) {
            this.settings = JSON.parse(saved);
        }
    }

    playEffect(effectName) {
        if (!this.settings.enableEffects || !this.audioContext) return;
        
        const ctx = this.audioContext;
        const now = ctx.currentTime;
        const volume = this.settings.effectsVolume * this.settings.masterVolume;

        try {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            const filter = ctx.createBiquadFilter();
            
            osc.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);

            switch(effectName) {
                case 'click':
                    osc.frequency.value = 800;
                    osc.type = 'sine';
                    gain.gain.setValueAtTime(volume * 0.3, now);
                    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
                    osc.start(now);
                    osc.stop(now + 0.1);
                    break;

                case 'move':
                    osc.frequency.value = 600;
                    osc.type = 'triangle';
                    gain.gain.setValueAtTime(volume * 0.2, now);
                    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
                    osc.start(now);
                    osc.stop(now + 0.15);
                    break;

                case 'win':
                    this.playWinSequence(volume);
                    return;

                case 'lose':
                    osc.frequency.value = 400;
                    osc.type = 'sine';
                    gain.gain.setValueAtTime(volume * 0.2, now);
                    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
                    osc.start(now);
                    osc.stop(now + 0.5);
                    break;

                case 'draw':
                    this.playDrawSequence(volume);
                    return;

                case 'notification':
                    osc.frequency.value = 1000;
                    osc.type = 'sine';
                    gain.gain.setValueAtTime(volume * 0.25, now);
                    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
                    osc.start(now);
                    osc.stop(now + 0.2);
                    break;

                case 'timer':
                    osc.frequency.value = 1200;
                    osc.type = 'square';
                    gain.gain.setValueAtTime(volume * 0.1, now);
                    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
                    osc.start(now);
                    osc.stop(now + 0.05);
                    break;

                case 'hover':
                    osc.frequency.value = 900;
                    osc.type = 'sine';
                    gain.gain.setValueAtTime(volume * 0.15, now);
                    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
                    osc.start(now);
                    osc.stop(now + 0.08);
                    break;
            }
        } catch (err) {
            console.log('🔊 Sound effect error:', err);
        }
    }

    playWinSequence(volume) {
        if (!this.audioContext) return;
        const ctx = this.audioContext;
        const now = ctx.currentTime;

        const frequencies = [523, 659, 784, 1047]; // C5, E5, G5, C6
        frequencies.forEach((freq, index) => {
            const delay = index * 150 / 1000;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.frequency.value = freq;
            osc.type = 'sine';
            
            gain.gain.setValueAtTime(volume * 0.3, now + delay);
            gain.gain.exponentialRampToValueAtTime(0.01, now + delay + 0.2);
            
            osc.start(now + delay);
            osc.stop(now + delay + 0.2);
        });
    }

    playDrawSequence(volume) {
        if (!this.audioContext) return;
        const ctx = this.audioContext;
        const now = ctx.currentTime;

        for (let i = 0; i < 3; i++) {
            const delay = i * 100 / 1000;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.frequency.value = 700;
            osc.type = 'sine';
            
            gain.gain.setValueAtTime(volume * 0.2, now + delay);
            gain.gain.exponentialRampToValueAtTime(0.01, now + delay + 0.1);
            
            osc.start(now + delay);
            osc.stop(now + delay + 0.1);
        }
    }

    playTone(frequency, duration, volume) {
        if (!this.audioContext) return;
        const ctx = this.audioContext;
        const now = ctx.currentTime;
        
        try {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.frequency.value = frequency;
            osc.type = 'sine';
            gain.gain.setValueAtTime(volume, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + duration);
            osc.start(now);
            osc.stop(now + duration);
        } catch (err) {
            console.log('🔊 Tone error:', err);
        }
    }

    playMusic() {
        if (!this.settings.enableMusic) return;
        console.log('🎵 Background music feature ready');
    }

    stopMusic() {
        console.log('⏹️ Background music stopped');
    }

    setMasterVolume(volume) {
        this.settings.masterVolume = Math.min(1, Math.max(0, volume / 100));
        this.saveSoundSettings();
    }

    setEffectsVolume(volume) {
        this.settings.effectsVolume = Math.min(1, Math.max(0, volume / 100));
        this.saveSoundSettings();
    }

    setMusicVolume(volume) {
        this.settings.musicVolume = Math.min(1, Math.max(0, volume / 100));
        this.saveSoundSettings();
    }

    toggleEffects() {
        this.settings.enableEffects = !this.settings.enableEffects;
        this.saveSoundSettings();
        soundManager.playEffect(this.settings.enableEffects ? 'notification' : 'click');
    }

    toggleMusic() {
        this.settings.enableMusic = !this.settings.enableMusic;
        this.saveSoundSettings();
        if (this.settings.enableMusic) this.playMusic();
    }

    saveSoundSettings() {
        localStorage.setItem('soundSettings', JSON.stringify(this.settings));
    }
}

// Initialize Sound Manager
const soundManager = new SoundManager();
