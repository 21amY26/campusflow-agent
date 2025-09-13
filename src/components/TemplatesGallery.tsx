import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { 
  FileText, 
  UserCheck, 
  Users, 
  ClipboardList,
  BookOpen,
  Calendar
} from 'lucide-react';

interface Template {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  category: 'Academic' | 'Administrative' | 'Social';
  color: string;
}

interface TemplatesGalleryProps {
  onSelectTemplate: (template: Template) => void;
}

export function TemplatesGallery({ onSelectTemplate }: TemplatesGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const templates: Template[] = [
    {
      id: 'quiz-transcript',
      title: 'Quiz from Transcript',
      description: 'Generate quiz questions from lecture transcripts automatically',
      icon: FileText,
      category: 'Academic',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'absence-approval',
      title: 'Absence Approval',
      description: 'Submit and track student absence requests for approval',
      icon: UserCheck,
      category: 'Administrative',
      color: 'from-red-500 to-red-600'
    },
    {
      id: 'study-group',
      title: 'Study Group Setup',
      description: 'Create and organize study groups for courses automatically',
      icon: Users,
      category: 'Social',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'assignment-tracker',
      title: 'Assignment Tracker',
      description: 'Track assignment submissions and due dates across courses',
      icon: ClipboardList,
      category: 'Academic',
      color: 'from-blue-600 to-indigo-600'
    },
    {
      id: 'grade-report',
      title: 'Grade Report Generator',
      description: 'Generate comprehensive grade reports for students',
      icon: BookOpen,
      category: 'Academic',
      color: 'from-green-500 to-emerald-600'
    },
    {
      id: 'event-scheduling',
      title: 'Event Scheduling',
      description: 'Schedule campus events and send notifications to students',
      icon: Calendar,
      category: 'Administrative',
      color: 'from-orange-500 to-red-500'
    }
  ];

  const categories = ['All', 'Academic', 'Administrative', 'Social'];

  // Filter templates based on active category
  const filteredTemplates = activeCategory === 'All' 
    ? templates 
    : templates.filter(template => template.category === activeCategory);

  return (
    <div className="flex-1 p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Workflow Dashboard</h1>
          <p className="text-gray-600">Choose from pre-built templates to automate your campus workflows</p>
        </div>

        <div className="flex gap-4 mb-8">
          {categories.map((category) => (
            <Button
              key={category}
              variant={category === activeCategory ? 'default' : 'outline'}
              onClick={() => setActiveCategory(category)}
              className={category === activeCategory ? 'bg-blue-600 hover:bg-blue-700' : ''}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => {
            const Icon = template.icon;
            return (
              <Card key={template.id} className="hover:shadow-lg transition-shadow duration-200 border-0 shadow-md">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${template.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">{template.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {template.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-700">
                      {template.category}
                    </span>
                    <Button 
                      onClick={() => onSelectTemplate(template)}
                      className="bg-gradient-to-r from-blue-600 to-red-600 hover:from-blue-700 hover:to-red-700"
                    >
                      Select
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}