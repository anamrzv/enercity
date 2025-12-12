<template>
  <section id="dashboard" class="mt-10">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="glass rounded-3xl p-5 sm:p-6 md:p-8">
        <div class="flex items-center justify-between">
          <h2 class="text-xl sm:text-2xl font-extrabold">Smart Meter HUD</h2>
          <span class="text-xs opacity-70">Live (mock)</span>
        </div>

        <!-- Night Owl Quest Card -->
        <div class="mt-6">
          <div 
            class="relative overflow-hidden rounded-2xl p-5 transition-all"
            :class="questActive && isNightWindow() ? 'bg-gradient-to-br from-electric-blue/20 to-electric-green/20 shadow-glow animate-pulse-glow' : 'bg-white/5'"
          >
            <div class="flex items-start justify-between">
              <div class="flex-1">
                <div class="flex items-center gap-2">
                  <span class="text-lg font-extrabold">🦉 Night Owl Quest</span>
                  <span 
                    class="text-xs px-2 py-1 rounded-lg font-semibold"
                    :class="questActive ? 'bg-electric-green text-black' : 'bg-white/10'"
                  >
                    {{ questActive ? 'ACTIVE' : 'INACTIVE' }}
                  </span>
                </div>
                <p class="mt-1 text-xs opacity-80">Use your devices between 2–5 AM for 2x XP multiplier!</p>
                <div class="mt-3 flex items-center gap-4 text-sm">
                  <div>
                    <span class="opacity-70">Time Window:</span>
                    <span class="ml-1 font-semibold text-electric-blue">2:00 AM – 5:00 AM</span>
                  </div>
                  <div>
                    <span class="opacity-70">Multiplier:</span>
                    <span class="ml-1 font-bold text-electric-green">x{{ questMultiplier }}</span>
                  </div>
                </div>
                <div class="mt-2 text-xs" :class="isNightWindow() ? 'text-electric-green font-semibold' : 'opacity-60'">
                  {{ isNightWindow() ? '✨ Night Window is LIVE! Equip devices now!' : '⏰ Quest available during 2–5 AM' }}
                </div>
              </div>
              <button 
                @click="toggleQuest" 
                class="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
                :class="questActive ? 'bg-red-500/80 hover:bg-red-500' : 'bg-electric-green/90 hover:bg-electric-green text-black'"
              >
                {{ questActive ? '❌ End Quest' : '▶️ Start Quest' }}
              </button>
            </div>
            <div v-if="questActive && isNightWindow()" class="absolute -top-2 -right-2 h-20 w-20 rounded-full bg-electric-green blur-3xl opacity-50 animate-pulse"></div>
          </div>
        </div>

        <!-- Current Load graph -->
        <div class="mt-6">
          <div class="flex items-center justify-between mb-2">
            <div class="text-sm opacity-80">Current Load (kW)</div>
            <div class="text-xs opacity-70">Now: {{ currentKw.toFixed(2) }} kW</div>
          </div>
          <div class="h-32 sm:h-40 w-full bg-white/5 rounded-2xl p-3">
            <svg :viewBox="`0 0 ${width} ${height}`" xmlns="http://www.w3.org/2000/svg" class="w-full h-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="loadGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#27EF9F" stop-opacity="0.8"/>
                  <stop offset="100%" stop-color="#00C2FF" stop-opacity="0.5"/>
                </linearGradient>
              </defs>
              <polyline :points="points" fill="none" stroke="url(#loadGradient)" stroke-width="2" />
            </svg>
          </div>
        </div>

        <!-- Level progress -->
        <div class="mt-6">
          <div class="flex items-center justify-between mb-2">
            <span class="text-sm opacity-80">{{ user.levelTitle }}</span>
            <span class="text-xs opacity-70">{{ user.levelProgressPct }}%</span>
          </div>
          <div class="h-3 w-full rounded-full bg-white/10 overflow-hidden">
            <div class="h-3 rounded-full bg-electric-green transition-all" :style="{ width: levelPct + '%' }"></div>
          </div>
          <div class="mt-2 text-xs opacity-70">XP: {{ xp }} • Loot Credits: {{ lootCredits }}</div>
        </div>

        <!-- Devices & hover bonus -->
        <div class="mt-8">
          <div class="flex items-center justify-between mb-3">
            <div class="text-sm opacity-80">Off-peak Bonuses & Loadouts</div>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div
              v-for="d in devices"
              :key="d.id"
              class="group relative px-4 py-5 rounded-2xl bg-white/5 hover:bg-white/10 cursor-pointer"
              @mouseenter="hoverDevice(d)"
              @mouseleave="hoverDevice(null)"
              @click="toggleDevice(d)"
            >
              <component :is="icons[d.icon]" class="h-7 w-7" :class="selectedIds.has(d.id) ? 'text-electric-green' : 'text-white/60'" />
              <div class="mt-2 text-sm font-semibold flex items-center gap-2">
                {{ d.name }}
                <span v-if="selectedIds.has(d.id)" class="text-[10px] px-2 py-0.5 rounded-lg bg-electric-green text-black">equipped</span>
              </div>
              <div class="absolute left-1/2 -translate-x-1/2 -top-3 opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1 rounded-xl bg-enercity-glass text-xs">
                Bonus: {{ d.bonus }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { mockUser as user, smartMeter } from '../mockData'
import { ComputerDesktopIcon, CpuChipIcon, SparklesIcon, FireIcon } from '@heroicons/vue/24/outline'

const icons = { ComputerDesktopIcon, CpuChipIcon, SparklesIcon, FireIcon }

const width = 400
const height = 100
const buffer = ref<number[]>([...smartMeter.currentLoadKw])
const currentKw = ref(buffer.value[buffer.value.length - 1])
const tickMs = 1200

// Device loadouts affect synthetic real-time load
const devices = smartMeter.devices
const selectedIds = ref<Set<string>>(new Set())
const hovered = ref<typeof devices[number] | null>(null)

function deviceLoadBonus(id: string) {
  // base additional kW impact per device when equipped
  const base: Record<string, number> = {
    laptop: 0.08,
    'gaming-pc': 0.25,
    washing: 0.4,
    heater: 0.6,
  }
  return base[id] ?? 0.1
}

// Night Owl quest: 2–5 AM multiplier for XP rewards
const questActive = ref(false)
const questMultiplier = computed(() => (isNightWindow() && questActive.value ? 2 : 1))

function isNightWindow(date = new Date()) {
  const h = date.getHours()
  return h >= 2 && h < 5
}

function toggleQuest() {
  questActive.value = !questActive.value
}

// XP & Loot economy
const xp = ref(user.xp)
const lootCredits = ref(Number(localStorage.getItem('lootCredits') || 0))
const levelPct = ref<number>(user.levelProgressPct)

function awardForEfficiency(deltaKw: number) {
  // Negative delta implies savings; award XP accordingly
  const baseXp = Math.max(0, -deltaKw) * 100
  const awarded = Math.round(baseXp) * questMultiplier.value
  xp.value += awarded
  lootCredits.value += Math.round(awarded / 5)
  localStorage.setItem('lootCredits', String(lootCredits.value))
  // level progression: each 150 XP ~ 1%
  levelPct.value = Math.min(100, Math.round((xp.value / 150)))
}

function toggleDevice(d: typeof devices[number]) {
  const set = new Set(selectedIds.value)
  if (set.has(d.id)) set.delete(d.id)
  else set.add(d.id)
  selectedIds.value = set
}

function hoverDevice(d: typeof devices[number] | null) {
  hovered.value = d
}

// Real-time tick: generate next reading influenced by selected devices and random noise
let timer: number | undefined
onMounted(() => {
  timer = window.setInterval(() => {
    const base = 0.9 + Math.sin(Date.now() / 30000) * 0.3 // diurnal-like smooth variation
    const deviceImpact = Array.from(selectedIds.value).reduce((sum, id) => sum + deviceLoadBonus(id), 0)
    const noise = (Math.random() - 0.5) * 0.1
    const next = Math.max(0.4, base + deviceImpact + noise)

    const prev = buffer.value[buffer.value.length - 1]
    const delta = next - prev
    // If within Night Owl window and deviceImpact > 0, small efficiency prompts: reduce by 5% to simulate smart scheduling
    const adjusted = isNightWindow() && deviceImpact > 0 ? next * 0.95 : next

    buffer.value = [...buffer.value.slice(1), adjusted]
    currentKw.value = adjusted

    // Award XP when load decreases (efficiency)
    awardForEfficiency(adjusted - prev)
  }, tickMs)
})

onUnmounted(() => {
  if (timer) window.clearInterval(timer)
})

const points = computed(() => {
  const series = buffer.value
  const maxVal = Math.max(...series)
  const minVal = Math.min(...series)
  const range = maxVal - minVal || 1 // avoid division by zero
  const verticalPadding = height * 0.15 // 15% padding top and bottom
  const usableHeight = height - 2 * verticalPadding
  const stepX = width / (series.length - 1)
  return series
    .map((v, i) => {
      const x = i * stepX
      const normalized = (v - minVal) / range
      const y = height - verticalPadding - (normalized * usableHeight)
      return `${x},${y}`
    })
    .join(' ')
})
</script>

<style scoped>
/* HUD vibes */
</style>
