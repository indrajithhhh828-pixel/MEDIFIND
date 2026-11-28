# ✚ MediFind – Medicine & Pharmacy Finder

A simple front-end web app to search medicines, compare sample generic prices and browse a sample pharmacy directory with stock status. Built with plain **HTML, CSS and JavaScript** – no build step, no dependencies.

> ⚠ **Demo only.** All medicines, prices, pharmacies, phone numbers and stock statuses are sample data, not live pharmacy information. Always confirm with a qualified pharmacist before changing any medicine.

## Features
- Live search with autocomplete (brand, ingredient or category)
- Category filter and reset
- Brand vs. generic price comparison with % savings
- Pharmacy directory with stock filter (In stock / Low / Out of stock)
- Click-to-call links, responsive layout, reduced-motion support

## Project structure
```
medifind/
├── index.html
├── css/style.css
├── js/
│   ├── data.js     # sample medicines & pharmacies
│   └── app.js      # search, filtering, rendering
├── README.md
├── LICENSE
└── .gitignore
```

## Run locally
Open `index.html` in any browser, or serve the folder:
```bash
python -m http.server 8000
```
Then visit http://localhost:8000

## Deploy with GitHub Pages
1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Under *Build and deployment*, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

## Customize the data
Edit `js/data.js` to add medicines and pharmacies. Each pharmacy's `stock` object is keyed by the medicine `id`.

## License
MIT – see [LICENSE](LICENSE).
