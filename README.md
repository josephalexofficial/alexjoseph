# Alex Joseph - Personal Portfolio Website

A modern, responsive personal portfolio website built with React, Vite, and TailwindCSS.

## Features

- **Modern Design**: Clean, minimal, and professional UI/UX
- **Responsive**: Fully responsive design that works on all devices
- **Interactive Navigation**: Mobile-friendly hamburger menu
- **Typewriter Effect**: Dynamic text animation on the home page
- **Multiple Pages**: Home, About, Skills, Projects, and Contact sections
- **Contact Form**: Functional contact form with validation
- **Fast Performance**: Built with Vite for optimal development and build performance

## Technologies Used

- **React 19** - Frontend framework
- **Vite** - Build tool and development server
- **TailwindCSS** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **JavaScript (ES6+)** - Programming language

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd alexjoseph1
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   └── Navbar.jsx          # Navigation component
├── pages/
│   ├── Home.jsx            # Home page with typewriter effect
│   ├── About.jsx           # About page
│   ├── Skills.jsx          # Skills showcase
│   ├── Projects.jsx        # Projects portfolio
│   └── Contact.jsx         # Contact form
├── App.jsx                 # Main app component with routing
├── main.jsx               # Entry point
└── index.css              # Tailwind CSS imports
```

## Customization

### Colors
The primary color scheme uses `#0056d2` (blue) as the main theme color. You can customize this in:
- `tailwind.config.js` - Update the `primary` color in the theme extension
- Individual components - Update className colors as needed

### Content
- Update personal information in each page component
- Replace placeholder images in the Projects section
- Modify contact information in the Contact page
- Customize the typewriter effect texts in `Home.jsx`

## Deployment

This project can be deployed to any static hosting service like:
- Netlify
- Vercel
- GitHub Pages
- AWS S3

Simply run `npm run build` and upload the `dist` folder to your hosting provider.

## License

This project is open source and available under the [MIT License](LICENSE).
