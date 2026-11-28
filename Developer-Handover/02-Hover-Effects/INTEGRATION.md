# Desktop hover

Use hover.css as V20 visual reference. Generated CSS module class fragments describe the saved DOM, not necessarily the actual source. Map to production components/local styles. Scope broad a/button rules to intended UI; do not affect admin, auth, forms or unrelated components.

Desktop >=701px with fine pointer and hover capability. Normal state is unchanged.
- Headline/link: green #075449, 160ms.
- Images: scale 1.05, 450ms; clip inside existing image wrapper.
- Main carousel headline remains WHITE even on hover; feature and card headline becomes green.
- Logo brightness/saturation: 180ms. Footer links gold #f0d58e. Existing control hover styles as supplied.
- Keep keyboard focus visible; honor reduced motion and touch. No changes to dimensions, card layout, main carousel playback or navigation functionality.
