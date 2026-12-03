# Ujwal Dwivedi — Portfolio

A responsive, single-page personal portfolio built with plain HTML, CSS, and JavaScript.

## Run locally
Open `index.html` in a browser, or run a local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy to Vercel
1. Create a new GitHub repository and upload the contents of this folder.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Keep Framework Preset as **Other**. No build command is required; the project is static.
4. Set the output directory to `.` if Vercel asks.
5. Deploy. `vercel.json` enables clean URLs.

## Personalization notes
- The GitHub contribution image is loaded from `ghchart.rshah.org` for `UjwalDwivedi`.
- The chart is third-party and may occasionally fail; the page includes a fallback message and a link to GitHub.
- The Counsel.AI and A-Mazing visuals are custom illustrative SVGs, not screenshots of the actual apps.
- Update project descriptions, social links, or assets directly in `index.html` and `assets/`.
