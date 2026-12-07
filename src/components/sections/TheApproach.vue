<template>
  <section class="approach section">
    <div class="container">
      <div class="approach-grid">
        <div class="approach-left">
          <h2>Research,<br>used where<br>it helps.</h2>
        </div>
        <div class="approach-right">
          <p>
            Most leadership coaching starts with a model and fits people into it. Kayla starts with what's going on for you, and brings in research when it's useful.
          </p>
          <p>
            Behavioral science and neuroscience have decades of findings on how people make decisions under pressure, how motivation drops and recovers, and how habits form and break. Very little of it reaches the rooms where leadership decisions get made. Kayla translates it into things you can try this week, without a PhD or a six-month rollout.
          </p>
          <p>
            Kayla has studied this material for over fifteen years, and has spent about as long building organizations and managing people through uncertainty. Her clients get both.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.approach-grid {
  display: grid;
  grid-template-columns: 2fr 3fr;
  gap: 48px;
  align-items: start;
}

.approach-left {
  border-top: 4px solid var(--color-accent);
  padding-top: 2rem;
}

.approach-right p {
  margin-bottom: 1.5rem;
}

@media (max-width: 640px) {
  .approach-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .approach-left {
    border-top: none;
    border-left: 4px solid var(--color-accent);
    padding-left: 1rem;
    padding-top: 0;
  }
}
</style>
