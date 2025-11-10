import { PrismaClient } from '@prisma/client';
import { hash } from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create sample users
  const password = await hash('password123', 10);

  const seller1 = await prisma.user.upsert({
    where: { email: 'priya@example.com' },
    update: {},
    create: {
      email: 'priya@example.com',
      name: 'Priya Sharma',
      password,
      description: 'Professional UI/UX Designer with 5+ years experience. Specialized in modern, user-friendly interfaces.',
      role: 'SELLER',
      rating: 4.9,
      reviewsCount: 127,
    },
  });

  const seller2 = await prisma.user.upsert({
    where: { email: 'rahul@example.com' },
    update: {},
    create: {
      email: 'rahul@example.com',
      name: 'Rahul Kumar',
      password,
      description: 'Full-stack developer specializing in React, Node.js, and cloud solutions.',
      role: 'SELLER',
      rating: 4.8,
      reviewsCount: 89,
    },
  });

  const seller3 = await prisma.user.upsert({
    where: { email: 'anjali@example.com' },
    update: {},
    create: {
      email: 'anjali@example.com',
      name: 'Anjali Verma',
      password,
      description: 'Digital marketing expert with proven track record in SEO, SEM, and social media.',
      role: 'SELLER',
      rating: 4.95,
      reviewsCount: 203,
    },
  });

  const seller4 = await prisma.user.upsert({
    where: { email: 'vikram@example.com' },
    update: {},
    create: {
      email: 'vikram@example.com',
      name: 'Vikram Singh',
      password,
      description: 'AI/ML specialist helping businesses leverage artificial intelligence.',
      role: 'SELLER',
      rating: 4.7,
      reviewsCount: 56,
    },
  });

  const buyer = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      email: 'demo@example.com',
      name: 'Demo User',
      password,
      description: 'Test buyer account',
      role: 'USER',
    },
  });

  console.log('✅ Created users');

  // Create sample gigs
  const gigs = [
    {
      title: 'I will design a stunning mobile app UI',
      slug: 'design-stunning-mobile-app-ui',
      description: `I will create a beautiful, modern mobile app UI design for your iOS or Android application.

What you'll get:
• Up to 10 high-quality screens
• Modern, clean design
• Mobile-optimized layouts
• Source files (Figma/Sketch)
• Unlimited revisions

I specialize in:
- E-commerce apps
- Social media apps
- Productivity apps
- Entertainment apps

Let's bring your app idea to life with stunning visuals!`,
      price: 15000,
      deliveryDays: 5,
      sellerId: seller1.id,
    },
    {
      title: 'I will build a full-stack web application',
      slug: 'build-full-stack-web-application',
      description: `I will develop a complete full-stack web application using modern technologies.

Tech Stack:
• Frontend: React/Next.js
• Backend: Node.js/Express
• Database: PostgreSQL/MongoDB
• Authentication: NextAuth/JWT
• Deployment: Vercel/AWS

Deliverables:
✓ Responsive design
✓ Secure authentication
✓ Database integration
✓ API development
✓ Testing & deployment
✓ Documentation

Perfect for startups, MVPs, and business applications!`,
      price: 45000,
      deliveryDays: 14,
      sellerId: seller2.id,
    },
    {
      title: 'I will create a professional logo design',
      slug: 'create-professional-logo-design',
      description: `I will design a unique, professional logo that represents your brand perfectly.

Package includes:
• 3 initial concepts
• Unlimited revisions
• Multiple file formats (PNG, JPG, SVG, PDF)
• Brand color palette
• Social media kit
• Copyright ownership

My design process:
1. Understanding your brand
2. Research & inspiration
3. Concept development
4. Refinement
5. Final delivery

Let's create a memorable brand identity!`,
      price: 8000,
      deliveryDays: 3,
      sellerId: seller1.id,
    },
    {
      title: 'I will do SEO optimization for your website',
      slug: 'seo-optimization-for-website',
      description: `I will optimize your website to rank higher on Google and drive organic traffic.

Services include:
• Comprehensive SEO audit
• Keyword research & strategy
• On-page optimization
• Technical SEO fixes
• Content optimization
• Backlink analysis
• Monthly performance reports

Results you can expect:
📈 Improved search rankings
📈 Increased organic traffic
📈 Better conversion rates
📈 Enhanced user experience

SEO is a long-term investment that pays off!`,
      price: 12000,
      deliveryDays: 7,
      sellerId: seller3.id,
    },
    {
      title: 'I will develop AI chatbot for your business',
      slug: 'develop-ai-chatbot-for-business',
      description: `I will create an intelligent AI chatbot tailored to your business needs.

Features:
• Natural language processing
• 24/7 customer support
• Multi-language support
• Integration with your systems
• Custom training on your data
• Analytics dashboard

Use cases:
- Customer service automation
- Lead generation
- E-commerce assistance
- FAQ automation
- Appointment booking

Boost efficiency and customer satisfaction!`,
      price: 35000,
      deliveryDays: 10,
      sellerId: seller4.id,
    },
    {
      title: 'I will manage your social media accounts',
      slug: 'manage-social-media-accounts',
      description: `I will professionally manage your social media presence and grow your audience.

Platforms covered:
• Instagram
• Facebook
• Twitter/X
• LinkedIn
• Pinterest

What I'll do:
✓ Content creation (30 posts/month)
✓ Scheduling & posting
✓ Engagement with followers
✓ Hashtag research
✓ Analytics & reporting
✓ Growth strategies

Perfect for businesses wanting to build a strong social media presence!`,
      price: 18000,
      deliveryDays: 30,
      sellerId: seller3.id,
    },
    {
      title: 'I will create engaging video content',
      slug: 'create-engaging-video-content',
      description: `I will produce professional video content for your brand or product.

Video types:
• Product demos
• Explainer videos
• Social media reels
• YouTube intros/outros
• Promotional videos

Included:
- Professional editing
- Motion graphics
- Sound design
- Color grading
- Music & voiceover
- Multiple formats

Make your content stand out in the digital age!`,
      price: 20000,
      deliveryDays: 7,
      sellerId: seller1.id,
    },
    {
      title: 'I will develop Chrome extension',
      slug: 'develop-chrome-extension',
      description: `I will create a custom Chrome extension with any functionality you need.

Capabilities:
• Browser automation
• Content modification
• Data scraping
• Productivity tools
• API integration
• Local storage

Deliverables:
✓ Full source code
✓ Extension ready for Chrome Web Store
✓ Documentation
✓ Testing on multiple browsers
✓ Post-launch support

Turn your idea into a powerful browser tool!`,
      price: 25000,
      deliveryDays: 8,
      sellerId: seller2.id,
    },
    {
      title: 'I will write SEO-optimized content',
      slug: 'write-seo-optimized-content',
      description: `I will write high-quality, SEO-optimized content that ranks and converts.

Content types:
• Blog posts (1000-2000 words)
• Website copy
• Product descriptions
• Email newsletters
• Social media posts

My process:
1. Keyword research
2. Competitor analysis
3. Content outline
4. Writing & editing
5. SEO optimization
6. Plagiarism check

Get content that your audience loves and Google rewards!`,
      price: 5000,
      deliveryDays: 3,
      sellerId: seller3.id,
    },
    {
      title: 'I will train custom machine learning models',
      slug: 'train-custom-machine-learning-models',
      description: `I will build and train custom ML models for your specific use case.

Expertise in:
• Computer Vision
• Natural Language Processing
• Predictive Analytics
• Recommendation Systems
• Time Series Forecasting

Technologies:
- Python (TensorFlow, PyTorch, Scikit-learn)
- Model deployment
- API development
- Model monitoring

Transform your data into actionable insights!`,
      price: 50000,
      deliveryDays: 15,
      sellerId: seller4.id,
    },
    {
      title: 'I will design a modern landing page',
      slug: 'design-modern-landing-page',
      description: `I will design a high-converting landing page that drives results.

Features:
• Responsive design
• Fast loading speed
• Clear call-to-actions
• Trust elements
• A/B testing ready

Sections included:
- Hero with compelling headline
- Features/benefits
- Social proof/testimonials
- Pricing table
- FAQ section
- Contact form

Increase your conversion rates today!`,
      price: 10000,
      deliveryDays: 4,
      sellerId: seller1.id,
    },
    {
      title: 'I will fix bugs in your website',
      slug: 'fix-bugs-in-website',
      description: `I will identify and fix bugs in your web application quickly and efficiently.

Services:
• Bug investigation & diagnosis
• Code fixes & optimization
• Testing & verification
• Performance improvements
• Security patches

Technologies I work with:
✓ JavaScript/TypeScript
✓ React/Vue/Angular
✓ Node.js/PHP/Python
✓ SQL/NoSQL databases
✓ APIs & integrations

Fast turnaround, quality guaranteed!`,
      price: 7000,
      deliveryDays: 2,
      sellerId: seller2.id,
    },
  ];

  for (const gig of gigs) {
    await prisma.gig.upsert({
      where: { slug: gig.slug },
      update: {},
      create: gig,
    });
  }

  console.log('✅ Created sample gigs');
  console.log('\n📊 Database seeded successfully!');
  console.log('\n👤 Test accounts:');
  console.log('   Email: demo@example.com | Password: password123 (Buyer)');
  console.log('   Email: priya@example.com | Password: password123 (Seller)');
  console.log('   Email: rahul@example.com | Password: password123 (Seller)');
  console.log('   Email: anjali@example.com | Password: password123 (Seller)');
  console.log('   Email: vikram@example.com | Password: password123 (Seller)');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
