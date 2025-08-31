# Strapi E-commerce Project

A full-stack e-commerce application built with **Strapi** (headless CMS backend) and **React** (frontend client).

## 🏗️ Project Structure

```
strapi-project/
├── api/                 # Strapi backend (Headless CMS)
│   ├── src/
│   │   ├── api/        # API endpoints (products, categories)
│   │   ├── admin/      # Admin panel customization
│   │   └── extensions/ # Strapi extensions
│   ├── config/         # Strapi configuration
│   └── public/         # Public assets and uploads
├── client/              # React frontend application
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── hooks/      # Custom React hooks
│   │   └── utils/      # Utility functions
│   └── public/         # Static assets
└── package.json         # Root package.json
```

## 🚀 Features

### Backend (Strapi)
- **Content Management**: Products, Categories, Orders
- **REST API**: Full CRUD operations
- **Admin Panel**: User-friendly content management
- **File Uploads**: Image management for products
- **Authentication**: User management and permissions
- **Database**: SQLite with Knex.js

### Frontend (React)
- **Product Catalog**: Browse products by category
- **Shopping Cart**: Add/remove items, quantity management
- **Product Details**: Detailed product information
- **Search Functionality**: Find products quickly
- **Responsive Design**: Mobile-first approach
- **Modern UI**: Clean, intuitive interface

## 🛠️ Tech Stack

- **Backend**: Strapi v4, Node.js, SQLite
- **Frontend**: React 18, SCSS, React Router
- **Styling**: SCSS with custom mixins
- **Icons**: React Icons
- **HTTP Client**: Axios
- **Build Tool**: Create React App

## 📋 Prerequisites

- Node.js 20.19.4 (as specified in `.nvmrc`)
- npm or yarn
- Git

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone <your-github-repo-url>
cd strapi-project
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Install Strapi backend dependencies
cd api
npm install

# Install React client dependencies
cd ../client
npm install
```

### 3. Environment Setup

#### Backend (Strapi)
Create `.env` file in the `api/` directory:
```env
HOST=0.0.0.0
PORT=1337
APP_KEYS=your-app-keys
API_TOKEN_SALT=your-api-token-salt
ADMIN_JWT_SECRET=your-admin-jwt-secret
JWT_SECRET=your-jwt-secret
```

#### Frontend (React)
Create `.env` file in the `client/` directory:
```env
REACT_APP_DEV_URL=http://localhost:1337
REACT_APP_STRIPE_PUBLISHABLE_KEY=your-stripe-key
```

### 4. Start Development Servers

#### Start Strapi Backend
```bash
cd api
npm run develop
```
Strapi will be available at: http://localhost:1337
Admin panel: http://localhost:1337/admin

#### Start React Frontend
```bash
cd client
npm start
```
Frontend will be available at: http://localhost:3000

## 📱 Usage

### Admin Panel
1. Access http://localhost:1337/admin
2. Create your first admin user
3. Add categories and products
4. Upload product images
5. Manage content through the intuitive interface

### Frontend
1. Browse products by category
2. View product details
3. Add items to cart
4. Complete checkout process

## 🔒 Security Features

- Environment variable protection
- Input validation
- Secure file uploads
- JWT authentication
- Role-based access control

## 📁 API Endpoints

- `GET /api/products` - List all products
- `GET /api/products/:id` - Get product details
- `GET /api/categories` - List all categories
- `POST /api/orders` - Create new order

## 🚀 Deployment

### Backend Deployment
- Deploy to platforms like Heroku, Railway, or DigitalOcean
- Set production environment variables
- Use production database (PostgreSQL recommended)

### Frontend Deployment
- Build the React app: `npm run build`
- Deploy to Netlify, Vercel, or any static hosting service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Created by Abhya

## 📞 Support

For support and questions, please open an issue on GitHub.
