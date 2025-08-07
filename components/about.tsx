import { Card, CardContent } from '@/components/ui/card'
import { GraduationCap, MapPin } from 'lucide-react'
import {Award} from 'lucide-react'

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            I'm a passionate software engineer with a strong background in AI/ML and full-stack development, 
            currently pursuing my Master's at Columbia University.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="h-6 w-6 text-blue-600"/>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center">Education</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900">Master of Science in Computer Science</h4>
                  <p className="text-gray-600">Columbia University, New York</p>
                  <p className="text-sm text-gray-500">Aug 2024 - Dec 2025 | GPA: 3.74/4.0</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Bachelor of Technology in CSE</h4>
                  <p className="text-gray-600">SRM Institute of Science and Technology, Chennai</p>
                  <p className="text-sm text-gray-500">Jun 2018 - May 2022 | GPA: 9.71/10</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Location</h3>
              <p className="text-gray-600 mb-4">New York, USA</p>
              <p className="text-sm text-gray-600">
                Currently pursuing MS in Computer Science at Columbia University,
                focusing on AI/ML and full-stack development.
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Award className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Recognition</h3>
              <div className="space-y-2 text-sm">
                <p className="font-medium text-blue-600">Spot Award Winner</p>
                <p className="text-gray-600">Exceptional technical performance</p>
                <p className="font-medium text-blue-600">Published Research</p>
                <p className="text-gray-600">Multimedia Tools & Applications</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
