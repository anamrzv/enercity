<template>
  <div class="min-h-screen pt-28 sm:pt-32">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-gradient">Loot Shop</h1>
          <p class="mt-2 text-sm opacity-80">Exchange your Loot Credits for real rewards</p>
        </div>
        <div class="glass px-4 py-3 rounded-2xl">
          <div class="text-xs opacity-70">Your Credits</div>
          <div class="text-2xl font-bold text-electric-green">{{ lootCredits }}</div>
        </div>
      </div>

      <!-- Filter tabs -->
      <div class="flex gap-2 mb-6 overflow-x-auto">
        <button
          v-for="cat in categories"
          :key="cat"
          @click="filterCategory = cat"
          class="px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap"
          :class="filterCategory === cat ? 'bg-electric-green text-black' : 'bg-white/10 hover:bg-white/15'"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Rewards grid (bento style) -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="reward in filteredRewards"
          :key="reward.id"
          class="glass rounded-2xl p-5 flex flex-col"
        >
          <div class="flex items-start justify-between">
            <component :is="icons[reward.icon]" class="h-8 w-8 text-electric-blue" />
            <span class="text-xs px-2 py-1 rounded-lg bg-white/10">{{ reward.category }}</span>
          </div>
          <div class="mt-3 flex-1">
            <h3 class="text-lg font-bold">{{ reward.name }}</h3>
            <p class="mt-1 text-xs opacity-70">{{ reward.desc }}</p>
          </div>
          <div class="mt-4 flex items-center justify-between">
            <div class="text-sm font-semibold text-electric-green">{{ reward.price }} Credits</div>
            <button
              @click="exchange(reward)"
              :disabled="lootCredits < reward.price"
              class="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
              :class="lootCredits >= reward.price ? 'bg-electric-green text-black hover:shadow-glow' : 'bg-white/10 text-white/40 cursor-not-allowed'"
            >
              Redeem
            </button>
          </div>
        </div>
      </div>

      <!-- Success modal -->
      <div
        v-if="showSuccess"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
        @click="showSuccess = false"
      >
        <div class="glass rounded-3xl p-6 max-w-sm mx-4 text-center" @click.stop>
          <div class="h-16 w-16 mx-auto rounded-full bg-electric-green/20 flex items-center justify-center">
            <component :is="icons.CheckCircleIcon" class="h-10 w-10 text-electric-green" />
          </div>
          <h3 class="mt-4 text-xl font-extrabold">Reward Claimed!</h3>
          <p class="mt-2 text-sm opacity-80">{{ successMessage }}</p>
          <button
            @click="showSuccess = false"
            class="mt-5 px-5 py-2 rounded-xl bg-electric-green text-black font-semibold"
          >
            Nice!
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { lootRewards } from '../mockData'
import { SignalIcon, ShoppingBagIcon, TrophyIcon, CheckCircleIcon } from '@heroicons/vue/24/outline'

const icons = { SignalIcon, ShoppingBagIcon, TrophyIcon, CheckCircleIcon }

// Sync with SmartMeterDashboard via localStorage for demo
const lootCredits = ref(Number(localStorage.getItem('lootCredits') || 0))

const categories = ['All', 'Mobile', 'Food', 'Gaming']
const filterCategory = ref('All')

const filteredRewards = computed(() => {
  if (filterCategory.value === 'All') return lootRewards
  return lootRewards.filter((r) => r.category === filterCategory.value)
})

const showSuccess = ref(false)
const successMessage = ref('')

function exchange(reward: typeof lootRewards[number]) {
  if (lootCredits.value < reward.price) return
  lootCredits.value -= reward.price
  localStorage.setItem('lootCredits', String(lootCredits.value))
  successMessage.value = `You've redeemed ${reward.name}! Check your email for details.`
  showSuccess.value = true
}
</script>
