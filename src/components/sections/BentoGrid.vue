<template>
  <section class="bento section">
    <div class="container">
      <p class="eyebrow">WHAT KAYLA BRINGS</p>
      <h2 class="sr-only">What Kayla brings to coaching and advisory work</h2>
      <div class="bento-grid">
        <div class="bento-cell">
          <p class="cell-label">Operating experience</p>
          <h3>She's built the systems she advises on.</h3>
          <p>
            Kayla has led talent and people functions, go-to-market teams, and social impact and ESG work, from the first hires at early-stage startups to organizations with thousands of employees. She established and scaled a $50M+ ARR business line inside a global enterprise.
          </p>
          <p>When Kayla advises on hiring, structure, or pay, it comes from having made those decisions and lived with the results.</p>
        </div>
        <div class="bento-cell">
          <p class="cell-label">Research background</p>
          <h3>She started in a lab, not a boardroom.</h3>
          <p>
            Before her operating career, Kayla was a neuroscience researcher at Harvard Medical School and Boston Children's Hospital, and her molecular genetics research on autism was published in two leading scientific journals. She still follows the science on stress, motivation, and decision-making.
          </p>
          <p>
            She only brings research into the room when it helps with the decision in front of you.
          </p>
        </div>
        <div class="bento-cell">
          <p class="cell-label">Growth stages</p>
          <h3>From the first hires to scale.</h3>
          <p>
            Kayla is most useful when structure starts to matter: a first leadership hire, the months after a raise, or the run-up to an IPO. She has worked through growth from a handful of people to thousands, so she knows which structural decisions help and which only add process.
          </p>
        </div>
        <div class="bento-cell">
          <p class="cell-label">Career strategy</p>
          <h3>For people ready for a bigger role.</h3>
          <p>
            Many of Kayla's clients are strong performers whose roles haven't caught up with what they do. She works with them on where they want to go, how they're positioned, and the specific conversations and moves that get them there, including negotiating pay.
          </p>
          <router-link to="/work-with-me/" class="text-link">See how coaching works →</router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.bento-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.bento-cell {
  padding: 40px;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background-color: var(--color-surface);
}

.cell-label {
  font-family: 'DM Sans', sans-serif;
  font-size: var(--text-label);
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-accent);
  margin-bottom: 1rem;
}

.bento-cell h3 {
  margin-bottom: 1rem;
}

@media (max-width: 640px) {
  .bento-grid {
    grid-template-columns: 1fr;
  }

  .bento-cell {
    padding: 28px;
  }
}
</style>
