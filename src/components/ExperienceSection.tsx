import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Briefcase, GraduationCap, Trophy, Award, Calendar, MapPin } from 'lucide-react';

const education = [
  {
    degree: "B.E. Information Science Engineering",
    institution: "East Point College of Engineering and Technology",
    location: "Bangalore",
    duration: "3rd Year",
    cgpa: "7.6 CGPA",
    icon: <GraduationCap className="h-6 w-6 text-primary" />
  },
  {
    degree: "PUC (Computer Science)",
    institution: "New Horizon PU College",
    location: "Bangalore",
    duration: "Completed",
    cgpa: "79%",
    icon: <GraduationCap className="h-6 w-6 text-primary" />
  },
  {
    degree: "10th Grade (CBSE)",
    institution: "Sri Chaitanya Techno School",
    location: "Bangalore",
    duration: "Completed",
    cgpa: "70%",
    icon: <GraduationCap className="h-6 w-6 text-primary" />
  }
];

const experience = [
  {
    title: "Web Development Intern",
    company: "Yhills (MSME-Govt of India)",
    duration: "Mar 2025 - May 2025",
    type: "Internship",
    description: "Completed certified internship in web development, building responsive websites with modern frameworks and collaborating with teams to solve client challenges.",
    achievements: [
      "Built responsive websites with modern frameworks",
      "Collaborated with teams to solve client challenges",
      "Gained hands-on experience in professional web development",
      "Received certification upon successful completion"
    ],
    skills: ["Web Development", "Modern Frameworks", "Team Collaboration", "Client Solutions"],
    icon: <Briefcase className="h-6 w-6 text-primary" />
  }
];

const hackathons = [
  {
    name: "Gradiant Hackathon",
    organizer: "BMS College of Engineering",
    location: "Bangalore",
    role: "UI/UX Designer & Frontend Lead",
    focus: "Real-world problem solving using Java, HTML, CSS, JS",
    experience: "Team-based agile development, rapid prototyping, innovation",
    skills: ["Java", "HTML", "CSS", "JavaScript", "UI/UX Design", "Team Leadership"],
    achievements: [
      "Led the frontend development team",
      "Designed user-friendly interfaces",
      "Implemented rapid prototyping solutions",
      "Collaborated in agile development environment"
    ],
    icon: <Trophy className="h-6 w-6 text-primary" />
  }
];

const certifications = [
  {
    title: "Web Development Certification",
    issuer: "Yhills",
    type: "Internship Certificate",
    description: "Certified completion of comprehensive web development internship program",
    icon: <Award className="h-6 w-6 text-primary" />
  }
];

export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Experience & Education</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            My academic journey, professional experience, and achievements
          </p>
        </div>

        {/* Education */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-foreground mb-8 flex items-center">
            <GraduationCap className="h-6 w-6 text-primary mr-3" />
            Education
          </h3>
          <div className="grid lg:grid-cols-3 gap-6">
            {education.map((edu, index) => (
              <Card key={index} className="shadow-elegant hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      {edu.icon}
                    </div>
                    <div>
                      <CardTitle className="text-lg text-foreground">{edu.degree}</CardTitle>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="secondary">{edu.duration}</Badge>
                        <Badge variant="outline">{edu.cgpa}</Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground font-medium">{edu.institution}</p>
                  <div className="flex items-center text-muted-foreground text-sm mt-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    {edu.location}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Professional Experience */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-foreground mb-8 flex items-center">
            <Briefcase className="h-6 w-6 text-primary mr-3" />
            Professional Experience
          </h3>
          <div className="space-y-6">
            {experience.map((exp, index) => (
              <Card key={index} className="shadow-elegant hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        {exp.icon}
                      </div>
                      <div>
                        <CardTitle className="text-xl text-foreground">{exp.title}</CardTitle>
                        <p className="text-foreground font-medium">{exp.company}</p>
                        <div className="flex items-center space-x-4 mt-2">
                          <div className="flex items-center text-muted-foreground text-sm">
                            <Calendar className="h-4 w-4 mr-1" />
                            {exp.duration}
                          </div>
                          <Badge variant="secondary">{exp.type}</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground mb-4">
                    {exp.description}
                  </CardDescription>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-foreground mb-2">Key Achievements:</h4>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="text-muted-foreground text-sm flex items-center">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Skills Developed:</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Hackathons */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-foreground mb-8 flex items-center">
            <Trophy className="h-6 w-6 text-primary mr-3" />
            Hackathons & Competitions
          </h3>
          <div className="space-y-6">
            {hackathons.map((hackathon, index) => (
              <Card key={index} className="shadow-elegant hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      {hackathon.icon}
                    </div>
                    <div>
                      <CardTitle className="text-xl text-foreground">{hackathon.name}</CardTitle>
                      <p className="text-foreground font-medium">{hackathon.organizer}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <div className="flex items-center text-muted-foreground text-sm">
                          <MapPin className="h-4 w-4 mr-1" />
                          {hackathon.location}
                        </div>
                        <Badge variant="secondary">{hackathon.role}</Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <p className="text-muted-foreground"><strong>Focus:</strong> {hackathon.focus}</p>
                    <p className="text-muted-foreground"><strong>Experience:</strong> {hackathon.experience}</p>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-foreground mb-2">Key Contributions:</h4>
                    <ul className="space-y-1">
                      {hackathon.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="text-muted-foreground text-sm flex items-center">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {hackathon.skills.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-semibold text-foreground mb-8 flex items-center">
            <Award className="h-6 w-6 text-primary mr-3" />
            Certifications
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="shadow-elegant hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      {cert.icon}
                    </div>
                    <div>
                      <CardTitle className="text-lg text-foreground">{cert.title}</CardTitle>
                      <p className="text-muted-foreground">{cert.issuer}</p>
                      <Badge variant="secondary" className="mt-1">{cert.type}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground">
                    {cert.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};