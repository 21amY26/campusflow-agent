import { useState } from 'react';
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
  const [formData, setFormData] = useState({
    workflowName: selectedTemplate?.title || '',
    description: '',
    file: null as File | null,
    priority: 'medium',
    notifyOnComplete: true
  });

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, file }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submitting workflow:', formData);
    // Here you would typically send the data to your backend
  };

  return (
    <div className="flex-1 p-8 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Run Workflow Action</h1>
          <p className="text-gray-600">Configure and execute your workflow with the parameters below</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Workflow Selection */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="w-5 h-5 text-blue-600" />
                Workflow Configuration
              </CardTitle>
              <CardDescription>
                Set up the basic parameters for your workflow execution
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="workflow-name">Workflow Name</Label>
                <Input
                  id="workflow-name"
                  value={formData.workflowName}
                  onChange={(e) => setFormData(prev => ({ ...prev, workflowName: e.target.value }))}
                  placeholder="Enter workflow name..."
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe what this workflow should accomplish..."
                  className="mt-1"
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="priority">Priority Level</Label>
                <Select value={formData.priority} onValueChange={(value) => setFormData(prev => ({ ...prev, priority: value }))}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* File Upload */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5 text-red-600" />
                File Upload
              </CardTitle>
              <CardDescription>
                Upload files that your workflow needs to process
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                <input
                  type="file"
                  id="file-upload"
                  onChange={handleFileUpload}
                  className="hidden"
                  accept=".pdf,.txt,.docx,.mp3,.mp4"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  {formData.file ? (
                    <div>
                      <p className="text-green-600 font-medium">{formData.file.name}</p>
                      <p className="text-sm text-gray-500">File uploaded successfully</p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-gray-600 font-medium">Click to upload or drag and drop</p>
                      <p className="text-sm text-gray-500">PDF, TXT, DOCX, MP3, MP4 (max 50MB)</p>
                    </div>
                  )}
                </label>
              </div>
            </CardContent>
          </Card>

          {/* Advanced Options */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle>Advanced Options</CardTitle>
              <CardDescription>
                Additional settings for workflow execution
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="notify"
                  checked={formData.notifyOnComplete}
                  onChange={(e) => setFormData(prev => ({ ...prev, notifyOnComplete: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <Label htmlFor="notify">Send notification when workflow completes</Label>
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex justify-end gap-4">
            <Button variant="outline" type="button">
              Save as Draft
            </Button>
            <Button 
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-red-600 hover:from-blue-700 hover:to-red-700 px-8"
            >
              Execute Workflow
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}