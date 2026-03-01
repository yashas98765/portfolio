import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Code, Database, Globe, FileCode2, Server, Blocks, Github, Code2, Braces } from 'lucide-react';

const skills = [
  { name: "HTML", icon: <FileCode2 className="h-6 w-6 text-primary" />, color: "bg-orange-50 dark:bg-orange-950/20" },
  { name: "CSS", icon: <Blocks className="h-6 w-6 text-primary" />, color: "bg-blue-50 dark:bg-blue-950/20" },
  { name: "JavaScript", icon: <Code className="h-6 w-6 text-primary" />, color: "bg-yellow-50 dark:bg-yellow-950/20" },
  { name: "React", icon: <Braces className="h-6 w-6 text-primary" />, color: "bg-cyan-50 dark:bg-cyan-950/20" },
  { name: "Node.js", icon: <Server className="h-6 w-6 text-primary" />, color: "bg-green-50 dark:bg-green-950/20" },
  { name: "Express.js", icon: <Server className="h-6 w-6 text-primary" />, color: "bg-gray-50 dark:bg-gray-950/20" },
  { name: "MongoDB", icon: <Database className="h-6 w-6 text-primary" />, color: "bg-green-50 dark:bg-green-950/20" },
  { name: "SQL", icon: <Database className="h-6 w-6 text-primary" />, color: "bg-blue-50 dark:bg-blue-950/20" },
  { name: "Python", icon: <Code2 className="h-6 w-6 text-primary" />, color: "bg-yellow-50 dark:bg-yellow-950/20" },
  { name: "GitHub", icon: <Github className="h-6 w-6 text-primary" />, color: "bg-purple-50 dark:bg-purple-950/20" },
  { name: "VS Code", icon: <Code className="h-6 w-6 text-primary" />, color: "bg-blue-50 dark:bg-blue-950/20" }
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Technical Skills</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <Card key={index} className="shadow-elegant hover:shadow-glow transition-all duration-300 group">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className={`w-12 h-12 rounded-lg ${skill.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {skill.icon}
                </div>
                <Badge variant="secondary" className="text-sm">
                  {skill.name}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};