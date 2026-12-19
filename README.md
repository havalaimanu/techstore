# TechStore – Electronics E-Commerce Website

**Live Website:** https://techstore-vercel-green.vercel.app/

## About the Project

TechStore is a responsive electronics e-commerce website developed using React.js and Vite. It allows users to explore electronic products and view detailed product information.

The website also includes an AI-powered shopping assistant that helps customers discover products and get recommendations through natural language conversations.

## Live Demo

🌐 **Visit TechStore:** https://techstore-vercel-green.vercel.app/

The website is accessible on both desktop and mobile devices.

## Features

- Responsive and user-friendly interface
- Product listing and product detail pages
- Product categories
- Individual product information and pricing
- AI-powered shopping chatbot
- Intelligent product recommendations
- Product search using Spring AI tools
- Floating chatbot available across website pages
- SEO-friendly URLs and metadata

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- React Router DOM

### Backend
- Java 21
- Spring Boot
- Spring AI
- Spring AI `@Tool` Function Calling
- Maven
- REST API

### AI Integration
- Groq API
- OpenAI-compatible API
- Model: `openai/gpt-oss-120b`

### Deployment & Version Control
- Vercel – Frontend Hosting
- Render – Backend Hosting
- Docker – Backend Containerization
- GitHub – Source Code Management

## AI Shopping Assistant

TechStore includes an AI-powered shopping assistant that helps customers find suitable electronic products.

**Key capabilities:**
- Understands customer questions in natural language.
- Searches products from the TechStore catalog.
- Recommends relevant products.
- Provides product prices and categories.
- Uses Spring AI `@Tool` to connect AI with Java product-search functionality.

**Example:**

Customer: I need headphones for listening to music. What do you recommend?

AI Assistant: Recommends Wireless Headphones with a price of ₹3,000.

## Project Structure

```text
techstore/
│
├── public/
│   └── images/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── ChatWidget.jsx
│   │
│   ├── data/
│   │   └── products.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   │
│   ├── styles/
│   │   └── ChatWidget.css
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── package.json
├── vite.config.js
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/havalaimanu/techstore.git
```

### 2. Navigate to the Project

```bash
cd techstore
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

Open the local development URL:

```text
http://localhost:5173
```

## Backend Repository

The AI chatbot backend is maintained separately using Spring Boot.

**GitHub:** https://github.com/havalaimanu/techstore-ai-backend

**Backend API:** https://techstore-ai-backend.onrender.com

## Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| AI Model | Groq |
| Containerization | Docker |
| Source Code | GitHub |

## Future Enhancements

- User authentication and registration
- Shopping cart and checkout
- Database integration
- Online payment integration
- Advanced AI product recommendations
- Order tracking
- Admin dashboard

## Author

**TechStore Project**

GitHub: https://github.com/havalaimanu

---

**TechStore – Your Smart Shopping Destination!** 🛒