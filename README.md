# BecheDaw — Frontend 🛍️

### A Smarter Way to Buy & Sell Pre-Owned Products

## 🌐 Live Website

[Visit BecheDaw.com](https://bechedaw-client-nu.vercel.app/)

## 📌 Project Description

BecheDaw is a modern online marketplace that connects buyers and sellers through a simple, convenient, and user-friendly platform.

The frontend is developed using Next.js and React, providing an interactive shopping experience where users can discover pre-owned products, explore categories, manage listings, and complete purchases.

It also includes an AI-powered chatbot to assist users and improve their overall marketplace experience.

## ✨ Key Features

### 🛒 Marketplace
- Browse pre-owned product listings.
- Explore products by categories.
- Search and discover products.
- View detailed product information.
- Check product prices, conditions, and locations.
- View product availability and sold status.

### 👤 Authentication
- Email and password authentication.
- Google social sign-in.
- Better Auth integration.
- Separate Buy and Sell registration options.
- Role-based user experience.
- User profile management.

### 🏪 Seller Features
- Create product listings.
- Upload product images.
- Manage product information.
- Update listing details.
- Monitor product availability.

### 🛍️ Buyer Features
- Browse available products.
- View product details.
- Purchase products.
- Complete checkout.
- Access buyer dashboard.

### 💳 Payment Integration
- Stripe payment integration.
- Checkout workflow.
- Payment status handling.
- Purchase experience.

### 🤖 AI Chatbot
- Google Gemini AI integration.
- Interactive chatbot interface.
- AI-powered customer assistance.
- Conversational support for marketplace-related questions.

### 🖼️ Image Management
- ImgBB image hosting.
- Product image uploads.
- Profile image management.

### 📱 Responsive Design
- Modern user interface.
- Mobile-friendly layouts.
- Responsive navigation.
- Smooth user interactions.

## 🛠️ Technologies Used

| Technology | Description |
|---|---|
| Next.js | React framework for frontend development |
| React.js | Component-based UI development |
| JavaScript (JSX) | Application programming |
| Tailwind CSS | Utility-first styling |
| React Icons | Interface icons |
| Framer Motion | Animations and interactions |
| Better Auth | Authentication integration |
| Stripe | Payment integration |
| Google Gemini API | AI chatbot |
| ImgBB | Image hosting |

## 📁 Project Structure

```text
client/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   └── lib/
├── package.json
└── README.md
```

*Simplified overview; refer to the repository for the complete structure.*

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/Gyanadewan/bechedaw-client.git
cd bechedaw-client
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root.

```env
GEMINI_API_KEY=your_gemini_api_key
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
```

Configure other environment variables required by the application.

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 🚀 Deployment

The frontend is deployed using Vercel.

- Configure production environment variables.
- Set the correct backend API URL.
- Configure authentication callback URLs.
- Verify third-party integrations.

## 👨‍💻 Developer

**Gyana Ratan Dewan**

- GitHub: [Gyanadewan](https://github.com/Gyanadewan)
- LinkedIn: [Connect on LinkedIn](https://www.linkedin.com/in/gyana-dewan-144827369/)

## 📄 License

A modern marketplace connecting buyers and sellers through technology.