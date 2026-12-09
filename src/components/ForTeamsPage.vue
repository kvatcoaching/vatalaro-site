<template>
  <div>
    <section class="hero section">
      <div class="container">
        <p class="eyebrow">For Organizations &amp; Leadership Teams</p>
        <h1>Talent and leadership advisory<br>for companies deciding<br>how to grow.</h1>
        <p class="hero-subtext">
          The right decision at the wrong time is still the wrong decision: a leadership hire that comes a year late, a structure built for fifty people and kept at five hundred, a role filled when the company needed a different kind of scaling.
        </p>
        <p class="hero-subtext hero-second">
          Kayla has made these calls as a talent leader and a go-to-market executive, most often in companies of 100 to 2,000 people, including many first hires and the executive team through multiple IPOs. She advises founders, leadership teams, and the venture firms that back them on growing smart, not just fast: when to hire, when to scale in other ways, and how to get each decision right at the right time.
        </p>
        <router-link to="/contact/" class="btn hero-btn">Request an Intro Call</router-link>
      </div>
    </section>

    <section class="service section">
      <div class="container">
        <h2>Leadership team coaching</h2>
        <p>
          A leadership team's performance is one of the biggest drivers of what an organization produces, along with strategy, market, and funding. How the people at the top think together, decide together, and handle pressure shapes everything below them.
        </p>
        <p>
          Kayla works with leadership teams on the dynamics that compound over time, which most teams never look at directly because they're busy executing.
        </p>

        <h3>What this looks like</h3>
        <p>Engagements are built around your team's specific challenges. Common focus areas include:</p>
        <ul>
          <li>Annual and quarterly planning effectiveness</li>
          <li>Decision rights, frameworks, and operating rhythm</li>
          <li>Management philosophy and leadership principles development</li>
          <li>Cross-functional communication and alignment</li>
          <li>Leadership team dynamics during rapid growth or transition</li>
          <li>High-potential leadership development programs</li>
        </ul>

        <p>This is ongoing work on how the team operates, not a two-day offsite and a slide deck.</p>
      </div>
    </section>

    <section class="service section" style="background-color: var(--color-surface);">
      <div class="container">
        <h2>Advisory &amp; fractional people leadership</h2>
        <p>
          Kayla has hired people who didn't look like game changers on paper or in an interview, then coached them into becoming ones. She brings that same eye for potential, and for what it takes to develop it, to hiring strategy, leveling, and leadership development.
        </p>
        <p>
          Most high-growth companies need senior people-strategy expertise before they can hire for it full-time. The gap between "we're figuring this out ourselves" and "we have a VP of People" is where many expensive organizational mistakes happen.
        </p>
        <p>
          Kayla works with founders and executive teams as a senior partner on people strategy and organizational design, bringing operator experience and performance science to the infrastructure decisions that determine whether growth lasts.
        </p>

        <h3>Different from traditional HR</h3>
        <p>
          This is different from standard HR support or off-the-shelf best-practice consulting. Kayla works on the levers that shape performance: how teams are structured, how leaders operate, and how decisions get made in fast-moving environments.
        </p>
        <p>The approach is pragmatic and built around what works, not what gets done because "that's how it's supposed to be done."</p>
        <p>Kayla can partner with your internal People team or step in where that function is still being built.</p>

        <h3>Focus areas</h3>
        <ul>
          <li>Headcount planning and organizational design</li>
          <li>Hiring strategy and talent system architecture</li>
          <li>Job leveling frameworks and compensation philosophy</li>
          <li>High-potential identification and leadership development</li>
          <li>Performance systems that measure what matters</li>
          <li>Culture alignment and employee experience design during hypergrowth</li>
          <li>Social impact strategy and cross-sector partnerships</li>
        </ul>
      </div>
    </section>

    <section class="service section">
      <div class="container">
        <h2>Partnering with venture firms</h2>
        <p>
          Not every portfolio company wants to grow fast. Many want to grow smart. Kayla works with venture firms and their companies on the talent decisions behind that: when to hire, when to scale in other ways, and how to build people systems that fit the company's pace.
        </p>
      </div>
    </section>

    <section class="service section" style="background-color: var(--color-surface);">
      <div class="container">
        <h2>Talent and performance in an AI-enabled workplace</h2>
        <p>
          Kayla has used AI agents to source candidates and to automate customized performance tools, and she helps leadership teams adapt how they hire, develop, and work as AI changes the workplace.
        </p>
      </div>
    </section>

    <section class="service section">
      <div class="container">
        <h2>Custom workshops</h2>
        <p>
          Most corporate learning is forgotten within two weeks. Kayla's workshops draw on behavioral science about how adults learn and change, and they're built to shift how a team operates, not just introduce a new idea.
        </p>
        <p>
          Each workshop is designed for your organization's specific moment. Content, format, and depth are designed together, not picked from a menu.
        </p>
        <div class="workshop-image">
          <img src="/images/kayla-speaking.jpg" alt="Kayla Vatalaro leading a leadership workshop" loading="lazy" />
        </div>

        <h3>Topic areas</h3>
        <ul>
          <li>Performance science and motivation research for leadership teams</li>
          <li>Strengths-based leadership and team design</li>
          <li>Manager effectiveness and the science of feedback</li>
          <li>Career development programs for high-potential talent</li>
          <li>Building and sustaining high-performing teams</li>
          <li>Navigating organizational complexity with clarity</li>
        </ul>

        <p>Half-day, full-day, or multi-session. In person or remote. Built around a specific outcome, not a topic.</p>
      </div>
    </section>

    <section class="cta-section section">
      <div class="container">
        <div class="cta-content">
          <h2>Tell Kayla what your organization is working through.</h2>
          <p>
            Every engagement starts with a conversation about the real challenge, not a capabilities pitch. If you're dealing with something specific, let's talk about whether and how Kayla can help.
          </p>
          <router-link to="/contact/" class="btn">Start a Conversation</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { usePageHead } from '@/seo.js';

usePageHead({
  title: 'Talent & Leadership Advisory for Companies | Kayla Vatalaro',
  description: 'Leadership team coaching, fractional people leadership, and talent advice for founders and venture firms, from an operator with experience through multiple IPOs.',
  path: '/organizations/',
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

.hero-btn {
  margin-top: 24px;
}

.hero-second {
  margin-top: 1.25rem;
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
</style>
