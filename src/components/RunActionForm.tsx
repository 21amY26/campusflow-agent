import React,{ useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Upload, Play, FileText } from 'lucide-react';

interface RunActionFormProps {
  selectedTemplate?: any;
}

export function RunActionForm({ selectedTemplate }: RunActionFormProps) {
  const [formData, setFormData] = useState<any>({
    workflowName: selectedTemplate?.title || '',
    description: '',
    file: null,
    priority: 'medium',
    notifyOnComplete: true,
    // Absence Approval specific
    absenceDate: '',
    className: '',
    teacherEmail: '',
    reason: '',
    // Quiz Generation specific
    materials: '',
    quizDate: '',
    quizTime: ''
  });

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) setFormData((prev: any) => ({ ...prev, file }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submitting workflow:', formData);
  };

  // Template-specific fields
  const renderTemplateFields = () => {
    switch (selectedTemplate?.id) {
      case 'absence-approval':
        return (
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle>Absence Details</CardTitle>
              <CardDescription>Provide details for your absence request</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="absence-date">Date of Absence</Label>
                <Input
                  id="absence-date"
                  type="date"
                  value={formData.absenceDate}
                  onChange={(e) => setFormData({ ...formData, absenceDate: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="class-name">Class</Label>
                <Input
                  id="class-name"
                  placeholder="Enter class/course name"
                  value={formData.className}
                  onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="teacher-email">Teacher’s Email</Label>
                <Input
                  id="teacher-email"
                  type="email"
                  placeholder="Enter teacher’s email"
                  value={formData.teacherEmail}
                  onChange={(e) => setFormData({ ...formData, teacherEmail: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="reason">Reason</Label>
                <Textarea
                  id="reason"
                  placeholder="Enter reason for absence"
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="absence-file">Proof</Label>
                <Input type="file" onChange={handleFileUpload} />
              </div>
            </CardContent>
          </Card>
        );

      case 'quiz-transcript':
        return (
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle>Quiz Details</CardTitle>
              <CardDescription>Set parameters for quiz generation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="materials">Lecture Materials</Label>
                <Input
                  id="materials"
                  type="file"
                  onChange={handleFileUpload}
                />
              </div>
              <div>
                <Label htmlFor="quiz-date">Quiz Date</Label>
                <Input
                  id="quiz-date"
                  type="date"
                  value={formData.quizDate}
                  onChange={(e) => setFormData({ ...formData, quizDate: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="quiz-time">Quiz Time</Label>
                <Input
                  id="quiz-time"
                  type="time"
                  value={formData.quizTime}
                  onChange={(e) => setFormData({ ...formData, quizTime: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex-1 p-8 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Run Workflow Action</h1>
          <p className="text-gray-600">
            Configure and execute your workflow with the parameters below
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Common Workflow Config */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="w-5 h-5 text-blue-600" />
                Workflow Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="workflow-name">Workflow Name</Label>
                <Input
                  id="workflow-name"
                  value={formData.workflowName}
                  onChange={(e) => setFormData({ ...formData, workflowName: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="priority">Priority</Label>
                <Select
                  value={formData.priority}
                  onValueChange={(value) => setFormData({ ...formData, priority: value })}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Template-specific fields */}
          {renderTemplateFields()}

          {/* Advanced Options */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle>Advanced Options</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.notifyOnComplete}
                  onChange={(e) => setFormData({ ...formData, notifyOnComplete: e.target.checked })}
                />
                <Label>Send notification when workflow completes</Label>
              </div>
            </CardContent>
          </Card>

          {/* Buttons */}
          <div className="flex justify-end gap-4">
            <Button variant="outline" type="button">Save as Draft</Button>
            <Button type="submit" className="bg-gradient-to-r from-blue-600 to-red-600">
              Execute Workflow
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}