# 🌟 Kirubel Tewodros - Personal Portfolio Website

A modern, responsive personal portfolio website for Kirubel Tewodros featuring an AI-powered chatbot assistant. Built with Next.js 15, TypeScript, and Tailwind CSS, showcasing full-stack development skills and projects.

## ✨ Features

### 🎨 Core Portfolio Features
- **Hero Section**: Eye-catching landing area with call-to-action buttons
- **About Section**: Personal information and background
- **Skills Showcase**: Categorized display of technical skills and technologies
- **Projects Gallery**: Featured projects with filtering and detailed information
- **Contact Section**: Professional contact information and resume download

### 🤖 AI Chatbot Assistant
- **Floating Chat Interface**: Modern, minimizable chat widget
- **AI-Powered Responses**: Intelligent conversation about portfolio content
- **Quick Actions**: Pre-defined questions for common inquiries
- **Real-time Typing Indicators**: Smooth user experience
- **Responsive Design**: Works seamlessly on all devices

### 🎯 Advanced Features
- **Dark/Light Theme Toggle**: System-based theme switching
- **Smooth Scrolling Navigation**: Single-page application with active section tracking
- **Mobile-Responsive Design**: Optimized for all screen sizes
- **Micro-interactions**: Subtle animations and hover effects
- **Professional UI**: Built with shadcn/ui components

## 🛠️ Technology Stack

### Frontend
- **⚡ Next.js 15** - React framework with App Router
- **📘 TypeScript 5** - Type-safe development
- **🎨 Tailwind CSS 4** - Utility-first styling
- **🧩 shadcn/ui** - High-quality UI components
- **🌈 Framer Motion** - Smooth animations
- **🎨 Next Themes** - Dark/light mode support

### Backend & AI
- **🤖 Z-AI SDK** - AI chatbot functionality
- **🔐 Next.js API Routes** - Backend API endpoints
- **📡 Fetch API** - HTTP client for API calls

### Development Tools
- **📊 ESLint** - Code quality and linting
- **🔥 Nodemon** - Auto-restart development server
- **🎯 Hot Module Replacement** - Fast development workflow

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd portfolio-website

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

### Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── chat/           # AI chatbot API endpoint
│   ├── layout.tsx          # Root layout with theme provider
│   └── page.tsx            # Main portfolio page
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── AIChatbot.tsx       # AI chatbot widget
│   └── ThemeProvider.tsx   # Theme context provider
└── lib/
    └── utils.ts            # Utility functions
```

## 🤖 AI Chatbot Features

The integrated AI chatbot provides:

- **Portfolio Information**: Answers questions about skills, projects, and experience
- **Professional Responses**: Context-aware responses about the developer
- **Fallback Handling**: Graceful error handling when AI service is unavailable
- **User-Friendly Interface**: Modern chat UI with typing indicators

### API Endpoint

The chatbot uses `/api/chat` endpoint which:
- Integrates with Z-AI SDK for intelligent responses
- Includes comprehensive portfolio context
- Provides fallback responses for errors
- Handles request validation and error cases

## 🎨 Customization

### Personal Information
Update the portfolio content in `src/app/page.tsx`:
- Personal details and bio
- Skills and technologies
- Project information
- Contact details

### AI Chatbot Context
Modify the AI assistant's knowledge base in `src/app/api/chat/route.ts`:
- Update portfolio context
- Customize response behavior
- Add new conversation topics

### Styling
- Tailwind CSS classes for responsive design
- shadcn/ui components for consistent UI
- Custom animations with Framer Motion
- Theme variables for dark/light mode

## 🔧 Configuration

### Environment Variables
No environment variables required for basic functionality. For production:
- Configure Z-AI SDK settings if needed
- Add analytics or tracking codes
- Set up custom domain and deployment

### Deployment
The application is ready for deployment on:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Docker containers**

## 📱 Responsive Design

- **Mobile-First**: Optimized for mobile devices
- **Tablet Support**: Adaptive layouts for tablets
- **Desktop Experience**: Enhanced features on larger screens
- **Touch-Friendly**: Optimized for touch interactions

## 🎯 Best Practices

- **Accessibility**: Semantic HTML and ARIA support
- **Performance**: Optimized images and lazy loading
- **SEO**: Meta tags and structured data
- **Type Safety**: Full TypeScript implementation
- **Code Quality**: ESLint configuration and best practices

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🚀 Future Enhancements

- [ ] Blog integration
- [ ] Project filtering and search
- [ ] Contact form functionality
- [ ] Social media integration
- [ ] Analytics dashboard
- [ ] Multi-language support

---

Built with ❤️ using modern web technologies and AI-powered development tools.