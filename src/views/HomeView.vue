<script setup lang="ts">
import { useRouter } from 'vue-router'
import { users } from '../data/user'
import UserCard from '../components/UserCard.vue'

const router = useRouter()

function goToUser(id: number) {
  router.push(`/user/${id}`)
}
</script>

<template>
  <main class="home-page">
    <header class="page-header">
      <h1>Команда разработчиков</h1>
      <p class="subtitle">Наши учатсники</p>
    </header>
    
    
    <div class="cards-grid">
      <UserCard 
        v-for="person in users" 
        :key="person.id"
        :fullName="person.fullName"
        :phone="person.phone"
        @select="goToUser(person.id)" 
      />
    </div>
  </main>
</template>

<style scoped>
.home-page {
  padding: 3rem 2rem;
  max-width: 1100px;
  margin: 0 auto;
  font-family: system-ui, -apple-system, sans-serif;
}


.page-header {
  margin-bottom: 2.5rem;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 1rem;
}

h1 {
  margin: 0 0 0.5rem 0;
  font-size: 1.8rem;
  font-weight: 600;
  color: #1e293b; 
  letter-spacing: -0.5px;
}

.subtitle {
  margin: 0;
  color: #64748b; 
  font-size: 1rem;
}


.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem; 
}
</style>