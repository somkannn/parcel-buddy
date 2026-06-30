# ParcelBuddy 📦

A modern web application for fast and reliable parcel delivery to university dormitories. Built for students, by students.

## Features

✨ **Key Features:**
- **Lightning Fast**: 2-hour delivery guarantee
- **Direct to Room**: Your packages come straight to your dorm
- **Real-time Tracking**: Track your package in real-time
- **Easy Ordering**: Simple and intuitive order form
- **Affordable**: Competitive pricing starting at $1.50
- **24/7 Support**: Always available when you need us

## Tech Stack

- **Frontend**: React 18.2.0
- **Styling**: Tailwind CSS 3.3.2
- **Build Tool**: Vite 4.3.9
- **Icons**: Lucide React 0.263.1
- **Package Manager**: npm or yarn

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/parcel-buddy.git
cd parcel-buddy
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

This creates a `dist` folder with optimized production build.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
parcel-buddy/
├── src/
│   ├── pages/
│   │   ├── Home.jsx           # Landing page
│   │   ├── HowItWorks.jsx      # How it works & FAQ
│   │   ├── Order.jsx           # Order form
│   │   ├── Tracking.jsx        # Package tracking
│   │   └── About.jsx           # About company
│   ├── App.jsx                 # Main app component with navigation
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles
├── index.html                  # HTML template
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
├── package.json                # Dependencies and scripts
└── README.md                   # This file
```

## Pages

- **Home**: Landing page with hero section and features
- **How It Works**: Step-by-step guide and FAQs
- **Order Now**: Order form to place delivery requests
- **Track**: Real-time package tracking with example IDs
- **About**: Company information and team

## Testing the App

### Try these tracking IDs:
- `PB001` - Delivered ✅
- `PB002` - On The Way 🚴
- `PB003` - Pending Pickup 📦

## Deploying to GitHub Pages

### 1. Update package.json
```json
{
  "homepage": "https://yourusername.github.io/parcel-buddy"
}
```

### 2. Install gh-pages
```bash
npm install --save-dev gh-pages
```

### 3. Add deploy scripts to package.json
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

### 4. Deploy
```bash
npm run deploy
```

### 5. Configure GitHub Pages
- Go to repository Settings
- Under "Pages", select "Deploy from a branch"
- Set branch to `gh-pages`
- Set folder to `/(root)`

Your site will be live at `https://yourusername.github.io/parcel-buddy`

## Deploying to Vercel (Recommended)

1. Push your repository to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Vercel automatically detects Vite
5. Click Deploy

Your site will be live instantly with automatic deployments on every push!

## Deploying to Netlify

1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Click Deploy

## Future Enhancements

- [ ] User authentication and accounts
- [ ] Payment gateway integration
- [ ] Delivery partner app
- [ ] SMS/Email notifications
- [ ] Rating and review system
- [ ] Discount codes and promotions
- [ ] Subscription plans
- [ ] Mobile app (React Native)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this for your project!

## Contact & Support

- Email: hello@parcelbuddy.com
- Website: www.parcelbuddy.com
- GitHub Issues: Report bugs and request features

---

Built with ❤️ for university students everywhere.

**Happy delivering!** 📦🚴
