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
            <h1>Hi, I'm Kayla. I'm a coach, an operator, and a researcher.</h1>
          </div>
        </div>
      </div>
    </section>

    <section class="about-block about-band section">
      <div class="container about-col">
        <h2>Why I coach</h2>
        <p>
          I'm a Korean adoptee and a first-generation college graduate. I didn't start with an inherited network, institutional contacts, or the informal mentorship that speeds careers up without anyone noticing. I figured it out, and I spent years in institutions designed for people who didn't look or sound like me. The pattern repeated in places such as a proprietary trading office, where I was one of three women.
        </p>
        <p>
          That experience is the foundation of my work. Reading a room where you're the outlier, understanding the unwritten rules, and building influence without losing yourself are all learnable skills. I learned them the hard way, and now I teach them on purpose.
        </p>
        <img src="/images/Kayla_jumping_Peru.jpg" alt="Kayla Vatalaro jumping in the air on a trip in Peru" class="speaking-image" loading="lazy" />
      </div>
    </section>

    <section class="about-block section">
      <div class="container about-col">
        <h2>How I got here</h2>
        <p>
          I entered scientific research while still a teenager, working under my principal investigator, a geneticist who had identified the gene behind Duchenne muscular dystrophy. During those early years, I also worked under a leader in biomedical informatics whose research used data to understand diseases such as autism.
        </p>
        <p>
          I then completed a clinical diagnostics rotation at Boston Children's Hospital and worked with a neuroscientist who studied children raised in orphanages in Eastern Europe. His research connected early touch to healthy development, and he became an advocate for those children. Upon completing my degree, I published two molecular genetics papers on autism, in two leading scientific journals.
        </p>
        <p>
          What I couldn't stop thinking about was the layer above the science: how people think, and how cultures shape what they can do. That took me into business, where I was often the outlier. I led the top-performing sales teams quarter after quarter. And at Asana, I took over a struggling nonprofit program and rebuilt it as an impact-first team that combined philanthropy, employee engagement, and sales. Revenue grew more than 263% in about 18 months. It proved something that I felt for a long time: social impact can drive great business.
        </p>
      </div>
    </section>

    <section class="about-block about-band section">
      <div class="container about-col">
        <h2>What I care about</h2>
        <p>Several concerns run through my work, whatever my title has been at the time.</p>
        <ul class="care-list">
          <li><strong>How people think.</strong> I am fascinated by how people think and how cultures form, whether in a team, a company, or a field.</li>
          <li><strong>Access to opportunity.</strong> Talent is found everywhere, but access is not. I care about who is given a seat at the table and how that circle can widen.</li>
          <li><strong>Business as a force for good.</strong> I have seen social impact strengthen a business rather than compete with it.</li>
          <li><strong>Children who are overlooked.</strong> My earliest work was in autism research and alongside a scientist who made the case for children who had been overlooked.</li>
          <li><strong>Mental health and sustainable performance.</strong> People should be able to do well without burning out.</li>
          <li><strong>First-generation and underrepresented talent.</strong> Reading a room as the outlier is a learnable skill, and no one should have to learn it alone.</li>
        </ul>
        <p>
          That last concern is why I founded FutureLeadersMovement.org, a nonprofit that helps overlooked talent accelerate their careers.
        </p>
        <a href="https://futureleadersmovement.org" target="_blank" rel="noopener noreferrer" class="btn">Visit FutureLeadersMovement.org →</a>
      </div>
    </section>

    <section class="about-block section">
      <div class="container about-col">
        <h2>How I work</h2>
        <p>
          The through-line in my work is integration.
        </p>
        <p>
          Performance isn't only strategy, and it isn't only psychology. It's how people think, behave, interact, and operate inside systems.
        </p>
        <p>
          I bring together operating experience, performance science, and practical application to help clients build organizations that perform and careers that reflect what they're capable of. I still study neuroscience, behavioral science, and coaching methods, and I bring in what's most useful for each client.
        </p>
        <p>I work with founders and executives managing growth and complexity, and with ambitious professionals deciding what comes next. The context changes. The rigor doesn't.
        </p>
      </div>
    </section>

    <section class="credentials about-block about-band section">
      <div class="container about-col">
        <p class="eyebrow">Background &amp; recognition</p>
        <div class="credentials-list">
          <p>Named one of the Most Influential C-Suite Coaches in the USA, 2024</p>
          <hr>
          <p>Published two molecular genetics papers on autism in leading scientific journals</p>
          <hr>
          <p>Part of the executive team that led multiple IPOs</p>
          <hr>
          <p>Former talent and go-to-market executive at software companies including Asana and The Trade Desk, and talent partner to venture firms</p>
          <hr>
          <p>Experience across early-stage startups, venture-backed firms, and multi-billion-dollar public companies</p>
          <hr>
          <p>Pledge 1% Woman of the Year, 2022</p>
          <hr>
          <p>Featured in Forbes, Marie Claire, Business Insider, Education Magazine, The Muse, and more</p>
          <hr>
          <p>Integrated social impact initiatives into core business strategy</p>
          <hr>
          <p>Founder of the nonprofit <a href="https://futureleadersmovement.org" target="_blank" rel="noopener noreferrer">FutureLeadersMovement.org</a>, which helps overlooked talent accelerate their careers</p>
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
            I offer 1:1 coaching, advisory engagements, organizational advisory, and fractional leadership support. I also speak on panels, moderate them, and lead fireside chats. <router-link to="/speaking/">See speaking topics →</router-link>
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
  title: 'About Kayla Vatalaro | Leadership Advisor & Operator',
  description: 'Kayla Vatalaro is a leadership advisor who combines neuroscience research from Harvard Medical School with talent and go-to-market experience through multiple IPOs.',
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

.about-band {
  background-color: #CFB9AB;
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

/* One consistent text column and rhythm for every section below the hero */
.about-col {
  max-width: 760px;
}

.about-block {
  padding: 40px 0;
}

.about-block h2 {
  margin-bottom: 1.1rem;
}

.about-block p {
  margin-bottom: 1.25rem;
}

.about-block > .container > :last-child {
  margin-bottom: 0;
}

.care-list {
  list-style: none;
  padding: 0;
  margin: 0 0 1.5rem 0;
}

.care-list li {
  margin-bottom: 1rem;
  line-height: 1.7;
}

.about-block .btn {
  margin-top: 0.5rem;
}

.speaking-image {
  margin: 1.75rem auto 0;
}

@media (max-width: 640px) {
  .about-block {
    padding: 28px 0;
  }
}

.about-inverse .hero {
  padding-bottom: 32px;
}

.about-inverse .cta-section {
  padding: 48px 0 64px;
}
</style>
