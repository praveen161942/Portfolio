# Interactive Developer Portfolio - Praveen P

A modern, high-performance, and visually stunning personal developer portfolio website for **Praveen P** (**Full Stack Developer & ML Engineer**).

Built with Vanilla HTML5, CSS3 Glassmorphism design system, and modern JavaScript ES6+.

---

## 📁 Directory Structure

Following the modular structure specified in your reference layout:

```
Portfolio/
├── index.html            # Main HTML layout frame & SEO setup
├── styles.css            # Custom CSS Design System (Glassmorphic dark theme, animations)
├── app.js                # Core JS app engine (Particle background, typewriter, filter, modal popups)
├── README.md             # Project documentation & user guide
├── images/
│   └── profile.jpg       # Extracted user profile picture
├── certificates/
│   └── README.md         # Instructions for uploading certificate PDFs/images
├── projects/
│   └── projects_data.json# Detailed metadata for project modals
└── sections/
    ├── hero.html         # Hero banner section component
    ├── about.html        # About & professional summary component
    ├── skills.html       # Skills grid component
    ├── experience.html   # Timeline for experience & research presentations
    ├── projects.html     # Projects grid with category filters
    ├── certifications.html# Certifications display grid
    └── contact.html      # Contact cards & interactive form
```

---

## ⚡ Features & Interactivity

1. **Interactive Background**: Custom HTML5 Canvas rendering glowing node networks that dynamically react to mouse cursor movements.
2. **Typewriter Effect**: Cycling job roles (*Full Stack Developer & ML Engineer*, *Spring Boot & REST API Specialist*, *AI, Deep Learning & Computer Vision*, *TensorFlow, PyTorch & YOLOv8 Engine*).
3. **Dynamic Category Filtering**:
   - Filter projects by *Java & Spring Boot*, *AI & Vision*, or *Automation & Integration*.
   - Filter career timeline by *Industry Internships* or *Conference Presentations*.
4. **Rich Project Modals**: Clicking any project opens a popup modal with architecture overviews, technology tags, and key engineering metrics.
5. **Contact Actions & Toasts**: Instant copy-to-clipboard for Email and Phone numbers with floating toast alerts.

---

## 🚀 How to Run & Preview

### Method 1: Local HTTP Server (Recommended)
Using Python built-in HTTP server:
```bash
python -m http.server 8080
```
Then open your browser and navigate to `http://localhost:8080`.

### Method 2: Direct Browser Opening
Simply double-click `index.html` to open it in Chrome, Edge, Firefox, or Safari!

---

## 🎓 Adding Your Certificates

1. Copy your certificate PDFs or images (e.g. `nptel_java.pdf`) into the `certificates/` directory.
2. Open `sections/certifications.html` and update the view links:
   ```html
   <a href="certificates/nptel_java.pdf" target="_blank" class="btn btn-secondary btn-sm">
       <i class="fa-solid fa-file-pdf"></i> View Certificate
   </a>
   ```

---

## 📬 Contact & Links
- **GitHub**: [github.com/praveen161942](https://github.com/praveen161942)
- **LinkedIn**: [linkedin.com/in/praveen-p-a309a3257](https://linkedin.com/in/praveen-p-a309a3257)
- **Email**: [praveen161942@gmail.com](mailto:praveen161942@gmail.com)
- **Phone**: +91 6374383590
