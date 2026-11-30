<script setup lang="ts">
defineProps<{
  fullName: string
  phone: string
}>()


const emit = defineEmits<{ (e: 'select'): void }>()
</script>

<template>
  <div class="user-card" @click="emit('select')">
    <div class="avatar">
      {{ fullName.charAt(0) }}
    </div>
    <div class="info">
      <h3 class="name">{{ fullName }}</h3>
      <p class="phone">{{ phone }}</p>
    </div>
  </div>
</template>

<style scoped>
.user-card {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding: 1.25rem;
  background-color: #ffffff;
  border: 1px solid #e2e8f0; 
  border-radius: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02), 0 1px 2px rgba(0, 0, 0, 0.04);
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.user-card:hover {
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.025);
  border-color: #cbd5e1;
  transform: translateY(-3px);
}

.user-card:active {
  transform: translateY(0) scale(0.98);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.avatar {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background-color: #4f46e5; 
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  font-weight: 500;
  flex-shrink: 0;
}

.info {
  overflow: hidden; 
}

.name {
  margin: 0 0 0.3rem 0;
  font-size: 1.05rem;
  font-weight: 600;
  color: #1e293b;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}

.phone {
  margin: 0;
  font-size: 0.9rem;
  color: #64748b;
}
</style>