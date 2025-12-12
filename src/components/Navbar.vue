<template>
  <nav class="fixed top-0 left-0 right-0 z-50">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
      <div class="glass rounded-xl2 px-4 py-3 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="h-9 w-9 rounded-2xl bg-gradient-to-br from-electric-green to-electric-blue shadow-glow"></div>
          <span class="text-xl font-bold tracking-tight">Enercity</span>
        </div>
        <div class="hidden md:flex items-center gap-6">
          <a href="#why" class="text-sm opacity-80 hover:opacity-100">Why Enercity</a>
          <a href="#dashboard" class="text-sm opacity-80 hover:opacity-100">Dashboard</a>
          <a href="#shop" class="text-sm opacity-80 hover:opacity-100">Loot Shop</a>
          <button class="px-4 py-2 rounded-xl bg-electric-green/90 hover:bg-electric-green text-black font-semibold">Get Started</button>
        </div>
        <button class="md:hidden px-3 py-2 rounded-xl bg-white/10">Menu</button>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
</script>
