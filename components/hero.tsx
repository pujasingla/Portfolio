"use client";
import { Button } from '@/components/ui/button'
import {Github, Linkedin, Mail, Download, ExternalLink} from 'lucide-react'

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-4">
            Hi, I'm <span className="text-blue-600">Puja Singla</span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 mb-6">
            AI Software Engineer & Full-Stack Developer
          </p>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-8">
            MS Computer Science student at Columbia University with expertise in AI/ML, 
            full-stack development, and cloud technologies. Passionate about building 
            innovative solutions that make a difference.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <Button size="lg" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            <Mail className="mr-2 h-4 w-4" />
            Get In Touch
          </Button>
          <Button asChild variant="outline" size="lg">
            <a
                href="https://drive.google.com/file/d/10J6nP0dX4s2XqoGHRFWpoPwkF4znfdtN/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              View Resume
            </a>
          </Button>

        </div>

        <div className="flex justify-center space-x-6">
          <a
            href="https://github.com/pujasingla"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            <Github className="h-6 w-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/puja-singla/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            <Linkedin className="h-6 w-6" />
          </a>
          <a
            href="mailto:ps3467@columbia.edu"
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            <Mail className="h-6 w-6" />
          </a>
        </div>
      </div>
    </section>
  )
}
