<template>
  <div>
    <Navbar />
    <Hero />
    <SmartMeterDashboard />
    
    <!-- Leaderboard & Daily Loot Section -->
    <section class="mt-10">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-2 gap-6">
          <LeaderboardWidget />
          <DailyLootBox />
        </div>
      </div>
    </section>
    
    <div id="shop">
      <LootShop />
    </div>
  </div>
</template>

<script setup lang="ts">
import Navbar from '../components/Navbar.vue'
import Hero from '../components/Hero.vue'
import SmartMeterDashboard from '../components/SmartMeterDashboard.vue'
import LeaderboardWidget from '../components/LeaderboardWidget.vue'
import DailyLootBox from '../components/DailyLootBox.vue'
import LootShop from './LootShop.vue'
</script>
