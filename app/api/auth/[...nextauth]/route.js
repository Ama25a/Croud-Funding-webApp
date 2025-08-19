import NextAuth from 'next-auth';
import GithubProvider from 'next-auth/providers/github';
import GoogleProvider from 'next-auth/providers/google';
import FacebookProvider from 'next-auth/providers/facebook';
import CredentialsProvider from 'next-auth/providers/credentials';
import connectDB from '@/db/connectDb';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

const handler = NextAuth({
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    FacebookProvider({
      clientId: process.env.FACEBOOK_CLIENT_ID,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
    }),
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password are required');
        }

        try {
          await connectDB();
          
          // Find user by email
          const user = await User.findOne({ email: credentials.email });
          
          if (!user) {
            throw new Error('No user found with this email');
          }

          // Check if user has a password (OAuth users might not have one)
          if (!user.password) {
            throw new Error('This account was created with a social login. Please use the same method to sign in.');
          }

          // Compare password with hashed password
          const isPasswordValid = await bcrypt.compare(credentials.password, user.password);
          if (!isPasswordValid) {
            throw new Error('Invalid password');
          }

          return {
            id: user._id.toString(),
            email: user.email,
            name: user.username || user.name,
            image: user.profilepic
          };
        } catch (error) {
          console.error('Auth error:', error);
          throw error;
        }
      }
    }),
  ],
  pages: {
    signIn: '/login',
    error: '/login',
  },
  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      try {
        await connectDB();
        
        if (account.provider === "credentials") {
          // User is already authenticated via credentials
          return true;
        }

        // Handle OAuth providers
        if (account.provider === "github" || account.provider === "google" || account.provider === "facebook") {
          // Check if the user already exists in the database
          const existingUser = await User.findOne({ email: user.email });
          
          if (!existingUser) {
            // Create a new user
            const newUser = await User.create({
              email: user.email,
              username: user.email.split("@")[0],
              name: user.name || user.email.split("@")[0],
              profilepic: user.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`,
              coverpic: `https://images.unsplash.com/photo-1557683316-973673baf926?w=800&h=400&fit=crop&crop=center`,
            });
            
            console.log('New user created:', newUser);
          } else {
            // Update existing user's profile picture if they don't have one
            if (!existingUser.profilepic && user.image) {
              await User.findByIdAndUpdate(existingUser._id, {
                profilepic: user.image
              });
            }
          }
          
          return true;
        }
        
        return true;
      } catch (error) {
        console.error('SignIn callback error:', error);
        return false;
      }
    },
    
    async session({ session, user, token }) {
      try {
        await connectDB();
        
        if (session?.user?.email) {
          const dbUser = await User.findOne({ email: session.user.email });
          
          if (dbUser) {
            session.user.id = dbUser._id.toString();
            session.user.name = dbUser.username || dbUser.name;
            session.user.image = dbUser.profilepic;
            session.user.username = dbUser.username;
          }
        }
        
        return session;
      } catch (error) {
        console.error('Session callback error:', error);
        return session;
      }
    },
    
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id;
        token.username = user.username;
      }
      return token;
    }
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === 'development',
});

export { handler as GET, handler as POST };

