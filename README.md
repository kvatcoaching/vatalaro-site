# vatalarocoaching.com

The website for Vatalaro Coaching. Pushing to the `main` branch rebuilds and publishes the site automatically (see the **Actions** tab on GitHub).

## Where to change things

| To change...                          | Edit this file                                  |
| ------------------------------------- | ----------------------------------------------- |
| Homepage top section                  | `src/components/sections/HomeHero.vue`          |
| Other homepage sections               | the other files in `src/components/sections/`   |
| About page                            | `src/components/AboutPage.vue`                  |
| 1:1 coaching page ("Work With Me")    | `src/components/ExecutiveCoaching.vue`          |
| Organizations page                    | `src/components/ForTeamsPage.vue`               |
| Speaking page                         | `src/components/SpeakingPage.vue`               |
| Contact page                          | `src/components/ContactPage.vue`                |
| Menu and header button                | `src/components/AppHeader.vue`                  |
| Footer                                | `src/components/AppFooter.vue`                  |
| Colors, fonts, spacing                | `src/assets/styles.css`                         |
| Photos                                | `public/images/`                                |

Only change the words between the tags (for example the text inside `<p>...</p>`). Leave everything inside `< >` as it is.

## Search engine settings

- **Page title and description** for each page: the `usePageHead({ ... })` block at the bottom of each page file.
- **Sitemap:** `public/sitemap.xml`. Add a line when you add a page.
- **Structured data** (name, job title, profile links): the `jsonLd` block in `src/components/HomePage.vue`.

## Running it on your own computer (optional)

```
npm install
npm run dev
```

## Old files

`archive/` holds pages and images from earlier versions of the site that are not currently used. They are not published.
