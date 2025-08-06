# ML Engineer Portfolio

A modern, responsive portfolio website built with React and JSX, showcasing expertise in Machine Learning, Deep Learning, Transformers, and AI technologies.

## 🚀 Features

- **Modern Design**: Beautiful gradient backgrounds and smooth animations
- **Responsive**: Works perfectly on desktop, tablet, and mobile devices
- **Interactive**: Smooth page transitions and hover effects
- **Professional**: Showcases ML/AI expertise with detailed skills and projects
- **Contact Form**: Functional contact form for potential collaborations

## 🛠️ Technologies Used

- **Frontend**: React 18, JSX, Vite
- **Styling**: CSS3 with modern gradients and animations
- **Animations**: Framer Motion for smooth transitions
- **Icons**: Lucide React for beautiful icons
- **Routing**: React Router DOM for navigation

## 📋 Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

## 🚀 Installation & Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd Personal_protfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the portfolio

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation component
│   ├── Home.jsx            # Hero section and landing page
│   ├── About.jsx           # About page with experience
│   ├── Skills.jsx          # Skills showcase with progress bars
│   ├── Projects.jsx        # Projects with filtering
│   └── Contact.jsx         # Contact form and information
├── App.jsx                 # Main app component with routing
├── main.jsx               # React entry point
└── index.css              # Global styles
```

## 🎨 Customization

### Personal Information

Update the following files to customize your portfolio:

- **Personal Details**: Edit `src/components/Home.jsx` for hero section
- **Skills**: Modify `src/components/Skills.jsx` to reflect your expertise
- **Projects**: Update `src/components/Projects.jsx` with your projects
- **Experience**: Edit `src/components/About.jsx` for your background
- **Contact**: Update `src/components/Contact.jsx` with your contact info

### Styling

- Modify `src/index.css` for global styles
- Update color schemes in the CSS variables
- Customize animations in component files

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts to deploy

### Deploy to Netlify

1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure build settings if needed

## 📱 Responsive Design

The portfolio is fully responsive and optimized for:

- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🎯 Key Sections

1. **Home**: Hero section with skills preview and quick stats
2. **About**: Professional background and experience timeline
3. **Skills**: Detailed skills with progress bars and categories
4. **Projects**: Filterable project showcase with images and links
5. **Contact**: Contact form and professional information

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

---

**Built with ❤️ using React and modern web technologies**
