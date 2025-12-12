<template>
  <div class="glass rounded-2xl p-5">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-extrabold">🏆 Squad Leaderboard</h3>
      <span class="text-xs opacity-70">Weekly</span>
    </div>
    
    <div class="space-y-3">
      <div
        v-for="(squad, index) in squads"
        :key="squad.id"
        class="relative flex items-center justify-between px-4 py-3 rounded-xl transition-all"
        :class="squad.isUser ? 'bg-electric-green/10 border-2 border-electric-green shadow-glow' : 'bg-white/5 hover:bg-white/8'"
      >
        <!-- Rank & Trophy -->
        <div class="flex items-center gap-3 flex-1">
          <div class="flex items-center justify-center w-8 h-8 rounded-lg font-bold text-sm" :class="getRankStyle(index)">
            <span v-if="index < 3">{{ getTrophy(index) }}</span>
            <span v-else>{{ index + 1 }}</span>
          </div>
          
          <!-- Squad Name -->
          <div class="flex-1">
            <div class="font-semibold text-sm flex items-center gap-2">
              {{ squad.name }}
              <span v-if="squad.isUser" class="text-[10px] px-2 py-0.5 rounded-lg bg-electric-green text-black">YOU</span>
            </div>
            <div class="text-xs opacity-60 mt-0.5">{{ squad.score.toLocaleString() }} XP</div>
          </div>
          
          <!-- Trend Arrow -->
          <div class="flex items-center gap-1">
            <component
              :is="squad.trend === 'up' ? ChevronUpIcon : ChevronDownIcon"
              class="h-5 w-5"
              :class="squad.trend === 'up' ? 'text-electric-green' : 'text-red-400'"
            />
          </div>
        </div>
      </div>
    </div>
    
    <div class="mt-4 text-center text-xs opacity-60">
      Compete with other squads to earn bonus rewards!
    </div>
  </div>
</template>

<script setup lang="ts">
import { leaderboardSquads as squads } from '../mockData'
import { ChevronUpIcon, ChevronDownIcon } from '@heroicons/vue/24/solid'

function getTrophy(index: number): string {
  const trophies = ['🥇', '🥈', '🥉']
  return trophies[index] || ''
}

function getRankStyle(index: number): string {
  if (index === 0) return 'bg-yellow-500/20 text-yellow-400'
  if (index === 1) return 'bg-gray-400/20 text-gray-300'
  if (index === 2) return 'bg-orange-500/20 text-orange-400'
  return 'bg-white/10 text-white/60'
}
</script>
