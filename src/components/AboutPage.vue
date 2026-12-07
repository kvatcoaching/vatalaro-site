<template>
  <div class="about-inverse">
    <section class="hero section">
      <div class="container">
        <div class="hero-grid">
          <div class="hero-image">
            <div class="hero-image-frame">
              <img src="/images/about-sunflowers.jpg" alt="Kayla Vatalaro smiling, seated in front of a field of sunflowers and wildflowers" fetchpriority="high" />
            </div>
          </div>
          <div class="hero-text">
            <h1>Hi, I'm Kayla. I'm a coach, an operator, and a former neuroscience researcher.</h1>
          </div>
        </div>
      </div>
    </section>

    <section class="story section">
      <div class="container">
        <div class="story-content">
          <p>
            I've spent my career at an unusual intersection. I started as a neuroscience researcher at Harvard Medical School and Boston Children's Hospital, studying human behavior and cognition. Later I became an operator, working inside startups, venture-backed companies, nonprofits, and large public organizations. I built teams, designed go-to-market functions, and dealt with the complexity that comes with growth.
          </p>
          <p>I've strengthened and scaled people systems into high-performing organizations, in environments where not everything worked the first time and learning fast was part of the job. I still study neuroscience, behavioral science, and coaching methods, and I bring in what's most useful for each client.</p>
          <p>I've worked in true 0-to-1 environments, turning new ideas into revenue. That includes establishing and scaling a $50M+ ARR business line inside a global enterprise and leading one of its highest-performing sales teams. My work has spanned technology, biotech, healthcare, media, finance, and social impact.</p>
        </div>
      </div>
    </section>

    <section class="personal section">
      <div class="container">
        <h2>Why I coach</h2>
        <p>
          I'm a Korean adoptee and a first-generation college graduate. I didn't start with an inherited network, institutional contacts, or the informal mentorship that speeds careers up without anyone noticing. I figured it out, and I spent years in institutions designed for people who didn't look or sound like me.
        </p>
        <p>
          That experience is the foundation of my work. Reading a room where you're the outlier, understanding the unwritten rules, and building influence without losing yourself are all learnable skills. I learned them the hard way, and now I teach them on purpose.
        </p>

        <img src="/images/Kayla_jumping_Peru.jpg" alt="Kayla Vatalaro jumping in the air on a trip in Peru" class="speaking-image" loading="lazy" />

      </div>
    </section>

    <section class="approach section">
      <div class="container">
        <h2>How I work</h2>
        <p>
          The through-line in my work is integration.
        </p>
        <p>
          Performance isn't only strategy, and it isn't only psychology. It's how people think, behave, interact, and operate inside systems.
        </p>
        <p>
          I bring together operating experience, performance science, and practical application to help clients build organizations that perform and careers that reflect what they're capable of.
        </p>
        <p>I work with founders and executives managing growth and complexity, and with ambitious professionals deciding what comes next. The context changes. The rigor doesn't.
        </p>
      </div>
    </section>

    <section class="credentials section">
      <div class="container">
        <p class="eyebrow">Background &amp; recognition</p>
        <div class="credentials-list">
          <p>Named one of the Most Influential C-Suite Coaches in the USA, 2024</p>
          <hr>
          <p>Research published in peer-reviewed journals</p>
          <hr>
          <p>Part of three successful IPOs</p>
          <hr>
          <p>Experience across early-stage startups, venture-backed firms, and multi-billion-dollar public companies</p>
          <hr>
          <p>Pledge 1% Woman of the Year, 2022</p>
          <hr>
          <p>Featured in Forbes, Marie Claire, Business Insider, Education Magazine, The Muse, and more</p>
          <hr>
          <p>Integrated social impact initiatives into core business strategy</p>
          <hr>
          <p>Founder of the nonprofit <a href="https://futureleadersmovement.org" target="_blank" rel="noopener noreferrer">FutureLeadersMovement.org</a>, which supports overlooked talent</p>
          <hr>
          <p>Nonprofit board member</p>
        </div>
      </div>
    </section>

    <section class="cta-section section">
      <div class="container">
        <div class="cta-content">
          <h2>Work with me.</h2>
          <p class="cta-copy">
            I offer 1:1 coaching, advisory engagements, organizational advisory, and fractional leadership support. I also speak on panels, moderate them, and lead fireside chats and workshops. <router-link to="/speaking/">See speaking topics →</router-link>
          </p>
          <router-link to="/contact/" class="btn">Get In Touch</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { usePageHead } from '@/seo.js';

usePageHead({
  title: 'About Kayla Vatalaro | Executive Coach & Operator',
  description: 'Kayla Vatalaro is an executive coach who combines neuroscience research from Harvard Medical School with operating experience across three IPOs.',
  path: '/about/',
});
</script>

<style scoped>
/* Soft tan background (the same tan used when you hover over links and buttons).
   Text colors are darkened here so everything stays easy to read on it. */
.about-inverse {
  --color-bg: #C4A898;
  --color-surface: #BA9D8C;
  --color-border: #A58B7B;
  --color-text: #1A1A18;
  --color-muted: #3A342E;
  --color-accent: #4A3D32;
  --color-accent-lt: #4A3D32;
  background-color: var(--color-bg);
  color: var(--color-text);
}

.about-inverse .btn {
  background-color: #1A1A18;
  color: #FAFAF8;
  border-color: #1A1A18;
}

.about-inverse .btn:hover {
  background-color: #4A3D32;
  border-color: #4A3D32;
}

.about-inverse a:not(.btn) {
  color: #1A1A18;
  text-decoration: underline;
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.95fr);
  gap: 58px;
  align-items: start;
}

.hero-image {
  overflow: hidden;
  border-radius: 24px;
  max-width: 520px;
  margin: 0 auto;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.08);
}

.hero-image-frame {
  width: 100%;
  height: auto;
}

.hero-image img {
  width: 100%;
  height: auto;
  object-fit: contain;
  object-position: center;
  display: block;
  border-radius: 24px;
}

.story-content {
  max-width: 720px;
  margin: 0 auto;
}

.story-content p {
  margin-bottom: 1.5rem;
}

.personal h2 {
  margin-bottom: 2rem;
}

.personal {
  max-width: 720px;
  margin: 0 auto;
}

.personal p {
  margin-bottom: 1.5rem;
}

.speaking-image {
  display: block;
  width: 75%;
  max-width: 900px;
  height: auto;
  border-radius: 8px;
  margin: 2rem auto;
}

.image-caption {
  font-size: var(--text-sm);
  color: var(--color-muted);
  text-align: center;
}

.approach h2 {
  margin-bottom: 2rem;
}

.approach p {
  margin-bottom: 1.5rem;
}

.credentials .eyebrow {
  font-family: 'DM Serif Display', serif;
  font-size: var(--text-h3);
  line-height: 1.2;
  margin-bottom: 1.5rem;
  color: var(--color-text);
  text-transform: none;
  letter-spacing: normal;
}

.credentials-list p {
  font-size: 16px;
  color: var(--color-muted);
  margin: 1rem 0;
}

.credentials-list hr {
  border: none;
  height: 1px;
  background-color: var(--color-border);
  margin: 1rem 0;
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
}

.cta-copy {
  text-align: center;
}

@media (max-width: 640px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .hero-text {
    order: 2;
  }

  .hero-image {
    order: 1;
  }

  .hero-image img {
    max-width: 100%;
  }

  .speaking-image {
    max-width: 100%;
  }
}
</style>
