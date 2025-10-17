# Blog Platform

A modern, full-featured blog platform built with Next.js, TypeScript, MongoDB, and Tailwind CSS. This platform includes a public-facing blog with SEO optimization and an admin dashboard for content management.

## Features

### Public Features
- **Home Page**: Displays latest blog posts in a responsive grid layout
- **Blog Post Pages**: SEO-optimized individual post pages with:
  - Dynamic metadata generation
  - Open Graph and Twitter Card support
  - Incremental Static Regeneration (ISR)
  - View count tracking
  - Responsive design

### Admin Features
- **Authentication**: Secure admin login/registration system
- **Dashboard**: Overview of posts with statistics
- **Post Management**: Create, edit, delete, and publish/unpublish posts
- **SEO Tools**: Meta title and description management
- **Tag System**: Organize posts with tags
- **Featured Images**: Support for post featured images

### Technical Features
- **TypeScript**: Full type safety throughout the application
- **MongoDB**: Scalable database with Mongoose ODM
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Comprehensive server-side validation
- **Error Handling**: Graceful error handling and user feedback
- **Responsive Design**: Mobile-first responsive design
- **Performance**: Optimized with Next.js features like ISR

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd blog-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=mongodb+srv://vishaldev1223:vishaldev1223@cluster0.gxla70x.mongodb.net/blog-platform?retryWrites=true&w=majority
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Creating Your First Admin Account

1. Navigate to `/admin/login`
2. Click "Don't have an account? Create one"
3. Fill in your details and create the account
4. You'll be automatically logged in and redirected to the admin dashboard

### Managing Blog Posts

1. **Create a Post**:
   - Go to the admin dashboard
   - Click "Create New Post"
   - Fill in the post details
   - Choose to publish immediately or save as draft

2. **Edit a Post**:
   - From the admin dashboard, click "Edit" next to any post
   - Make your changes
   - Click "Update Post"

3. **Publish/Unpublish**:
   - Use the "Publish"/"Unpublish" buttons in the admin dashboard
   - Or toggle the published status when editing

### SEO Optimization

Each blog post includes:
- **Meta Title**: Customizable SEO title (defaults to post title)
- **Meta Description**: Customizable description (defaults to excerpt)
- **Open Graph**: Social media sharing optimization
- **Twitter Cards**: Twitter sharing optimization
- **Structured Data**: Automatic schema markup

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new admin user
- `POST /api/auth/login` - Login admin user

### Blog Posts
- `GET /api/posts` - Get all published posts (public)
- `POST /api/posts` - Create new post (admin only)
- `GET /api/posts/[slug]` - Get single post (public)
- `PUT /api/posts/[slug]` - Update post (admin only)
- `DELETE /api/posts/[slug]` - Delete post (admin only)

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcryptjs for secure password storage
- **Input Validation**: Server-side validation for all inputs
- **Role-based Access**: Admin-only access to management features
- **CORS Protection**: Proper CORS configuration
- **Environment Variables**: Sensitive data stored in environment variables

## Performance Features

- **Incremental Static Regeneration (ISR)**: Blog posts are statically generated and revalidated
- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic code splitting for optimal loading
- **Caching**: Strategic caching for better performance

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Project Structure

```
src/
├── app/
│   ├── admin/
│   │   ├── login/
│   │   ├── posts/
│   │   │   ├── new/
│   │   │   └── [slug]/
│   │   │       └── edit/
│   │   └── page.tsx
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   └── register/
│   │   └── posts/
│   │       ├── [slug]/
│   │       └── route.ts
│   ├── posts/
│   │   └── [slug]/
│   │       ├── not-found.tsx
│   │       └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── lib/
│   ├── auth.ts
│   ├── mongodb.ts
│   └── validation.ts
└── models/
    ├── BlogPost.ts
    └── User.ts
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the GitHub repository.

---

Built with ❤️ using Next.js, TypeScript, and MongoDB