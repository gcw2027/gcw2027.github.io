# Local development and release policy

- Make changes locally only. Never run git push, publish.sh, gh repo create, remote edits or deployment commands unless the user explicitly authorizes publication in that turn.
- Keep English content and shared settings in config.js, Chinese content in config-zh.js, and rendering in site.js. Maintain both languages.
- Keep the website static and dependency-free, with relative asset paths compatible with GitHub Pages project URLs.
- Preserve direct file:// preview and optional localhost preview. Test changed pages and mobile layout locally. Do not add mandatory external dependencies.
- Do not insert fabricated event information, credentials, unpublished personal data or unapproved institutional logos.
- Tell the user what changed and how to preview it; publication is a separate manual step.
