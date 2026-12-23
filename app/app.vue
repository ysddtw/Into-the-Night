<script setup lang="ts">
import platforms from './platforms.json'

const config = useRuntimeConfig()
const images = config.app.baseURL.replace(/\/?$/, '/') + 'img/'
</script>

<template>
  <div class="page">
    <div class="atmosphere" aria-hidden="true" :style="{ backgroundImage: 'url(' + images + 'cover.jpg)' }"></div>
    <main class="release">
      <div class="visual">
        <div class="record">
          <div class="sleeve">
            <img :src="images + 'cover.jpg'" width="720" height="720" fetchpriority="high" alt="《冬夜》封面，老屋窗前的線描人物仰望星光">
            <span class="starlight" aria-hidden="true"></span>
          </div>
          <h1><img :src="images + 'title.png'" width="372" height="640" alt="冬夜 Into the Night"></h1>
        </div>
        <p class="caption">應聲倒地單曲〈冬夜〉串流收聽</p>
      </div>
      <nav class="listen" aria-label="選擇音樂平台">
        <a v-for="(platform, index) in platforms" :key="platform.name"
          :href="platform.href" :class="{ primary: index < 5 }" target="_blank" rel="noopener noreferrer"
          :aria-label="'在 ' + platform.name + (platform.icon === 'iTunes' ? ' 下載' : ' 收聽') + '冬夜（另開分頁）'">
          <span class="mark" :class="{ tidal: platform.icon === 'TIDAL', amazon: platform.icon === 'Amazon Music' }">
            <img :src="images + 'resized_' + platform.icon + '.png'" alt="" width="32" height="32">
          </span>
          <span>{{ platform.name }}</span>
          <svg class="arrow" viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path v-if="platform.icon === 'iTunes'" d="M10 2v11m-4-4 4 4 4-4M3 16v2h14v-2"/>
            <path v-else d="M4 16 16 4M5 4h11v11"/>
          </svg>
        </a>
      </nav>
    </main>
    <footer aria-hidden="true"><img :src="images + 'star.svg'" alt="" width="24" height="24"></footer>
  </div>
</template>
