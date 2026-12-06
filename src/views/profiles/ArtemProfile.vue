<script setup lang="ts">
import type { User } from '../../data/user'
import myPhoto from '../../assets/artemimg.jpg'

defineProps<{ user: User }>()

const hobbies = [
    { icon: '🏞️', title: 'Туризм', desc: 'Люблю походы, горы и новые места.' },
    { icon: '🔭', title: 'Астрономия', desc: 'Наблюдение за звездами и изучение космоса.' },
    { icon: '🎮', title: 'ПК Игры', desc: 'Играю в игры, моя любимая игра Far Cry 5. также играю в Deadlock' }
]
</script>

<template>
    <div class="editorial-wrapper">
        <aside class="sidebar">
            <div class="photo-frame">
                <img :src="myPhoto" :alt="user.fullName" class="avatar" />
            </div>
            <div class="side-info">
                <div>
                    <p class="label">ЛОКАЦИЯ</p>
                    <p class="value">Воткинск, Удмуртия</p>
                </div>
                <div>
                    <p class="label">СТАТУС</p>
                    <p class="value">Студент 4 курса<br>ИСиП-4-1</p>
                </div>
            </div>
        </aside>

        <main class="main-content">
            <header class="hero-header">
                <h1 class="name">{{ user.fullName }}</h1>
                <div class="divider"></div>
            </header>

            <section class="section-about">
                <h2 class="section-num">01 / Обо мне</h2>
                <p class="about-text">Привет! Я живу в городе Воткинск, и учусь в филиале УдГУ на 4 курсе ИСиП-4-1.</p>
            </section>

            <section class="section-interests">
                <h2 class="section-num">02 / Интересы</h2>
                <ul class="interest-list">
                    <li v-for="(hobby, index) in hobbies" :key="index" class="interest-item">
                        <span class="num">{{ String(index + 1).padStart(2, '0') }}</span>
                        <div class="interest-text">
                            <span class="title">{{ hobby.icon }} {{ hobby.title }}</span>
                            <span class="desc">{{ hobby.desc }}</span>
                        </div>
                    </li>
                </ul>
            </section>

            <section class="section-contact">
                <h2 class="section-num">03 / Связь</h2>
                <a :href="user.githubUrl" target="_blank" rel="noopener noreferrer" class="huge-link">
                    GitHub
                    <svg height="24" width="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                </a>
            </section>
        </main>
    </div>
</template>

<style scoped>
.editorial-wrapper {
    display: flex;
    background-color: #f7f6f2;
    min-height: 100vh;
    max-width: 1000px;
    margin: 0 auto;
    padding: 40px 20px;
    gap: 40px;
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    color: #1a1a1a;
    box-sizing: border-box;
}

/* Левая колонка */
.sidebar {
    width: 260px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.photo-frame {
    width: 100%;
    aspect-ratio: 3/4;
    background: #e0e0e0;
    border: 1px solid #d0d0d0;
}

.avatar {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(20%) contrast(110%);
}

.side-info {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.label {
    font-size: 11px;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: #888;
    margin: 0 0 4px 0;
    font-weight: 600;
}

.value {
    font-size: 14px;
    margin: 0;
    line-height: 1.4;
}

/* Правая колонка */
.main-content {
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    gap: 32px;
}

.name {
    font-size: 32px;
    font-weight: 500;
    line-height: 1.2;
    margin: 0 0 16px 0;
    text-transform: uppercase;
    letter-spacing: -0.5px;
}

.divider {
    height: 1px;
    background-color: #1a1a1a;
    width: 100%;
}

section {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.section-num {
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #888;
    margin: 0;
    font-weight: normal;
}

.about-text {
    font-size: 18px;
    line-height: 1.5;
    margin: 0;
    max-width: 600px;
}

/* Список интересов */
.interest-list {
    list-style: none;
    padding: 0;
    margin: 0;
}

.interest-item {
    display: flex;
    gap: 16px;
    padding: 16px 0;
    border-top: 1px solid #e0e0e0;
    align-items: baseline;
}

.interest-item:last-child {
    border-bottom: 1px solid #e0e0e0;
}

.num {
    font-size: 12px;
    color: #888;
    font-family: monospace;
    width: 24px;
    flex-shrink: 0;
}

.interest-text {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.title {
    font-size: 16px;
    font-weight: 600;
}

.desc {
    font-size: 14px;
    color: #555;
    line-height: 1.4;
}

/* Ссылка */
.huge-link {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    font-size: 24px;
    font-weight: 500;
    color: #2d4a3e;
    /* Кедровый */
    text-decoration: none;
    transition: opacity 0.2s, transform 0.2s;
}

.huge-link:hover {
    opacity: 0.7;
    transform: translateX(8px);
}

/* Адаптив */
@media (max-width: 800px) {
    .editorial-wrapper {
        flex-direction: column;
        padding: 20px;
        gap: 30px;
    }

    .sidebar {
        width: 100%;
        flex-direction: row;
        align-items: flex-start;
        gap: 20px;
    }

    .photo-frame {
        width: 140px;
        aspect-ratio: 1/1;
        flex-shrink: 0;
    }

    .side-info {
        flex-direction: row;
        gap: 30px;
    }
}

@media (max-width: 500px) {
    .sidebar {
        flex-direction: column;
    }

    .photo-frame {
        width: 100%;
        aspect-ratio: 16/9;
    }

    .side-info {
        flex-direction: column;
        gap: 16px;
    }

    .name {
        font-size: 24px;
    }

    .huge-link {
        font-size: 20px;
    }
}
</style>