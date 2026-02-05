# NJ Design Studio - Architect Portfolio & Client Platform

A modern, professional website for NJ Design Studio - empowering independent architects to establish a strong online presence and connect seamlessly with prospective clients. Built with cutting-edge web technologies for optimal performance and user experience.

## 🎯 About

NJ Design Studio is a digital platform designed specifically for independent architect contractors to showcase their work, build credibility, and manage client relationships in the digital age. This website serves as a comprehensive solution for architects who want to:

- **Establish Professional Presence** - Create a compelling digital identity in the competitive architecture market
- **Connect with Clients** - Enable prospective clients to easily reach out with project inquiries
- **Showcase Expertise** - Display portfolio, share insights, and demonstrate architectural capabilities
- **Manage Inquiries** - Efficiently track and respond to client communications

## ✨ Features

### For Prospective Clients
- 📞 **Easy Contact System** - Streamlined inquiry form for project consultations
- 🖼️ **Portfolio Gallery** - Browse architectural projects and design work
- 📖 **Blog & Insights** - Read about design philosophy and industry trends
- 📱 **Mobile-Friendly** - Access the site seamlessly from any device

### For the Architect (Admin)
- 🔐 **Secure Admin Dashboard** - Manage content and view inquiries
- 📊 **Client Inquiry Management** - Track all client communications in one place
- ✍️ **Content Management** - Update portfolio, blog posts, and services
- 💼 **Premium Services** - Highlight specialized architectural offerings

## 🚀 Tech Stack

- **Frontend Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui components
- **Authentication:** Clerk (Admin access)
- **Database:** MongoDB
- **ORM:** Prisma
- **UI Library:** Radix UI
- **Notifications:** React Toastify

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/Anu8hav/NJ-Design-Studio.git
cd NJ-Design-Studio

# Install dependencies
npm install

# Set up environment variables
# Create a .env file in the root directory with:
# DATABASE_URL=your_mongodb_connection_string
# NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
# CLERK_SECRET_KEY=your_clerk_secret_key

# Generate Prisma client
npx prisma generate

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site in your browser.

## 🛠️ Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 📁 Project Structure

```
NJ-Design-Studio/
├── src/
│   ├── app/              # Next.js app router pages
│   │   ├── (Auth)/       # Authentication pages
│   │   ├── admin/        # Admin dashboard
│   │   ├── api/          # API routes
│   │   ├── blog/         # Blog section
│   │   ├── contact/      # Contact page
│   │   └── pro/          # Premium services
│   ├── components/       # Reusable React components
│   │   ├── Navbar/       # Navigation component
│   │   ├── header/       # Header section
│   │   ├── footer/       # Footer section
│   │   ├── slider/       # Image slider
│   │   ├── contactus/    # Contact form
│   │   └── ui/           # shadcn/ui components
│   ├── lib/              # Utility functions
│   └── utils/            # Database utilities
├── prisma/
│   └── schema.prisma     # Database schema
├── public/               # Static assets
└── package.json          # Dependencies

```

## 🗄️ Database Schema

The application uses MongoDB with Prisma ORM. The main model includes:

- **User**: Stores client inquiry information (name, email, phone, message, company)

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

This Next.js app can be deployed to any platform that supports Node.js applications.

## 🔒 Environment Variables

Required environment variables:

```env
DATABASE_URL=              # MongoDB connection string
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=  # Clerk public key
CLERK_SECRET_KEY=          # Clerk secret key
```

## 🤝 Contributing

This is a portfolio project for NJ Design Studio. For inquiries or collaboration, please reach out through the contact form on the website.

## 📄 License

© 2026 NJ Design Studio. All rights reserved.

## 🎨 Design Philosophy

Built with the architect's workflow in mind, this platform bridges the gap between traditional architectural practice and modern digital client engagement. Every feature is designed to help independent contractors compete effectively in the digital marketplace while maintaining their professional independence.

---

**Built with ❤️ for architects who dare to dream big and build bigger.**
