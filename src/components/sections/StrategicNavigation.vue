<template>
  <section class="strategic section" style="background-color: var(--color-surface);">
    <div class="container">
      <p class="eyebrow">CAREER STRATEGY COACHING</p>
      <h2>For people whose work<br>has outgrown their role.</h2>
      <div class="strategic-content">
        <div class="strategic-text">
          <p>
            You've done the work. You have the results, the institutional knowledge, and the judgment that comes from navigating places that weren't built with you in mind. The usual path to the next level assumes a map you were never given.
          </p>
          <p>
            Kayla's approach is strategic. The work starts with an honest look at where you are, what's in the way, and which moves will get you what you want in the next six months.
          </p>
          <p>
            Working harder rarely fixes this. What helps is understanding how the system works and positioning yourself to move within it, or beyond it, on purpose.
          </p>
          <p>Clients in this work have:</p>
          <ul>
            <li>Stepped into C-suite and VP-level roles in new industries</li>
            <li>Doubled and tripled their earning potential</li>
            <li>Built strong, strategic networks that create real opportunity</li>
            <li>Handled complex environments with clarity and authority</li>
            <li>Defined and moved toward a more meaningful next chapter</li>
          </ul>
          <p>This work is personal. It's part strategy, part accountability, and part partnership: someone in your corner who understands the landscape and will be both supportive and direct when it matters.</p>
        </div>
        <div class="strategic-grid">
          <div class="strategic-item">
            <h4>Career transitions</h4>
            <p>Moving into a new role, industry, or level of leadership with a plan.</p>
          </div>
          <div class="strategic-item">
            <h4>Compensation strategy</h4>
            <p>Matching your pay to your impact, including the negotiation most people avoid.</p>
          </div>
          <div class="strategic-item">
            <h4>Leadership identity</h4>
            <p>Showing up with clarity and authority in places that weren't designed for you.</p>
          </div>
          <div class="strategic-item">
            <h4>Positioning and networking</h4>
            <p>Building the relationships and visibility that move careers forward.</p>
          </div>
          <div class="strategic-item strategic-item--wide">
            <h4>Deciding what's next</h4>
            <p>Getting clear on what you want, then making the moves with structure, accountability, and support.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.strategic {
  background-color: var(--color-surface);
}

.strategic-content {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: 48px;
  margin-top: 3rem;
}

.strategic-text {
  max-width: 720px;
}

.strategic-text ul {
  list-style: none;
  padding: 0;
}

.strategic-text li {
  margin-bottom: 0.5rem;
  padding-left: 1rem;
  position: relative;
}

.strategic-text li::before {
  content: '→';
  position: absolute;
  left: 0;
  color: var(--color-accent);
}

.strategic-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
}

.strategic-item {
  padding: 1.15rem 1.25rem 1.25rem;
  border: 1px solid rgba(28, 28, 26, 0.08);
  border-radius: 20px;
  background-color: #ffffff;
  box-shadow: 0 10px 24px rgba(16, 16, 16, 0.04);
  transition: transform 180ms ease, box-shadow 180ms ease;
}

.strategic-item:hover {
  transform: translateY(-1px);
  box-shadow: 0 16px 36px rgba(16, 16, 16, 0.06);
}

.strategic-item h4 {
  font-size: 1.05rem;
  margin: 0 0 0.45rem 0;
  line-height: 1.25;
  color: var(--color-text);
}

.strategic-item p {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.75;
  color: var(--color-muted);
  text-align: left;
}

@media (max-width: 640px) {
  .strategic-content {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .strategic-grid {
    grid-template-columns: 1fr;
  }
}
</style>
