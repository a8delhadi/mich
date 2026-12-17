# Abdelhadi HADDADI — Portfolio

Next.js 14 and Tailwind CSS, in English and Spanish: home, projects with a case study each, services and a blog.

## Run it

```bash
npm install
npm run dev
```

## Change the content

| What | Where |
| --- | --- |
| Name, links, email, CV, interface texts | `src/content/site.ts` |
| Projects and case studies | `src/content/projects.ts` |
| Screenshots and logo of a project | `public/work/<slug>/` (`cover.webp`, `logo.webp`, `1.webp`…) |
| Social card of a project | `public/projects/<slug>.jpg` |
| Photo | `public/avatar.png` |
| Blog articles | Markdown files in `posts/`, with `title`, `description` and `date` |

## Deploy

Set `NEXT_PUBLIC_SITE_URL` to the public address.

The contact form opens the visitor's mail app. To send from the page instead, set
`NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`.

## Credits

Started from the open-source portfolio by [David Quintanilla](https://github.com/davidquintr/portfolio),
MIT licensed (see `LICENSE`). The design follows the look of his current site, [davidquintr.com](https://davidquintr.com/),
rewritten here from scratch.
