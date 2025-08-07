import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MapPin, Calendar } from 'lucide-react'

export function Experience() {
  const experiences = [
    {
      title: 'AI Software Engineer',
      company: 'Remod',
      location: 'New York, USA',
      period: 'June 2025 - Present',
      description: 'Built an AI-powered chatbot for home remodeling application using Retrieval-Augmented Generation (RAG) architecture with OpenAI GPT models and Supabase pgvector, enabling accurate multi-modal query handling for expert advice, platform usage, and customer support.',
      technologies: ['OpenAI GPT', 'RAG', 'Supabase', 'pgvector', 'AI Chatbots']
    },
    {
      title: 'Software Engineer',
      company: 'Mayah Design',
      location: 'New York, USA',
      period: 'May 2025 - Present',
      description: 'Designed database schemas integrating lifestyle quiz with a recommendation engine delivering Wayfair product suggestions via enterprise API. Developed business logic to recommend furniture based on room images, accounting for product dimensions, placement positions, and standard inter-item spacing.',
      technologies: ['Spring Boot', 'FastAPI', 'PostgreSQL', 'AWS', 'Recommendation Systems']
    },
    {
      title: 'Software Engineer',
      company: 'Columbia Build Lab',
      location: 'New York, USA',
      period: 'Jan 2025 – May 2025',
      description: 'Spearheaded development of ToothDoc, a dental referral and networking platform, delivering a full stack MVP. Engineered provider networking and referral management features, enhancing user engagement and system usability.',
      technologies: ['React.js', 'AWS S3', 'EC2', 'MySQL', 'RDS', 'CloudFront']
    },
    {
      title: 'Software Engineer',
      company: 'Infinite Computer Solutions',
      location: 'Pune, IN',
      period: 'Aug 2022 - Jul 2024',
      description: 'Developed dashboard features for Xchange RepUI in KnockoutJS, TypeScript, jQuery and SCSS, resulting in a 12% increase in user productivity. Led technical training sessions for 10 senior QA automation engineers. Optimized database system implementation by utilizing efficient query indexing strategies, enhancing application performance by 15%.',
      technologies: ['KnockoutJS', 'TypeScript', 'jQuery', 'SCSS', 'C#', '.NET MVC', 'SQL'],
      achievement: 'Recognized with "Spot Award" for exceptional technical performance and client communication.'
    }
  ]

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Work Experience</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional journey spanning AI development, full-stack engineering, and cloud solutions.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="border-l-4 border-l-blue-600">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <CardTitle className="text-xl text-gray-900">{exp.title}</CardTitle>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="h-4 w-4 mr-1" />
                    {exp.period}
                  </div>
                </div>
                <div className="flex items-center text-gray-600">
                  <span className="font-semibold">{exp.company}</span>
                  <span className="mx-2">•</span>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {exp.location}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">{exp.description}</p>
                {exp.achievement && (
                  <p className="text-green-700 font-medium mb-4">🏆 {exp.achievement}</p>
                )}
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="outline" className="text-xs">
                      {tech}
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
