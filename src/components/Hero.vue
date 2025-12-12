<template>
  <section class="pt-28 sm:pt-32">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid md:grid-cols-2 gap-6 md:gap-10 items-center">
        <div>
          <h1 class="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
            Level up your
            <span class="text-gradient">energy</span>
          </h1>
          <p class="mt-4 text-lg opacity-80 max-w-xl">
            Earn XP by saving energy. Unlock badges. Get perks.
            Enercity makes green living feel like a game — and you win.
          </p>
          <div class="mt-6 flex flex-wrap gap-3">
            <button class="px-5 py-3 rounded-2xl bg-electric-green text-black font-bold shadow-glow">
              Join the Eco Squad
            </button>
            <button class="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/15">
              See Smart Meter Bonuses
            </button>
            <a href="#shop" class="px-5 py-3 rounded-2xl bg-electric-blue/20 hover:bg-electric-blue/30 border border-electric-blue font-semibold">
              🎁 Loot Shop
            </a>
          </div>
          <div class="mt-8 flex items-center gap-3">
            <div class="px-3 py-2 rounded-xl bg-white/10">
              <span class="text-sm opacity-90">100% Green Energy</span>
            </div>
            <div class="px-3 py-2 rounded-xl bg-white/10">
              <span class="text-sm opacity-90">Cancel Monthly</span>
            </div>
            <div class="px-3 py-2 rounded-xl bg-white/10">
              <span class="text-sm opacity-90">Student Discounts</span>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="glass rounded-3xl p-6 md:p-8">
            <div class="grid grid-cols-2 gap-4">
              <div class="rounded-2xl bg-gradient-to-br from-electric-green/20 to-electric-blue/20 p-4">
                <div class="text-sm opacity-80">XP</div>
                <div class="text-3xl font-extrabold">2450</div>
                <div class="mt-2 h-2 w-full rounded-full bg-white/10">
                  <div class="h-2 rounded-full bg-electric-green" style="width: 70%"></div>
                </div>
                <div class="mt-1 text-xs opacity-70">Next: 3000</div>
              </div>
              <div class="rounded-2xl bg-gradient-to-br from-electric-blue/20 to-electric-green/20 p-4">
                <div class="text-sm opacity-80">Badges</div>
                <div class="mt-1 flex flex-wrap gap-2">
                  <span class="px-3 py-1 rounded-xl bg-white/10 text-xs">7-Day Saver</span>
                  <span class="px-3 py-1 rounded-xl bg-white/10 text-xs">100% Green</span>
                </div>
              </div>
              <div class="col-span-2 rounded-2xl bg-white/5 p-4">
                <div class="flex items-center justify-between">
                  <span class="text-sm opacity-80">Smart Meter Bonuses</span>
                  <span class="text-xs opacity-60">Weekly</span>
                </div>
                <div class="mt-3 grid grid-cols-3 gap-3 text-sm">
                  <div class="px-3 py-2 rounded-xl bg-white/5 flex items-center justify-between">
                    <span>Off-Peak Ninja</span><span class="text-electric-green">+120 XP</span>
                  </div>
                  <div class="px-3 py-2 rounded-xl bg-white/5 flex items-center justify-between">
                    <span>Standby Slayer</span><span class="text-electric-green">+80 XP</span>
                  </div>
                  <div class="px-3 py-2 rounded-xl bg-white/5 flex items-center justify-between">
                    <span>Room Temp Master</span><span class="text-electric-green">+60 XP</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-electric-green blur-2xl opacity-40"></div>
          <div class="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-electric-blue blur-2xl opacity-40"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>
