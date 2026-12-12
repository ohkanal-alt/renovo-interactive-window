<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- All user-facing copy lives in src/lib/i18n.tsx dictionaries (pt/en/ar/he); pages read it via useI18n so every language stays in sync, and ar/he switch the page to right-to-left.
- Legal document routes share PolicyPage and read the supplied original-language documents through each i18n dictionary; explicit article language/direction preserves the source legal text without unofficial translations.
- Renovo shows one folio side (front, then back) at a time below 1024px, turned by the toolbar buttons or a horizontal swipe, collapses nonbreaking spacing for readable wrapping, and keeps touch-sized navigation and close controls in a bottom-sticky toolbar; opening and folio changes return focus and scroll to the book start on small screens.
- Renovo renders its localized signature as a separate, end-aligned paragraph on the final folio only; layout spacing must not be encoded as whitespace in dictionary copy.
- Emphasized words in dictionary copy are written as *asterisks* and rendered through RichText from src/lib/i18n.tsx, so italics carry across every language instead of being hardcoded in components.
- Browser-tab titles and search summaries come from the i18n dictionary's meta section for each page, applied with usePageMeta; the language is mirrored into the adp-lang cookie and a pre-paint script reads it so the chosen language shows on first load instead of flashing Portuguese.
- Links that open an external site play the shared click sound through playClickSound from src/lib/click-sound.ts; keep that audio and the book open/page-turn sounds (playSound) in the module (served from public/, not a CDN pointer, so the Worker build has it) instead of duplicating it per page.
- The Aplicativo store link starts its departure delay after playClickSound settles, so first-load audio fetching cannot consume the playback window; preserve timer cleanup on unmount.
- Preload the book-opening audio on Renovo mount without playing it; playback must remain in the opening gesture to avoid first-click fetch latency and respect browser permissions.
