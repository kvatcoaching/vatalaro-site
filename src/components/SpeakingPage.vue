<template>
  <div>
    <section class="hero section">
      <div class="container">
        <div class="hero-grid">
          <div class="hero-copy">
            <p class="eyebrow">Speaking &amp; Moderation</p>
            <h1>Speaker and panel moderator for your next event.</h1>
            <p class="hero-subtext">
              Kayla is available for panels, moderation, and fireside chats. She draws on lived experience and years of operating experience, and tailors each session to your audience.
            </p>
            <router-link to="/contact/" class="btn">Inquire About Speaking</router-link>
          </div>
          <div class="hero-visual">
            <img src="/images/KaylaonPanel.jpg" alt="Kayla Vatalaro speaking on a panel" fetchpriority="high" />
          </div>
        </div>
      </div>
    </section>

    <section class="service section">
      <div class="container">
        <h2>Formats</h2>
        <ul>
          <li><strong>Panels.</strong> Joining as a panelist on topics where Kayla has lived or operating experience.</li>
          <li><strong>Moderation.</strong> Hosting and guiding panel conversations.</li>
          <li><strong>Fireside chats.</strong> One-on-one conversations in front of an audience.</li>
        </ul>

        <h2>Topics Kayla speaks on</h2>
        <ul>
          <li><strong>The changing world of work.</strong> How a shifting work landscape, including entry-level jobs, affects young people and what they can do about it.</li>
          <li><strong>First-generation experience.</strong> Building a career without an inherited network or a roadmap, and what helps.</li>
          <li><strong>Leadership.</strong> Stepping into leadership, leading teams, and making decisions under pressure.</li>
          <li><strong>Investing.</strong> Perspectives from her work as an investor and advisor.</li>
          <li><strong>Career strategy.</strong> Transitions, positioning, and negotiating compensation.</li>
          <li><strong>Performance science.</strong> What behavioral science and neuroscience say about decisions, motivation, and sustainable performance.</li>
          <li><strong>Building organizations.</strong> People systems, hiring, and growth from the first hires to scale.</li>
        </ul>
        <p>Have a different topic in mind? Tell Kayla about it. She's happy to talk through whether she's the right person for it.</p>
      </div>
    </section>

    <section class="cta-section section">
      <div class="container">
        <div class="cta-content">
          <h2>Planning an event?</h2>
          <p>
            Tell Kayla the date, the audience, the format, and the topic you have in mind, and she will let you know if she's a fit.
          </p>
          <p>
            Need a bio, headshot, or other details for your event page? Reach out and Kayla will send her speaker kit.
          </p>
          <router-link to="/contact/" class="btn">Inquire About Speaking</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { usePageHead } from '@/seo.js';

usePageHead({
  title: 'Panel Speaker & Moderator | Kayla Vatalaro',
  description: 'Book Kayla Vatalaro for panels, moderation, and fireside chats on first-generation careers, leadership, investing, and career strategy.',
  path: '/speaking/',
});
</script>

<style scoped>
.hero {
  padding-top: 100px;
  padding-bottom: 24px;
}

.hero h1 {
  margin-bottom: 1.5rem;
}

.hero-subtext {
  font-size: var(--text-body-lg);
  color: var(--color-muted);
  margin-bottom: 0;
  max-width: 600px;
}

.service {
  padding: var(--section-padding) 0;
}

.service h2 {
  margin-bottom: 1.5rem;
}

.service h3 {
  margin: 2rem 0 1rem 0;
  font-size: var(--text-h3);
}

.service p {
  margin-bottom: 1.5rem;
}

.service ul {
  list-style: none;
  padding: 0;
  margin: 1rem 0 1.5rem 0;
}

.service li {
  margin-bottom: 0.5rem;
  padding-left: 1rem;
  position: relative;
}

.service li::before {
  content: '→';
  position: absolute;
  left: 0;
  color: var(--color-accent);
}

.workshop-image img {
  display: block;
  width: 60%;
  max-width: 760px;
  height: auto;
  margin: 1.5rem auto 2rem;
  border-radius: 20px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.08);
}

.cta-content {
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
}

.cta-content h2 {
  margin-bottom: 1rem;
}

.cta-content p {
  font-size: var(--text-body-lg);
  color: var(--color-muted);
  margin-bottom: 2rem;
  text-align: center;
}

@media (max-width: 640px) {
  .hero {
    padding-top: 64px;
    padding-bottom: 8px;
  }
  .workshop-image img {
    width: 90%;
  }
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 64px;
  align-items: center;
}

.hero-visual img {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);
}

@media (max-width: 768px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
</style>
