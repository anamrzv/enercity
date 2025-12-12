<template>
  <div class="glass rounded-3xl p-8 text-center">
    <h3 class="text-2xl font-extrabold mb-6">🎁 Daily Loot Box</h3>
    
    <!-- Loot Box Container -->
    <div class="relative flex items-center justify-center min-h-[280px]">
      <!-- Closed Chest -->
      <div
        v-if="!isOpened"
        @click="openChest"
        class="relative cursor-pointer transition-transform hover:scale-105"
        :class="{ 'animate-shake': isShaking }"
      >
        <div class="relative">
          <!-- Glow effect -->
          <div class="absolute inset-0 rounded-3xl bg-electric-green blur-2xl opacity-40 animate-pulse"></div>
          
          <!-- Chest body -->
          <div class="relative bg-gradient-to-br from-electric-blue/30 to-electric-green/30 rounded-3xl p-8 border-4 border-electric-green/50 shadow-glow">
            <div class="text-7xl">📦</div>
            <div class="mt-4 text-sm font-semibold opacity-90">Click to Open!</div>
          </div>
        </div>
      </div>
      
      <!-- Opened Chest with Reward -->
      <div v-else class="animate-zoom-in">
        <div class="text-8xl mb-4">🎉</div>
        <div class="glass rounded-2xl p-6 border-2 border-electric-green">
          <div class="text-sm opacity-80 mb-2">You received:</div>
          <div class="text-3xl font-extrabold text-gradient">{{ reward }}</div>
          <div class="mt-4 text-xs opacity-70">Added to your account!</div>
        </div>
      </div>
      
      <!-- Confetti particles -->
      <canvas ref="confettiCanvas" class="absolute inset-0 pointer-events-none"></canvas>
    </div>
    
    <!-- Countdown Timer -->
    <div class="mt-6 pt-6 border-t border-white/10">
      <div class="text-xs opacity-70 mb-1">Next crate available in:</div>
      <div class="text-2xl font-bold text-electric-blue">{{ countdownText }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import confetti from 'canvas-confetti'

const isOpened = ref(false)
const isShaking = ref(false)
const reward = ref('+500 Watts')
const confettiCanvas = ref<HTMLCanvasElement | null>(null)

// Countdown (24h - time since last opened)
const lastOpenedTime = ref(Date.now())
const currentTime = ref(Date.now())

const countdownText = computed(() => {
  if (isOpened.value) {
    const elapsed = currentTime.value - lastOpenedTime.value
    const remaining = Math.max(0, 24 * 60 * 60 * 1000 - elapsed)
    const hours = Math.floor(remaining / (60 * 60 * 1000))
    const minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000))
    const seconds = Math.floor((remaining % (60 * 1000)) / 1000)
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  }
  return '00:00:00'
})

let countdownInterval: number | undefined

function openChest() {
  if (isOpened.value) return
  
  // Shake animation
  isShaking.value = true
  
  setTimeout(() => {
    isShaking.value = false
    isOpened.value = true
    lastOpenedTime.value = Date.now()
    triggerConfetti()
  }, 600)
}

function triggerConfetti() {
  if (!confettiCanvas.value) return
  
  const myConfetti = confetti.create(confettiCanvas.value, {
    resize: true,
    useWorker: true,
  })
  
  // Burst from center
  myConfetti({
    particleCount: 150,
    spread: 70,
    origin: { x: 0.5, y: 0.5 },
    colors: ['#27EF9F', '#00C2FF', '#FFD700', '#FF69B4'],
  })
  
  // Additional bursts
  setTimeout(() => {
    myConfetti({
      particleCount: 80,
      angle: 60,
      spread: 55,
      origin: { x: 0.3, y: 0.6 },
      colors: ['#27EF9F', '#00C2FF'],
    })
  }, 200)
  
  setTimeout(() => {
    myConfetti({
      particleCount: 80,
      angle: 120,
      spread: 55,
      origin: { x: 0.7, y: 0.6 },
      colors: ['#27EF9F', '#00C2FF'],
    })
  }, 400)
}

onMounted(() => {
  countdownInterval = window.setInterval(() => {
    currentTime.value = Date.now()
  }, 1000)
})

onUnmounted(() => {
  if (countdownInterval) window.clearInterval(countdownInterval)
})
</script>

<style scoped>
@keyframes shake {
  0%, 100% { transform: translateX(0) rotate(0deg); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-10px) rotate(-5deg); }
  20%, 40%, 60%, 80% { transform: translateX(10px) rotate(5deg); }
}

@keyframes zoom-in {
  0% { transform: scale(0.5); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}

.animate-shake {
  animation: shake 0.6s ease-in-out;
}

.animate-zoom-in {
  animation: zoom-in 0.5s ease-out;
}
</style>
