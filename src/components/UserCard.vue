<script setup lang="ts">
defineProps<{
  fullName: string
  githubUrl: string
  to: string
}>()
</script>

<template>
  <article class="user-card">
    <RouterLink class="profile-link" :to="to" :aria-label="`Подробнее о ${fullName}`" />
    <div class="avatar" aria-hidden="true">{{ fullName.charAt(0) }}</div>
    <div class="info">
      <h2 class="name">{{ fullName }}</h2>
      <a class="github-link" :href="githubUrl" target="_blank" rel="noopener noreferrer">
        {{ githubUrl.replace('https://', '') }} ↗
      </a>
      <span class="more">Подробнее →</span>
    </div>
  </article>
</template>

<style scoped>
.user-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding: 1.25rem;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02), 0 1px 2px rgba(0, 0, 0, 0.04);
  transition: box-shadow 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.user-card:hover,
.user-card:focus-within {
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);
  border-color: #cbd5e1;
  transform: translateY(-3px);
}

.profile-link {
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: inherit;
  cursor: pointer;
}

.profile-link:focus-visible {
  outline: 3px solid #4f46e5;
  outline-offset: 3px;
}

.avatar {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background-color: #4f46e5;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  font-weight: 500;
  flex-shrink: 0;
}

.info {
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.3rem;
}

.name {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 600;
  color: #1e293b;
  overflow-wrap: anywhere;
}

.github-link {
  position: relative;
  z-index: 2;
  color: #4338ca;
  font-size: 0.9rem;
  overflow-wrap: anywhere;
}

.github-link:hover { color: #312e81; }
.github-link:focus-visible { outline: 2px solid #4f46e5; outline-offset: 3px; }

.more { color: #64748b; font-size: 0.85rem; }

@media (prefers-reduced-motion: reduce) {
  .user-card { transition: none; }
  .user-card:hover,
  .user-card:focus-within { transform: none; }
}
</style>
