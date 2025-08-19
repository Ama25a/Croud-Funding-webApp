# Get Me A Chai

Get Me A Chai is a crowdfunding platform designed for creators to fund their projects with the support of their fans. Fans can contribute by buying creators a chai, helping them continue their creative endeavors.

## Features

### User Authentication
- **GitHub Login**: Users can log in using their GitHub accounts via NextAuth.js.
- **Session Management**: User sessions are managed using `next-auth`.

### User Dashboard
- **Profile Management**: Users can update their profile details, including name, email, username, profile picture, and cover picture.
- **Razorpay Integration**: Users can set up Razorpay credentials to receive payments.

### Payment System
- **Razorpay Integration**: Secure payment processing using Razorpay.
- **Custom Donations**: Fans can donate custom amounts with personalized messages.
- **Leaderboard**: Displays the top 10 supporters for each creator.

### Creator Pages
- **Personalized Pages**: Each creator has a unique page where fans can donate.
- **Payment Summary**: Displays the total amount raised and the number of payments received.

### Database Integration
- **MongoDB**: All user and payment data is stored in MongoDB using Mongoose models.

### Responsive Design
- **Tailwind CSS**: The application is styled using Tailwind CSS for a responsive and modern UI.

### Notifications
- **React Toastify**: Provides real-time notifications for actions like profile updates and successful payments.

### API Endpoints
- **Authentication API**: Handles user authentication via NextAuth.js.
- **Razorpay API**: Processes payment verification and updates payment statuses.

### Community Features
- **Supportive Community**: Fans can directly support creators and engage with their work.
- **Secure Transactions**: All payments are processed securely using Razorpay.

### Deployment Ready
- **Next.js**: Built with Next.js for server-side rendering and optimized performance.
- **Environment Variables**: Configured for secure deployment using `.env.local`.

## Project Structure

### Key Directories
- **`actions/`**: Contains server-side actions for user and payment management.
- **`app/`**: Implements the Next.js app directory structure, including pages, components, and API routes.
- **`db/`**: Database connection logic for MongoDB.
- **`models/`**: Mongoose models for `User` and `Payment`.
- **`public/`**: Static assets like images and icons.

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-repo/getmechai.git
   cd getmechai
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory and add the following variables:
   ```bash
   NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
   NEXT_PUBLIC_RAZORPAY_KEY_SECRET=your_razorpay_key_secret
   NEXT_PUBLIC_URL=http://localhost:3000
   GITHUB_ID=your_github_client_id
   GITHUB_SECRET=your_github_client_secret
   MONGODB_URI=your_mongodb_connection_string
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```
Open your browser and navigate to http://localhost:3000.

Scripts
npm run dev: Start the development server.
npm run build: Build the application for production.
npm run start: Start the production server.
npm run lint: Run ESLint to check for code quality issues.
Technologies Used
Next.js: Framework for building the application.
MongoDB: Database for storing user and payment data.
Razorpay: Payment gateway integration.
NextAuth.js: Authentication and session management.
Tailwind CSS: Styling framework.
React Toastify: Notifications.
Mongoose: MongoDB object modeling.

# License
This project is licensed under the MIT License. See the LICENSE file for details.