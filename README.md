# A. Charukesh - Data Science Portfolio

A professional portfolio website showcasing my work as an aspiring Data Analyst and Data Science student.

## Tech Stack

- **React 19** - Modern UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **React Router DOM** - Client-side routing

## Features

- Dark/light theme toggle
- Smooth scrolling navigation
- Responsive design for all screen sizes
- Animated page transitions
- Project showcase with GitHub links
- Contact form integration
- SEO-optimized metadata

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173
```

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Deployment

This project is configured for easy deployment to Vercel:

1. Create a new GitHub repository
2. Push this project: `git push origin main`
3. Import the project in Vercel
4. Vercel will automatically detect the Vite configuration

Or deploy manually:

```bash
# Preview production build locally
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Footer.jsx      # Website footer with social links
│   └── Navbar.jsx      # Navigation header
├── sections/
│   ├── About.jsx       # About me section
│   ├── Contact.jsx     # Contact form and info
│   ├── Education.jsx   # Education timeline
│   ├── Experience.jsx  # Internship experience
│   ├── Hero.jsx        # Hero section
│   ├── Leadership.jsx  # Leadership roles & achievements
│   └── Skills.jsx      # Technical skills showcase
├── App.jsx             # Main application layout
└── main.jsx            # Entry point
```

## Deployment Instructions

For Vercel deployment:

1. Create a new GitHub repository
2. Push this project: `git push origin main`
3. Go to [Vercel Dashboard](https://vercel.com/dashboard)
4. Click "New Project"
5. Import your GitHub repository
6. Vercel will auto-detect settings and deploy

The site will be available at `https://<project-name>.vercel.app`

## License

Personal portfolio - all rights reserved.

---
🤖 Generated with [Claude Code](https://claude.com/claude-code)