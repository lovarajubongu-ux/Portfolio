# B. Lova Raju — Portfolio

A responsive, dark neon portfolio built with HTML, CSS, and vanilla JavaScript. It presents B. Lova Raju's education, skills, project concepts, career objective, contact links, profile photograph, and supplied PDF resume.

## Project structure

```text
Portfolio/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── images/
│   └── profile.png
│
├── resume/
│   └── resume.pdf
│
├── .github/
│   └── workflows/
│       └── static.yml
│
└── README.md
```

## Technologies

- HTML5
- CSS3 (responsive layouts, glass-style cards, and reduced-motion support)
- Vanilla JavaScript (navigation, theme toggle, scroll reveals, title typing, particles, and contact form validation)

No frontend framework or package installation is required.

## Run in VS Code

1. Open the repository root (`Portfolio`) in VS Code.
2. Open `index.html` in a browser. You can also use the VS Code Live Server extension if it is already installed.
3. The portfolio is static; no server or build step is needed.
4. To view it on a phone or another computer, publish this folder to a static web host and open its URL on that device. For testing on your own Wi-Fi, use a local web server configured to accept connections from your network, then open the computer's local network address on the phone. The layout stacks into a single column on tablet and phone widths.

## GitHub Pages

The workflow in `.github/workflows/static.yml` deploys the repository root when changes are pushed to `main`, or when manually started from the GitHub Actions tab. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

## Personalizing the site

- **Profile photo:** Replace `images/profile.png` with your own image using the same filename, or update the image path and alt text in `index.html`.
- **Resume:** Replace `resume/resume.pdf` with the latest PDF resume. The page links directly to this file.
- **Editable resume:** Only a PDF was supplied for this project. An editable DOCX is not included; add it to `resume/` and create a download link in the Hero and Resume sections if you want to offer it.
- **Personal details:** Update the summary, education, skills, contact links, title strings, and footer directly in `index.html` and `js/script.js`.
- **Privacy:** To hide the email or phone contact card, change `emailVisible` or `phoneVisible` to `false` near the top of the contact settings in `js/script.js`. Also remove or update any public contact details in `index.html` as needed.
- **Projects:** Edit the project cards and their repository links in `index.html`. The current project cards intentionally describe planned scope and concepts rather than unverified completed features.

## Contact form behavior

The form validates entries in the browser and prepares an email draft using the visitor's default email app. It does not send or store messages because no backend or email service is configured.
