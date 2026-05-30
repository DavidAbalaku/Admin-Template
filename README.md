# Rence Material - Admin Dashboard Template

A professional, high-performance, and responsive Admin Dashboard template built with the **Rence Material UI** framework and Vanilla JavaScript.

![Admin Dashboard Preview](https://via.placeholder.com/1200x600/0f172a/ffffff?text=Rence+Material+Admin+Dashboard)

## 🚀 Key Features

-   **Material Design 3 Aesthetic**: Built strictly following Material Design 3 guidelines for a premium, Google-grade look.
-   **Fully Responsive**: Seamless performance across Mobile, Tablet, and Desktop devices.
-   **Sticky Navigation**: Sticky top navbar and scrollable sidebar for consistent navigation.
-   **Interactive Recent Activities**: Functional search/filter system for activity logs and interactive action buttons for row-level management.
-   **Premium Design Tokens**: Muted navy sidebar, modern typography (Outfit), and soft-tone status badges.
-   **Overscroll Protection**: Disabled "rubber-banding" on Edge/Chrome for a more stable, app-like feel.
-   **Lean & Fast**: No heavy dependencies; relies on Bootstrap 5 and the lightweight Rence Material core.

## 🛠️ Tech Stack

-   **Core Framework**: [Rence Material UI](https://github.com/davidabalaku/material) (Material Design 3 Adaptation of Bootstrap 5)
-   **Layout**: HTML5 & CSS3 (Flexbox/Grid)
-   **Styling**: Vanilla CSS with custom design tokens
-   **Icons**: Google Material Icons
-   **Fonts**: Outfit & Roboto
-   **Logic**: Vanilla JavaScript

## 📁 File Structure

```
├── index.html   # Main Dashboard Structure
├── style.css    # Custom design tokens & layout overrides
├── main.js     # Sidebar toggle & interactive activity logic
└── README.md    # Documentation
```

## 🚀 Getting Started

1.  **Clone the project**:
    ```bash
    git clone https://github.com/your-repo/admin-template.git
    ```
2.  **Open in Browser**: Simply open `index.html` in any modern web browser (Edge, Chrome, Safari, Firefox).
3.  **Deployment**: This is a static template; it can be hosted on GitHub Pages, Vercel, or Netlify with zero configuration.

## 🎨 Customization

### Colors
You can easily change the primary color scheme by modifying the CSS variables in the `:root` section of `style.css`:
```css
:root {
    --sidebar-bg: #0f172a;    /* Sidebar Color */
    --accent-blue: #3b82f6;   /* Primary Action Color */
    --bg-light: #f1f5f9;      /* Page Background */
}
```

### Sidebar Menu
To add new menu items, simply duplicate an `<li>` item in `index.html` and update the Material Icon name.

## 📄 License

This template is open-source and free to used for personal and commercial projects.

---
Built with ❤️ using **Rence Material UI**.
