import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github, ShoppingCart, Plane, HeartPulse, AlertTriangle } from 'lucide-react';

const projects = [
  {
    title: "AI Travel Planner & Booking System",
    description: "Full-Stack MERN Web Application - An AI-powered travel planning and booking platform that generates personalized travel itineraries based on user preferences and budget.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "REST API"],
    features: [
      "User authentication and authorization",
      "Destination search with intelligent recommendations",
      "Personalized trip planning based on preferences and budget",
      "Booking management system",
      "Dynamic and responsive frontend",
      "RESTful APIs for scalable backend"
    ],
    icon: <Plane className="h-8 w-8 text-primary" />,
    category: "Full-Stack Development",
    status: "Completed"
  },
  {
    title: "Medicine Verification & Information Platform",
    description: "Full-Stack MERN Web Application - A web platform to verify genuine vs counterfeit medicines using product details and database validation to improve public awareness and medicine safety.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST API", "JavaScript"],
    features: [
      "User authentication system",
      "Medicine search and verification",
      "Admin dashboard for data management",
      "Database validation for authenticity",
      "Verified information display",
      "Public awareness features"
    ],
    icon: <HeartPulse className="h-8 w-8 text-primary" />,
    category: "Full-Stack Development",
    status: "Completed"
  },
  {
    title: "Fake News Detection System",
    description: "Machine Learning & Web-Based Application - A system to classify news articles as real or fake using machine learning techniques with real-time news verification through a web interface.",
    technologies: ["Python", "Machine Learning", "NLP", "Flask", "JavaScript", "HTML", "CSS"],
    features: [
      "Text preprocessing and cleaning",
      "Feature extraction from articles",
      "ML model training and evaluation",
      "Real-time news verification",
      "Web interface for easy access",
      "Classification accuracy metrics"
    ],
    icon: <AlertTriangle className="h-8 w-8 text-primary" />,
    category: "Machine Learning",
    status: "Completed"
  },
  {
    title: "E-Commerce Website",
    description: "A responsive and modern e-commerce frontend using HTML, CSS, and JavaScript. Features product listings, cart functionality, and interactive UI with smooth animations and user-friendly design.",
    technologies: ["HTML", "CSS", "JavaScript", "Responsive Design", "DOM Manipulation"],
    features: [
      "Product catalog with search and filtering",
      "Shopping cart functionality",
      "Responsive design for all devices",
      "Interactive user interface",
      "Modern CSS animations"
    ],
    icon: <ShoppingCart className="h-8 w-8 text-primary" />,
    category: "Web Development",
    status: "Completed"
  }
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A showcase of my work and contributions to web development
          </p>
        </div>

        {/* Main Projects */}
        <div className="grid lg:grid-cols-1 gap-8 mb-16">
          {projects.map((project, index) => (
            <Card key={index} className="shadow-elegant hover:shadow-glow transition-all duration-300 group">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                      {project.icon}
                    </div>
                    <div>
                      <CardTitle className="text-xl text-foreground">{project.title}</CardTitle>
                      <div className="flex items-center space-x-2 mt-2">
                        <Badge variant="secondary">{project.category}</Badge>
                        <Badge variant={project.status === 'Completed' ? 'default' : 'secondary'}>
                          {project.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground text-base mb-6 leading-relaxed">
                  {project.description}
                </CardDescription>
                
                {project.features && (
                  <div className="mb-6">
                    <h4 className="font-semibold text-foreground mb-3">Key Features:</h4>
                    <ul className="grid md:grid-cols-2 gap-2">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="text-muted-foreground text-sm flex items-center">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mb-6">
                  <h4 className="font-semibold text-foreground mb-3">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-3">
                  <Button variant="outline" size="sm">
                    <Github className="h-4 w-4 mr-2" />
                    View Code
                  </Button>
                  <Button variant="outline" size="sm">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Live Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
