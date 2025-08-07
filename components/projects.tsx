// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
// import { Badge } from '@/components/ui/badge'
// import { Button } from '@/components/ui/button'
// import { ExternalLink, Github } from 'lucide-react'
//
// export function Projects() {
//   const projects = [
//     {
//       title: 'SaaS-y Events: Event Management Application',
//       description: 'Architected a microservices-based event management platform using FastAPI (Python), Angular (hosted on Amazon S3), and AWS RDS, with services deployed across AWS EC2 and GCP App Engine. Integrated serverless architecture with AWS Lambda and Amazon SNS for real-time notifications.',
//       technologies: ['FastAPI', 'Python', 'Angular', 'AWS', 'GCP', 'Lambda', 'SNS', 'OAuth', 'JWT'],
//       highlights: ['Microservices Architecture', 'Serverless Integration', 'Real-time Notifications', 'OAuth Authentication']
//     },
//     {
//       title: 'Includify: Elderly & Disability Support Service',
//       description: 'Created a RESTful API service to help ADA compliant organizations list accessible resources with real-time availability. Integrated conversational AI agent from ElevenLabs and Gemini API for automated appointment scheduling through voice-based interaction.',
//       technologies: ['Spring Boot', 'Java', 'GCP App Engine', 'GitHub Actions', 'AI Agents', 'MySQL', 'JUnit', 'Mockito'],
//       highlights: ['87%+ Branch Coverage', 'Voice-based AI Integration', 'ADA Compliance', 'CI/CD Pipeline']
//     },
//     {
//       title: 'Plant Disease Detection Web Application',
//       description: 'Engineered a web application with Flask and deep learning models for real-time plant disease detection. Implemented and compared multiple CNN architectures (VGG16, VGG19, Inception V3, ResNet50, DenseNet 201, MobileNet) achieving 97.35% accuracy with MobileNet.',
//       technologies: ['Flask', 'Python', 'TensorFlow', 'CNN', 'VGG16', 'ResNet50', 'MobileNet'],
//       highlights: ['97.35% Accuracy', 'Multiple CNN Architectures', 'Real-time Detection', 'Published Research'],
//       publication: 'Published in Multimedia Tools and Applications Journal (Volume 83, Issue 4)'
//     }
//   ]
//
//   return (
//     <section id="projects" className="py-20 bg-gray-50">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-16">
//           <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Academic Projects</h2>
//           <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//             Innovative projects showcasing expertise in AI/ML, full-stack development, and cloud technologies.
//           </p>
//         </div>
//
//         <div className="grid lg:grid-cols-2 gap-8">
//           {projects.map((project, index) => (
//             <Card key={index} className="h-full flex flex-col">
//               <CardHeader>
//                 <CardTitle className="text-xl text-gray-900 mb-2">{project.title}</CardTitle>
//               </CardHeader>
//               <CardContent className="flex-1 flex flex-col">
//                 <p className="text-gray-700 mb-4 flex-1">{project.description}</p>
//
//                 {project.highlights && (
//                   <div className="mb-4">
//                     <h4 className="font-semibold text-gray-900 mb-2">Key Highlights:</h4>
//                     <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
//                       {project.highlights.map((highlight, idx) => (
//                         <li key={idx}>{highlight}</li>
//                       ))}
//                     </ul>
//                   </div>
//                 )}
//
//                 {project.publication && (
//                   <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
//                     <p className="text-sm text-green-800 font-medium">📄 {project.publication}</p>
//                   </div>
//                 )}
//
//                 <div className="flex flex-wrap gap-2 mb-4">
//                   {project.technologies.map((tech, techIndex) => (
//                     <Badge key={techIndex} variant="secondary" className="text-xs">
//                       {tech}
//                     </Badge>
//                   ))}
//                 </div>
//
//                 <div className="flex gap-2 mt-auto">
//                   <Button variant="outline" size="sm" className="flex-1">
//                     <Github className="h-4 w-4 mr-2" />
//                     Code
//                   </Button>
//                   <Button variant="outline" size="sm" className="flex-1">
//                     <ExternalLink className="h-4 w-4 mr-2" />
//                     Demo
//                   </Button>
//                 </div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }
'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ExternalLink, Github, Star, Award } from 'lucide-react'
import { useState } from 'react'

export function Projects() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const projects = [
    {
      title: 'SaaS-y Events',
      subtitle: 'Event Management Platform',
      description: 'A comprehensive microservices-based event management platform with real-time notifications and serverless architecture.',
      image: '/Saasy-events.png',
      technologies: ['FastAPI', 'Angular', 'AWS Lambda', 'SNS', 'OAuth','AWS EC2', 'AWS S3', 'AWS RDS','Docker','GCP'],
      highlights: ['Microservices Architecture', 'Real-time Notifications', 'Serverless Integration'],
      color: 'from-purple-500 to-pink-500',
      stats: { users: '1K+', events: '500+', uptime: '99.9%' },
      github:'https://github.com/SaaSy-Pants'
    },
    {
      title: 'Includify',
      subtitle: 'Accessibility Support Service',
      description: 'AI-powered platform helping ADA compliant organizations with voice-based appointment scheduling and resource management.',
      image: '/Includify.png',
      technologies: ['Java','Spring Boot', 'AI Agents', 'ElevenLabs', 'Gemini API','GCP App Engine','Continuous Integration','Github Actions','JWT','MySQL'],
      highlights: ['87%+ Test Coverage', 'Voice AI Integration', 'ADA Compliance'],
      color: 'from-blue-500 to-cyan-500',
      stats: { coverage: '87%', organizations: '50+', accuracy: '95%' },
      github:'https://github.com/Includify'
    },
    {
      title: 'Plant Disease Detection',
      subtitle: 'AI-Powered Agriculture Tool',
      description: 'Deep learning application for real-time plant disease detection using multiple CNN architectures with 97.35% accuracy.',
      image: '/plant-disease-detection-app.png',
      technologies: ['Flask', 'TensorFlow','Keras', 'CNN', 'MobileNet'],
      highlights: ['97.35% Accuracy', 'Multiple CNN Models', 'Published Research'],
      color: 'from-green-500 to-emerald-500',
      stats: { accuracy: '97.35%', models: '6', diseases: '38' },
      github:'https://github.com/pujasingla/Plant_LeafDiseaseDetection',
      publication: true,
      paper:'https://link.springer.com/article/10.1007/s11042-023-18099-3'
    }
  ]

  return (
      <section id="projects" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Innovative solutions showcasing the intersection of AI, full-stack development, and user experience
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
                <Card
                    key={index}
                    className="group hover:shadow-2xl transition-all duration-500 border-0 bg-white overflow-hidden cursor-pointer transform hover:scale-105"
                    onMouseEnter={() => setHoveredProject(index)}
                    onMouseLeave={() => setHoveredProject(null)}
                >
                  {/* Project Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>

                    {/* Publication Badge */}
                    {project.publication && (
                        <div className="absolute top-4 right-4 p-2 bg-yellow-500 rounded-full shadow-lg">
                          <Award className="h-4 w-4 text-white" />
                        </div>
                    )}

                    {/* Stats Overlay — only show if stats exist */}
                    {project.stats && project.title === 'Plant Disease Detection' && (
                        <div className={`absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent transform transition-transform duration-300 ${
                            hoveredProject === index ? 'translate-y-0' : 'translate-y-full'
                        }`}>
                          <div className="flex justify-between text-white text-sm">
                            {Object.entries(project.stats).map(([key, value]) => (
                                <div key={key} className="text-center">
                                  <div className="font-bold">{value}</div>
                                  <div className="capitalize opacity-80">{key}</div>
                                </div>
                            ))}
                          </div>
                        </div>
                    )}

                  </div>

                  <CardContent className="p-6">
                    <div className="mb-4">
                      <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-purple-600 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-purple-600 font-medium text-sm">{project.subtitle}</p>
                    </div>

                    <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                      {project.description}
                    </p>

                    {/* Highlights */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-1">
                        {project.highlights.map((highlight, idx) => (
                            <span key={idx} className="inline-flex items-center text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                        <Star className="h-3 w-3 mr-1 text-yellow-500" />
                              {highlight}
                      </span>
                        ))}
                      </div>
                    </div>

                    {/* Technologies */}
                    <div className="mb-6">
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.map((tech, techIndex) => (
                            <Badge
                                key={techIndex}
                                variant="secondary"
                                className="text-xs bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 border-0"
                            >
                              {tech}
                            </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      {project.github && (
                          <Button
                              size="sm"
                              variant="outline"
                              className="flex-1 border-purple-200 text-purple-600 hover:bg-purple-50"
                              asChild
                          >
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                              <Github className="h-4 w-4 mr-1"/>
                              Code
                            </a>
                          </Button>
                      )}

                      {project.paper && (
                          <Button
                              size="sm"
                              variant="outline"
                              className="flex-1 border-blue-200 text-blue-600 hover:bg-blue-50"
                              asChild
                          >
                            <a href={project.paper} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4 mr-1"/>
                              Publication
                            </a>
                          </Button>
                      )}
                    </div>

                  </CardContent>
                </Card>
            ))}
          </div>
        </div>
      </section>
  )
}
