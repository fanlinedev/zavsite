<script setup lang="ts">
import { computed, defineAsyncComponent } from 'vue'
import { users } from '../data/user'

const props = defineProps<{ id: string }>()

const user = computed(() => {
  return users.find(u => u.id === Number(props.id))
})


const modules = import.meta.glob('./profiles/*.vue')

function getProfileComponent(componentName: string) {
  const path = `./profiles/${componentName}.vue`
  const fallbackPath = './profiles/DefaultProfile.vue'
  

  const loader = modules[path] || modules[fallbackPath]
  
  return defineAsyncComponent(loader as any)
}
</script>

<template>
  <main class="page-container">
    <RouterLink to="/" class="back-btn">← Вернуться к списку</RouterLink>
    
    <div v-if="user">
      <component 
        :is="getProfileComponent(user.componentName)" 
        :user="user" 
      />
    </div>
    
    <div v-else>
      <h2>Пользователь не найден</h2>
    </div>
  </main>
</template>

<style scoped>
.page-container { padding: 2rem; max-width: 1000px; margin: 0 auto; font-family: system-ui, sans-serif; }
.back-btn { display: inline-block; margin-bottom: 1.5rem; color: #64748b; text-decoration: none; font-weight: 500; }
.back-btn:hover { color: #4f46e5; }
</style>