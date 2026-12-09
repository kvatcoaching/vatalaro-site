<template>
  <section class="who-works section">
    <div class="container">
      <h2 class="sr-only">Who Kayla works with</h2>
      <div class="who-grid">
        <div class="who-cell">
          <div class="cell-accent"></div>
          <h3>Founders and executives</h3>
          <div class="who-cell-body">
            <p>
              CEOs, COOs, and other C-level leaders working through leadership decisions, scaling, and the choices that shape a company. Kayla is most useful at inflection points: first leadership hires, post-raise growth, and pre-IPO organization design.
            </p>
            <router-link to="/work-with-me/" class="text-link">1:1 advising →</router-link>
          </div>
        </div>
        <div class="who-cell">
          <div class="cell-accent"></div>
          <h3>Professionals ready for a bigger role</h3>
          <div class="who-cell-body">
            <p>
              Mid-to-senior professionals who have hit a ceiling or want to move faster. We work on career transitions, pay, leadership identity, and building influence in organizations that weren't designed with you in mind.
            </p>
            <router-link to="/work-with-me/" class="text-link">Career strategy coaching →</router-link>
          </div>
        </div>
        <div class="who-cell">
          <div class="cell-accent"></div>
          <h3>Leadership teams, growing companies, and venture firms</h3>
          <div class="who-cell-body">
            <p>
              Founders and leadership teams building their first people infrastructure. Kayla offers leadership team coaching, fractional people and organizational leadership, and custom workshops.
            </p>
            <router-link to="/organizations/" class="text-link">Advisory for organizations →</router-link>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.who-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
}

.who-cell {
  position: relative;
  border: 1px solid rgba(20, 20, 20, 0.08);
  background: white;
  border-radius: 28px;
  overflow: hidden;
  box-shadow: 0 14px 32px rgba(20, 20, 20, 0.06);
}

.cell-accent {
  display: none;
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

.who-cell h3 {
  margin: 0;
  padding: 1.5rem 1.5rem 0 1.5rem;
}

.who-cell-body {
  padding: 1.5rem;
  min-height: 190px;
}

.who-cell-body p {
  font-size: 15px;
  line-height: 1.8;
  margin: 0;
  text-align: left;
}

@media (max-width: 640px) {
  .who-grid {
    grid-template-columns: 1fr;
  }

  .who-cell {
    border-top: none;
    border-left: 4px solid var(--color-accent);
    padding-left: 1rem;
  }
}
</style>
