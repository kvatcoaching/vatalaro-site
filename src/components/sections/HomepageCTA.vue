<template>
  <section class="cta-section section">
    <div class="container">
      <div class="cta-content">
        <h2>Start with a conversation.</h2>
        <p>
          Tell Kayla what you're working on, whether it's scaling a team, planning a career move, or something you're only starting to figure out. You'll talk through where you are and whether she can help.
        </p>
        <router-link to="/contact/" class="btn">Start a Conversation</router-link>
        <p class="cta-note">Looking for a speaker, moderator, or workshop leader? <router-link to="/speaking/">See speaking topics →</router-link></p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta-content {
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
}

.cta-content h2 {
  margin-bottom: 1.5rem;
}

.cta-content p {
  font-size: var(--text-body-lg);
  color: var(--color-muted);
  margin-bottom: 2rem;
  text-align: center;
}
</style>
