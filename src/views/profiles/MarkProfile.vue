<script setup lang="ts">
import type { User } from '../../data/user'
import myPhoto from '../../assets/markava.png' 

defineProps<{ user: User }>()
</script>

<template>
  <div class="chaos-profile">
    <div class="photo-section">
      <div class="polaroid">
        <img :src="myPhoto" alt="Мое фото" />
        <p class="caption"></p>
      </div>
    </div>

    
    <div class="content-section">
      <h1 class="name">Привет, я {{ user.fullName.split(' ')[1] }}!</h1>
      <p class="subtitle">Студент ИСиП | УдГУ</p>

      
      <div class="sticky-note yellow">
        <h2>Обо мне</h2>
        <p>
          Учусь в Удмуртском государственном университете на направлении «Информационные системы и программирование». 
          Выживаю между учебой и личной жизнью: стараюсь проводить время с близкими друзьями и своей любимой девушкой.
        </p>
      </div>

      
      <div class="games-section">
        <h2>Во что играю:</h2>
        <div class="tags">
          <span class="tag">Valorant immo2</span>
          <span class="tag">CS 2 8lvl</span>
          <span class="tag">Deadlock oracle</span>
        </div>
      </div>
      
      
      <div class="contact">
        <span>Мой GitHub: </span>
        <a :href="user.githubUrl" target="_blank" rel="noopener noreferrer">
          {{ user.githubUrl.replace('https://', '') }}
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>

.chaos-profile {
  display: flex;
  gap: 3rem;
  padding: 3rem;
  background-color: #fdfbf7; 
  background-image: radial-gradient(#e5e0d8 1px, transparent 1px); 
  background-size: 20px 20px;
  border-radius: 12px;
  font-family: system-ui, -apple-system, sans-serif;
  align-items: flex-start;
}


.photo-section {
  flex-shrink: 0;
}

.polaroid {
  background: white;
  padding: 1rem 1rem 2.5rem 1rem;
  box-shadow: 4px 6px 15px rgba(0,0,0,0.1);
  transform: rotate(-3deg); 
  transition: transform 0.3s ease;
}

.polaroid:hover {
  transform: rotate(0deg) scale(1.02); 
}

.polaroid img {
  width: 240px;
  height: 280px;
  object-fit: cover; 
  border-radius: 2px;
}

.caption {
  text-align: center;
  font-family: 'Comic Sans MS', cursive, sans-serif; 
  color: #64748b;
  margin-top: 1rem;
  margin-bottom: 0;
  font-size: 1.1rem;
}


.content-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.name {
  font-size: 2.5rem;
  color: #1e293b;
  margin: 0;
  font-weight: 800;
}

.subtitle {
  font-size: 1.2rem;
  color: #64748b;
  margin: -1.5rem 0 0 0;
  border-bottom: 2px dashed #cbd5e1;
  padding-bottom: 1rem;
  display: inline-block;
}


.sticky-note {
  background-color: #fef08a;
  padding: 1.5rem;
  box-shadow: 2px 4px 10px rgba(0,0,0,0.08);
  transform: rotate(1deg); 
  border-radius: 2px;
  position: relative;
}


.sticky-note::before {
  content: '';
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 25px;
  background-color: rgba(255, 255, 255, 0.4);
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.sticky-note h2 {
  margin-top: 0;
  color: #854d0e;
  font-size: 1.3rem;
}

.sticky-note p {
  color: #422006;
  line-height: 1.6;
  margin-bottom: 0;
}


.games-section h2 {
  font-size: 1.3rem;
  color: #334155;
  margin-bottom: 1rem;
}

.tags {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.tag {
  background-color: #e0f2fe; 
  color: #0369a1;
  padding: 0.6rem 1.2rem;
  border-radius: 30px;
  font-weight: 600;
  box-shadow: 2px 2px 0px #bae6fd; 
}


.tag:nth-child(2) {
  background-color: #fce7f3;
  color: #be185d;
  box-shadow: 2px 2px 0px #fbcfe8;
  transform: rotate(2deg);
}

.tag:nth-child(3) {
  background-color: #dcfce7;
  color: #15803d;
  box-shadow: 2px 2px 0px #bbf7d0;
  transform: rotate(-2deg);
}


.contact {
  margin-top: 1rem;
  font-size: 1.1rem;
  color: #475569;
  background: #f1f5f9;
  padding: 1rem;
  border-left: 4px solid #3b82f6;
  border-radius: 4px;
}

.contact a { color: #1d4ed8; font-weight: 700; overflow-wrap: anywhere; }
.contact a:focus-visible { outline: 2px solid #1d4ed8; outline-offset: 3px; }


@media (max-width: 768px) {
  .chaos-profile {
    flex-direction: column;
    align-items: center;
    padding: 1.5rem;
  }
  .content-section {
    width: 100%;
  }
  .polaroid img {
    width: 200px;
    height: 240px;
  }
}
</style>
