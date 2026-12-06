<script setup lang="ts">
import type { User } from '../../data/user'
defineProps<{ user: User }>()
</script>

<template>
    <div class="default-profile">
        <h1>Привет, я Артем!</h1>
        <img :src="user.avatar" :alt="user.fullName" class="avatar" />
        <p>Это моя личная страница. Тут скоро будет крутой дизайн.</p>
    </div>
</template>

<style scoped>
.default-profile {
    text-align: center;
    padding: 3rem;
    background: #fff;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
}

.avatar {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    margin: 1rem 0;
}
</style>