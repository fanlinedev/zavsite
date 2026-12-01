<script setup lang="ts">
import type { User } from '../../data/user'
import myPhoto from '../../assets/lerapic.jpg' 

defineProps<{ user: User }>()
</script>

<template>
  <div class="valeria-profile">
    <div class="profile-card">
      <div class="lace-border"></div>

      <div class="header-section">
        <div class="avatar-container">
          <img :src="myPhoto" :alt="`Аватар ${user.fullName}`" class="avatar" />
        </div>
        <div class="title-section">
          <h1 class="name">Привет, меня зовут Лера</h1>
          <p class="subtitle">- студентка УдГУ</p>
        </div>
      </div>

      <div class="content-grid">
        <div class="info-block note-style">
          <h2>Обо мне</h2>
          <p>
            Учусь в ИСиП и очень люблю рисовать.
          </p>
        </div>

        <div class="info-block plaid-style">
          <h2>Мои стеки</h2>
          <div class="tech-tags">
            <span class="tag">вы думали я умненький</span>
            <span class="tag">а я тупенький</span>
            <span class="tag">*фотка эпично выглядывающего кота*</span>
          </div>
        </div>

        <div class="info-block contact-style">
          <h2>Мой гит</h2>
          <a :href="user.githubUrl" target="_blank" rel="noopener noreferrer" class="github-link">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            github.com/schuylrs88
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.valeria-profile {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 2rem;
  background-color: #fce7ef;
  background-image: radial-gradient(#d495a7 1.5px, transparent 1.5px);
  background-size: 20px 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  overflow: hidden;
  box-sizing: border-box;
}

.profile-card {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 800px;
  background-color: #fffbf8;
  border: 3px solid #5c3a41;
  border-radius: 4px;
  padding: 3rem;
  box-shadow: 8px 8px 0px rgba(92, 58, 65, 0.15);
  color: #4a2c33;
}

.header-section {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 2px dashed #d495a7;
}

.avatar-container {
  position: relative;
  flex-shrink: 0;
  padding: 6px;
  background: #fffbf8;
  border: 2px solid #5c3a41;
  border-radius: 2px;
  box-shadow: 4px 4px 0px #d495a7;
  display: inline-flex;
}

.avatar {
  max-width: 260px;
  width: 100%;
  height: auto;
  display: block;
  object-fit: contain;
  background: #fdf2f5;
}

.name {
  margin: 0 0 0.5rem;
  font-size: 2.5rem;
  font-weight: 800;
  color: #5c3a41;
  font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif;
}

.subtitle {
  margin: 0;
  color: #8b5a68;
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 1px;
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.info-block {
  padding: 1.5rem;
  border-radius: 4px;
  border: 2px dashed #d495a7;
  background: #fffbf8;
  transition: transform 0.2s ease;
}

.info-block:hover {
  transform: translateY(-3px) rotate(-1deg);
}

.info-block h2 {
  margin: 0 0 1rem;
  font-size: 1.2rem;
  color: #5c3a41;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.info-block p {
  margin: 0;
  color: #6b4c55;
  line-height: 1.6;
  font-size: 0.95rem;
}

.note-style {
  background-color: #fce7ef;
  border-color: #8b5a68;
  box-shadow: 3px 3px 0px #d495a7;
}

.plaid-style {
  background-color: #fdf2f5;
  background-image: 
    repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(212, 149, 167, 0.1) 10px, rgba(212, 149, 167, 0.1) 20px),
    repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(212, 149, 167, 0.1) 10px, rgba(212, 149, 167, 0.1) 20px);
  border: 2px solid #8b5a68;
  box-shadow: 3px 3px 0px #d495a7;
}

.contact-style {
  grid-column: span 2;
  background-color: #5c3a41;
  border-color: #8b5a68;
  color: #fce7ef;
  box-shadow: 4px 4px 0px #d495a7;
}
.contact-style h2 { color: #fce7ef; }

.tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.tag {
  padding: 0.4rem 0.8rem;
  border-radius: 3px;
  font-size: 0.85rem;
  font-weight: 700;
  background: #fffbf8;
  color: #5c3a41;
  border: 2px solid #d495a7;
  box-shadow: 2px 2px 0px #5c3a41;
}

.github-link {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  color: #fce7ef;
  text-decoration: none;
  font-weight: 700;
  padding: 0.5rem 1rem;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.2s ease;
  overflow-wrap: anywhere;
}

.github-link:hover {
  background: #fce7ef;
  color: #5c3a41;
  transform: scale(1.02);
}

@media (max-width: 768px) {
  .valeria-profile {
    padding: 1rem;
  }
  .profile-card {
    padding: 1.5rem;
    box-shadow: 4px 4px 0px rgba(92, 58, 65, 0.15);
  }
  .header-section {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }
  .avatar-container {
    align-self: center;
  }
  .name {
    font-size: 2rem;
  }
  .content-grid {
    grid-template-columns: 1fr;
  }
  .contact-style {
    grid-column: span 1;
  }
}
</style>