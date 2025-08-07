import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function Skills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: ['Java', 'Python', 'C#', 'C', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'HTML5/CSS3']
    },
    {
      title: 'Frameworks & Libraries',
      skills: ['ASP.NET MVC', 'Flask', 'Spring Boot', 'FastAPI', 'Angular', 'ReactJS', 'Bootstrap', 'Tailwind CSS', 'Material-UI', 'KnockoutJS', 'jQuery']
    },
    {
      title: 'AI/ML & Data Science',
      skills: ['TensorFlow', 'Keras', 'NumPy', 'Pandas', 'Matplotlib', 'LLM Agents', 'RAG', 'Conversational AI', 'Neural Networks']
    },
    {
      title: 'Cloud & DevOps',
      skills: ['AWS (EC2, RDS, Lambda, S3)', 'Google Cloud Platform', 'Docker', 'GitHub Actions', 'REST APIs']
    },
    {
      title: 'Databases & Tools',
      skills: ['PostgreSQL', 'MySQL', 'Supabase', 'Git', 'JUnit', 'Mockito']
    }
  ]

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Technical Skills</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A comprehensive toolkit spanning full-stack development, AI/ML, and cloud technologies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Card key={index} className="h-full">
              <CardHeader>
                <CardTitle className="text-lg text-gray-900">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge key={skillIndex} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
