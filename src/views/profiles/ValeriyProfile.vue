<script setup lang="ts">
import type { User } from '../../data/user'
import myPhoto from '../../assets/photosite.jpg'

defineProps<{ user: User }>()
</script>

<template>
  <div class="chaos-profile">
    <div class="photo-section">
      <div class="polaroid">
        <div class="photo-frame">
          <img :src="myPhoto" alt="Фото Валерия" width="240" height="280" />
        </div>
        <p class="caption">Валерий · C#</p>
      </div>
    </div>

    <div class="content-section">
      <header class="profile-header">
        <h1 class="name">Привет, я Валерий!</h1>
        <p class="subtitle">Студент УдГУ</p>
      </header>

      <section class="sticky-note" aria-labelledby="about-title">
        <h2 id="about-title">Обо мне</h2>
        <p>Учусь в УдГУ, программирую и играю в игры.</p>
      </section>

      <section class="skills-section" aria-labelledby="skills-title">
        <h2 id="skills-title">Навыки и проекты</h2>
        <p>Пишу на C#.</p>
        <span class="tag">C#</span>
      </section>

      <section class="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Контакты и увлечения</h2>
        <p>В свободное время играю в игры. Связаться со мной можно через GitHub:</p>
        <a :href="user.githubUrl" target="_blank" rel="noopener noreferrer">
          github.com/fanlinedev ↗
        </a>
      </section>
    </div>
  </div>
</template>

<style scoped>
.chaos-profile {
  display: flex;
  align-items: flex-start;
  gap: 3rem;
  padding: 3rem;
  border-radius: 12px;
  background-color: #fdfbf7;
  background-image: radial-gradient(#e5e0d8 1px, transparent 1px);
  background-size: 20px 20px;
  font-family: system-ui, -apple-system, sans-serif;
}

.photo-section { flex-shrink: 0; }

.polaroid {
  padding: 1rem 1rem 1.5rem;
  background: #fff;
  box-shadow: 4px 6px 15px rgba(0, 0, 0, 0.1);
  transform: rotate(-3deg);
  transition: transform 0.3s ease;
}

.polaroid:hover { transform: rotate(0); }

.photo-frame {
  width: 240px;
  height: 280px;
  overflow: hidden;
  border-radius: 2px;
  background: #e2e8f0;
}

.photo-frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.6);
  transform-origin: center 55%;
}

.caption {
  margin: 1rem 0 0;
  color: #64748b;
  text-align: center;
  font-family: 'Comic Sans MS', cursive, sans-serif;
}

.content-section {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.name { margin: 0; color: #1e293b; font-size: 2.5rem; font-weight: 800; }
.subtitle { margin: 0; padding-bottom: 1rem; border-bottom: 2px dashed #cbd5e1; color: #64748b; font-size: 1.2rem; }

.sticky-note {
  position: relative;
  padding: 1.5rem;
  border-radius: 2px;
  background: #fef08a;
  box-shadow: 2px 4px 10px rgba(0, 0, 0, 0.08);
  transform: rotate(1deg);
}

.sticky-note::before {
  content: '';
  position: absolute;
  top: -10px;
  left: 50%;
  width: 80px;
  height: 25px;
  transform: translateX(-50%);
  background: rgba(255, 255, 255, 0.4);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.sticky-note h2 { margin: 0 0 0.75rem; color: #854d0e; font-size: 1.3rem; }
.sticky-note p { color: #422006; line-height: 1.6; }

.skills-section h2,
.contact h2 { margin: 0 0 0.75rem; color: #334155; font-size: 1.3rem; }

.skills-section p { margin-bottom: 1rem; color: #475569; }

.tag {
  display: inline-block;
  padding: 0.6rem 1.2rem;
  border-radius: 30px;
  background: #e0f2fe;
  box-shadow: 2px 2px 0 #bae6fd;
  color: #0369a1;
  font-weight: 600;
}

.contact {
  padding: 1.25rem;
  border-left: 4px solid #3b82f6;
  border-radius: 4px;
  background: #f1f5f9;
}

.contact p { margin-bottom: 0.75rem; color: #475569; line-height: 1.5; }
.contact a { color: #1d4ed8; font-weight: 700; overflow-wrap: anywhere; }
.contact a:hover { color: #1e40af; }
.contact a:focus-visible { outline: 2px solid #1d4ed8; outline-offset: 3px; }

@media (max-width: 768px) {
  .chaos-profile { flex-direction: column; align-items: center; gap: 2rem; padding: 1.5rem; }
  .content-section { width: 100%; }
  .photo-frame { width: 200px; height: 240px; }
  .name { font-size: 2rem; }
}

@media (prefers-reduced-motion: reduce) {
  .polaroid { transition: none; }
  .polaroid:hover { transform: rotate(-3deg); }
}
</style>
