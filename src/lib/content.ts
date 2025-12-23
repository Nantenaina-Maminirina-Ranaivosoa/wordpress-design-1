// Sample content data for the WordPress-like site

export const blogPosts = [
  {
    id: 1,
    title: "Getting Started with Modern Web Development",
    excerpt: "Learn the fundamentals of building modern web applications with React and TypeScript.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    author: "Sarah Johnson",
    date: "2024-01-15",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop"
  },
  {
    id: 2,
    title: "The Power of Design Systems",
    excerpt: "Explore how design systems can streamline your UI development process and maintain consistency.",
    content: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
    author: "Michael Chen",
    date: "2024-01-12",
    category: "Design",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=400&fit=crop"
  },
  {
    id: 3,
    title: "Scaling Your Application: Tips & Tricks",
    excerpt: "Best practices for scaling applications to handle millions of users efficiently.",
    content: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
    author: "Emma Davis",
    date: "2024-01-10",
    category: "Backend",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop"
  },
  {
    id: 4,
    title: "Understanding React Hooks in Depth",
    excerpt: "Deep dive into React Hooks and how to use them to write cleaner, more efficient components.",
    content: "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.",
    author: "James Wilson",
    date: "2024-01-08",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=800&h=400&fit=crop"
  },
  {
    id: 5,
    title: "CSS Grid vs Flexbox: When to Use Each",
    excerpt: "A comprehensive guide to choosing between CSS Grid and Flexbox for your layouts.",
    content: "Ut enim ad minima veniam, quis nostrud exercitation ullamco laboris nisi ut aliquid ex ea commodo consequat.",
    author: "Lisa Anderson",
    date: "2024-01-05",
    category: "Frontend",
    image: "https://images.unsplash.com/photo-1611165537302-16d6f5b0ce28?w=800&h=400&fit=crop"
  }
];

export const services = [
  {
    id: 1,
    title: "Web Design",
    description: "Creating beautiful, modern, and responsive web designs that engage users.",
    details: "Our web design service includes user experience research, wireframing, visual design, and interactive prototypes. We focus on creating designs that are not only aesthetically pleasing but also highly functional and user-friendly.",
    icon: "🎨",
    price: "$2,000"
  },
  {
    id: 2,
    title: "Web Development",
    description: "Building robust, scalable, and maintainable web applications.",
    details: "We develop full-stack web applications using modern technologies like React, Node.js, and TypeScript. Our development process follows best practices for code quality, testing, and deployment.",
    icon: "💻",
    price: "$5,000"
  },
  {
    id: 3,
    title: "Mobile App Development",
    description: "Creating native and cross-platform mobile applications.",
    details: "From concept to launch, we develop mobile applications that provide exceptional user experiences. We work with both iOS and Android platforms to ensure maximum reach.",
    icon: "📱",
    price: "$4,000"
  }
];

export const portfolioItems = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce platform with payment integration",
    details: "Built a complete e-commerce solution with product catalog, shopping cart, payment gateway integration, and admin panel. Features include real-time inventory management and order tracking.",
    image: "https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=800&h=400&fit=crop",
    tags: ["React", "Node.js", "MongoDB"]
  },
  {
    id: 2,
    title: "SaaS Analytics Dashboard",
    description: "Real-time analytics dashboard for business intelligence",
    details: "Developed a comprehensive analytics platform with real-time data visualization, custom reports, and user segmentation. The dashboard handles millions of data points efficiently.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop",
    tags: ["React", "TypeScript", "D3.js"]
  },
  {
    id: 3,
    title: "Social Media Management Tool",
    description: "Multi-platform social media scheduling and analytics",
    details: "Created a tool for managing multiple social media accounts, scheduling posts across platforms, and analyzing engagement metrics. Integrated with Twitter, Instagram, and Facebook APIs.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    tags: ["React", "Python", "PostgreSQL"]
  }
];

export function getBlogPost(id: string | number) {
  return blogPosts.find(post => post.id === Number(id));
}

export function getService(id: string | number) {
  return services.find(service => service.id === Number(id));
}

export function getPortfolioItem(id: string | number) {
  return portfolioItems.find(item => item.id === Number(id));
}