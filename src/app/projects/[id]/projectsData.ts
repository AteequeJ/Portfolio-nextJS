export const projectsData: any = {
    'fitness-pro': {
        name: 'Fitness Pro',
        tagline: 'Transform Your Body',
        category: 'Health & Fitness',
        year: '2024',
        icon: '💪',
        color: '#FF6B6B',
        description: 'A comprehensive fitness tracking application that helps users achieve their health goals through personalized workout plans, nutrition tracking, and progress monitoring.',
        features: [
            'Personalized workout plans based on fitness level',
            'Real-time exercise tracking with video demonstrations',
            'Nutrition and calorie tracking',
            'Progress analytics and insights',
            'Social features to connect with friends',
            'Integration with wearable devices'
        ],
        technologies: [
            { name: 'React Native', icon: '⚛️' },
            { name: 'TypeScript', icon: '📘' },
            { name: 'Firebase', icon: '🔥' },
            { name: 'Redux', icon: '🔄' },
            { name: 'Node.js', icon: '🟢' },
            { name: 'MongoDB', icon: '🍃' }
        ],
        screenshots: [
            { id: 1, label: 'Dashboard', gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)' },
            { id: 2, label: 'Workout', gradient: 'linear-gradient(135deg, #FF8E53 0%, #FFA07A 100%)' },
            { id: 3, label: 'Progress', gradient: 'linear-gradient(135deg, #FFA07A 0%, #FF7F50 100%)' },
            { id: 4, label: 'Nutrition', gradient: 'linear-gradient(135deg, #FF7F50 0%, #FF6347 100%)' }
        ],
        userFlow: [
            { step: 'Onboarding', description: 'User creates account and sets fitness goals' },
            { step: 'Profile Setup', description: 'Input body metrics and fitness level' },
            { step: 'Plan Generation', description: 'AI generates personalized workout plan' },
            { step: 'Daily Tracking', description: 'Log workouts, meals, and progress' },
            { step: 'Analytics', description: 'View progress charts and achievements' }
        ]
    },
    'mindful': {
        name: 'Mindful',
        tagline: 'Find Your Peace',
        category: 'Meditation & Wellness',
        year: '2024',
        icon: '🧘',
        color: '#4ECDC4',
        description: 'A meditation and mindfulness app designed to help users reduce stress, improve focus, and achieve mental clarity through guided sessions and breathing exercises.',
        features: [
            'Guided meditation sessions for all levels',
            'Breathing exercises with visual guides',
            'Sleep stories and ambient sounds',
            'Progress tracking and streaks',
            'Customizable meditation timers',
            'Daily mindfulness reminders'
        ],
        technologies: [
            { name: 'Flutter', icon: '🦋' },
            { name: 'Dart', icon: '🎯' },
            { name: 'Firebase', icon: '🔥' },
            { name: 'Bloc', icon: '🧊' },
            { name: 'REST API', icon: '🌐' },
            { name: 'SQLite', icon: '💾' }
        ],
        screenshots: [
            { id: 1, label: 'Home', gradient: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)' },
            { id: 2, label: 'Meditation', gradient: 'linear-gradient(135deg, #44A08D 0%, #3D9970 100%)' },
            { id: 3, label: 'Timer', gradient: 'linear-gradient(135deg, #3D9970 0%, #2ECC71 100%)' },
            { id: 4, label: 'Stats', gradient: 'linear-gradient(135deg, #2ECC71 0%, #27AE60 100%)' }
        ],
        userFlow: [
            { step: 'Welcome', description: 'Introduction to mindfulness benefits' },
            { step: 'Goal Setting', description: 'Choose meditation goals and preferences' },
            { step: 'Session Selection', description: 'Browse and select meditation sessions' },
            { step: 'Meditation', description: 'Follow guided meditation with audio' },
            { step: 'Reflection', description: 'Journal and track mood changes' }
        ]
    },
    'taskmaster': {
        name: 'TaskMaster',
        tagline: 'Get Things Done',
        category: 'Productivity',
        year: '2023',
        icon: '✓',
        color: '#667eea',
        description: 'A powerful task management application that helps individuals and teams organize, prioritize, and complete their work efficiently with smart scheduling and collaboration features.',
        features: [
            'Smart task organization with projects and tags',
            'Priority-based task scheduling',
            'Team collaboration and task assignment',
            'Calendar integration',
            'Productivity analytics and reports',
            'Cross-platform synchronization'
        ],
        technologies: [
            { name: 'React', icon: '⚛️' },
            { name: 'Next.js', icon: '▲' },
            { name: 'TypeScript', icon: '📘' },
            { name: 'Prisma', icon: '🔷' },
            { name: 'PostgreSQL', icon: '🐘' },
            { name: 'TailwindCSS', icon: '🎨' }
        ],
        screenshots: [
            { id: 1, label: 'Tasks', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
            { id: 2, label: 'Calendar', gradient: 'linear-gradient(135deg, #764ba2 0%, #8e44ad 100%)' },
            { id: 3, label: 'Projects', gradient: 'linear-gradient(135deg, #8e44ad 0%, #9b59b6 100%)' },
            { id: 4, label: 'Analytics', gradient: 'linear-gradient(135deg, #9b59b6 0%, #a569bd 100%)' }
        ],
        userFlow: [
            { step: 'Sign Up', description: 'Create account and workspace' },
            { step: 'Task Creation', description: 'Add tasks with details and deadlines' },
            { step: 'Organization', description: 'Organize into projects and categories' },
            { step: 'Collaboration', description: 'Invite team members and assign tasks' },
            { step: 'Completion', description: 'Track progress and mark tasks complete' }
        ]
    },
    'ecotrack': {
        name: 'EcoTrack',
        tagline: 'Live Sustainably',
        category: 'Lifestyle',
        year: '2023',
        icon: '🌱',
        color: '#96CEB4',
        description: 'An environmental tracking app that helps users monitor and reduce their carbon footprint through daily habit tracking and eco-friendly recommendations.',
        features: [
            'Carbon footprint calculator',
            'Daily eco-friendly habit tracking',
            'Sustainable product recommendations',
            'Community challenges and leaderboards',
            'Impact visualization and reports',
            'Educational resources on sustainability'
        ],
        technologies: [
            { name: 'React Native', icon: '⚛️' },
            { name: 'TypeScript', icon: '📘' },
            { name: 'Node.js', icon: '🟢' },
            { name: 'MongoDB', icon: '🍃' },
            { name: 'GraphQL', icon: '◆' },
            { name: 'AWS', icon: '☁️' }
        ],
        screenshots: [
            { id: 1, label: 'Dashboard', gradient: 'linear-gradient(135deg, #96CEB4 0%, #FFEAA7 100%)' },
            { id: 2, label: 'Tracking', gradient: 'linear-gradient(135deg, #FFEAA7 0%, #DFE6E9 100%)' },
            { id: 3, label: 'Impact', gradient: 'linear-gradient(135deg, #DFE6E9 0%, #B2BABB 100%)' },
            { id: 4, label: 'Community', gradient: 'linear-gradient(135deg, #B2BABB 0%, #95A5A6 100%)' }
        ],
        userFlow: [
            { step: 'Assessment', description: 'Initial carbon footprint assessment' },
            { step: 'Goal Setting', description: 'Set sustainability goals' },
            { step: 'Daily Tracking', description: 'Log daily eco-friendly activities' },
            { step: 'Recommendations', description: 'Receive personalized tips' },
            { step: 'Progress Review', description: 'View impact and achievements' }
        ]
    },
    'luxury-realestate': {
        name: 'Luxury Real Estate',
        tagline: 'Premium Property Marketplace',
        category: 'E-Commerce',
        year: '2024',
        icon: '🏠',
        color: '#2C3E50',
        description: 'An elegant real estate platform showcasing luxury properties with immersive 3D virtual tours, advanced search filters, and integrated mortgage calculators.',
        features: [
            '3D virtual property tours using Three.js',
            'Advanced search with multiple filters',
            'Interactive property maps',
            'Mortgage calculator and financing tools',
            'Agent contact and scheduling system',
            'Saved properties and comparisons'
        ],
        technologies: [
            { name: 'Next.js', icon: '▲' },
            { name: 'Three.js', icon: '🎮' },
            { name: 'TypeScript', icon: '📘' },
            { name: 'PostgreSQL', icon: '🐘' },
            { name: 'Stripe', icon: '💳' },
            { name: 'AWS', icon: '☁️' }
        ],
        screenshots: [
            { id: 1, label: 'Home', gradient: 'linear-gradient(135deg, #2C3E50 0%, #34495E 100%)' },
            { id: 2, label: 'Search', gradient: 'linear-gradient(135deg, #34495E 0%, #3498DB 100%)' },
            { id: 3, label: '3D Tour', gradient: 'linear-gradient(135deg, #3498DB 0%, #5DADE2 100%)' },
            { id: 4, label: 'Details', gradient: 'linear-gradient(135deg, #5DADE2 0%, #85C1E9 100%)' }
        ],
        userFlow: [
            { step: 'Browse', description: 'Explore luxury properties with filters' },
            { step: 'Virtual Tour', description: 'Experience 3D property walkthroughs' },
            { step: 'Details', description: 'View comprehensive property information' },
            { step: 'Calculate', description: 'Use mortgage calculator for estimates' },
            { step: 'Contact', description: 'Schedule viewing with agent' }
        ]
    },
    'creative-agency': {
        name: 'Creative Agency',
        tagline: 'Award-Winning Digital Studio',
        category: 'Portfolio',
        year: '2024',
        icon: '🎨',
        color: '#FF6B6B',
        description: 'A stunning portfolio website for a digital design agency featuring smooth animations, WebGL effects, and an immersive showcase of creative work.',
        features: [
            'Smooth scroll animations with GSAP',
            'WebGL background effects',
            'Interactive project showcases',
            'Team member profiles',
            'Client testimonials carousel',
            'Contact form with validation'
        ],
        technologies: [
            { name: 'React', icon: '⚛️' },
            { name: 'GSAP', icon: '🎬' },
            { name: 'WebGL', icon: '🎮' },
            { name: 'Framer Motion', icon: '🎭' },
            { name: 'Sanity CMS', icon: '📝' },
            { name: 'Vercel', icon: '▲' }
        ],
        screenshots: [
            { id: 1, label: 'Hero', gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)' },
            { id: 2, label: 'Portfolio', gradient: 'linear-gradient(135deg, #FF8E53 0%, #FFD93D 100%)' },
            { id: 3, label: 'Case Study', gradient: 'linear-gradient(135deg, #FFD93D 0%, #FFE66D 100%)' },
            { id: 4, label: 'Contact', gradient: 'linear-gradient(135deg, #FFE66D 0%, #FFF9A6 100%)' }
        ],
        userFlow: [
            { step: 'Landing', description: 'Animated hero with agency introduction' },
            { step: 'Portfolio', description: 'Browse creative projects and case studies' },
            { step: 'Project Detail', description: 'Deep dive into project process' },
            { step: 'Team', description: 'Meet the creative team' },
            { step: 'Contact', description: 'Get in touch for collaborations' }
        ]
    },
    'tech-blog': {
        name: 'Tech Blog',
        tagline: 'Modern Publishing Platform',
        category: 'Content',
        year: '2023',
        icon: '📝',
        color: '#667eea',
        description: 'A modern publishing platform for developers featuring dark mode, newsletter integration, and SEO optimization.',
        features: [
            'MDX support for rich content',
            'Dark mode with theme persistence',
            'Newsletter subscription integration',
            'SEO optimization and meta tags',
            'Code syntax highlighting',
            'Reading time estimates'
        ],
        technologies: [
            { name: 'Next.js', icon: '▲' },
            { name: 'MDX', icon: '📝' },
            { name: 'TailwindCSS', icon: '🎨' },
            { name: 'Vercel', icon: '▲' },
            { name: 'Mailchimp', icon: '📧' },
            { name: 'Analytics', icon: '📊' }
        ],
        screenshots: [
            { id: 1, label: 'Articles', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
            { id: 2, label: 'Reading', gradient: 'linear-gradient(135deg, #764ba2 0%, #8e44ad 100%)' },
            { id: 3, label: 'Comments', gradient: 'linear-gradient(135deg, #8e44ad 0%, #9b59b6 100%)' },
            { id: 4, label: 'Subscribe', gradient: 'linear-gradient(135deg, #9b59b6 0%, #a569bd 100%)' }
        ],
        userFlow: [
            { step: 'Discover', description: 'Browse articles by category or tag' },
            { step: 'Read', description: 'Enjoy optimized reading experience' },
            { step: 'Engage', description: 'Comment and share articles' },
            { step: 'Subscribe', description: 'Sign up for newsletter' },
            { step: 'Follow', description: 'Connect on social media' }
        ]
    },
    'ecommerce-store': {
        name: 'E-Commerce Store',
        tagline: 'Full-Featured Shopping Experience',
        category: 'E-Commerce',
        year: '2023',
        icon: '🛍️',
        color: '#f5576c',
        description: 'A complete online store with cart, checkout, and inventory management system.',
        features: [
            'Product catalog with search and filters',
            'Shopping cart and wishlist',
            'Secure checkout with Stripe',
            'Order tracking and history',
            'Inventory management dashboard',
            'Customer reviews and ratings'
        ],
        technologies: [
            { name: 'React', icon: '⚛️' },
            { name: 'Node.js', icon: '🟢' },
            { name: 'Stripe', icon: '💳' },
            { name: 'MongoDB', icon: '🍃' },
            { name: 'Redis', icon: '🔴' },
            { name: 'AWS', icon: '☁️' }
        ],
        screenshots: [
            { id: 1, label: 'Products', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
            { id: 2, label: 'Product', gradient: 'linear-gradient(135deg, #f5576c 0%, #e74c3c 100%)' },
            { id: 3, label: 'Cart', gradient: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)' },
            { id: 4, label: 'Checkout', gradient: 'linear-gradient(135deg, #c0392b 0%, #a93226 100%)' }
        ],
        userFlow: [
            { step: 'Browse', description: 'Explore products with filters' },
            { step: 'Product View', description: 'View details, images, and reviews' },
            { step: 'Add to Cart', description: 'Select options and add to cart' },
            { step: 'Checkout', description: 'Complete secure payment' },
            { step: 'Track Order', description: 'Monitor delivery status' }
        ]
    }
}
