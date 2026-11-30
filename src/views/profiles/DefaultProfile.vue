<script setup lang="ts">
import type { User } from '../../data/user'
defineProps<{ user: User }>()
</script>

<template>
  <div class="default-profile">
    <h1>Страница в разработке</h1>
    <img :src="user.avatar" :alt="`Аватар ${user.fullName}`" class="avatar" />
    <p>Для пользователя <strong>{{ user.fullName }}</strong> еще не создан уникальный дизайн.</p>
    <p>GitHub: <a :href="user.githubUrl" target="_blank" rel="noopener noreferrer">{{ user.githubUrl.replace('https://', '') }}</a></p>
  </div>
</template>

<style scoped>
.default-profile { text-align: center; padding: 3rem; background: #fff; border-radius: 12px; border: 1px solid #e2e8f0; }
.avatar { width: 100px; height: 100px; border-radius: 50%; margin: 1rem 0; }
</style>
