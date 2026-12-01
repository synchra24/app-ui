# Font assets

Internal Synchra24 distribution. Preserve the font files' original metadata and
licensing notices when redistributing this library outside the project.

- Web body: Google Sans Text (400, 500, 700), the same family configured in
  `app/layout.tsx` and `app/globals.css`.
- Web headings: Golos Text (500, 600, 700), from the same Google Fonts stylesheet
  as the cabinet. The source stylesheet is retained in `assets/web-fonts.css`;
  each WOFF2 filename identifies its pinned fonts.gstatic.com asset.
- Mobile body: GoogleSans Regular/Medium/Bold from
  `mobile_frontend/src/assets/fonts/`.
- Mobile Typography: Google Sans Regular for every variant, Bold/Medium for
  the matching flags. Only the explicit `title` flag uses Manrope ExtraBold,
  exactly as native Typography; headings are not globally switched to Manrope.

Native WOFF2 subsets are generated with `web-front-end/scripts/prepare-service-ui-fonts.py`
in the Synchra24 source workspace (the preparation tool reads the native font originals).
All library font faces use private family names to avoid replacing cabinet fonts.
No font request is made to Google Fonts by a running service. Ordinary builds
use checked-in assets and do not need network access or Python font tooling.
