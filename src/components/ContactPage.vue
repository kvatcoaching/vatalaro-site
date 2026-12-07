<template>
  <section class="contact section">
    <div class="container">
      <div class="contact-content">
        <h1>Let's start with<br>what's going on.</h1>
        <p class="intro">
          Tell Kayla what you're working through and whether this is for you, your organization, or an event. It's a short form, not a sales funnel.
        </p>

        <div class="asana-embed-container">
          <div class="responsive-iframe-container">
            <iframe
              class="asana-embed-iframe"
              src="https://form.asana.com/?k=sCaIxNnJY_UyeR42D7YLCw&d=1201846958216343&embed=true"
              frameborder="0"
              title="Contact form"
            ></iframe>
          </div>
          <div class="asana-embed-footer">
            <a
              rel="nofollow noopener"
              target="_blank"
              class="asana-embed-footer-link"
              href="https://asana.com/?utm_source=embedded_form"
            >
              <div class="asana-embed-footer-logo" role="img" aria-label="Logo of Asana"></div>
            </a>
          </div>
        </div>

        <p class="footer-text">
          Every message is read personally. We will reach out to schedule a call within 3 business days where it makes sense. Kayla works with a small number of clients at a time, so if this isn't the right moment, that's useful to know too.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { usePageHead } from '@/seo.js';

usePageHead({
  title: 'Request an Intro Call | Kayla Vatalaro',
  description: 'Request an intro call with Kayla Vatalaro. Tell her what you are working on and we will reach out to schedule a call within 3 business days.',
  path: '/contact/',
});
</script>

<style scoped>
.contact {
  padding: var(--section-padding) 0;
  text-align: center;
}

.contact-content {
  max-width: 640px;
  margin: 0 auto;
}

.contact h1 {
  margin-bottom: 1.5rem;
}

.intro {
  font-size: var(--text-body-lg);
  color: var(--color-muted);
  margin-bottom: 3rem;
}

.responsive-iframe-container {
  position: relative;
  width: 100%;
  padding-top: 180%;
}

.asana-embed-iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.asana-embed-container {
  max-width: 820px;
  margin: 0 auto 2rem;
}

.footer-text {
  font-size: var(--text-sm);
  color: var(--color-muted);
  margin-top: 2rem;
}

@media (max-width: 640px) {
  .contact-content {
    padding: 0 20px;
  }
}
</style>
