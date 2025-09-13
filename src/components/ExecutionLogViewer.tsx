import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  ChevronDown, 
  ChevronRight, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  MoreHorizontal
} from 'lucide-react';

interface LogEntry {
  id: string;
  workflowName: string;
  status: 'running' | 'completed' | 'failed' | 'pending';
  startTime: string;
  endTime?: string;
  duration?: string;
  details: LogDetail[];
}

interface LogDetail {
  timestamp: string;
  step: string;
  message: string;
  status: 'success' | 'error' | 'warning' | 'info';
}

export function ExecutionLogViewer() {
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  const mockLogs: LogEntry[] = [
    {
      id: '1',
      workflowName: 'Quiz from Transcript',
      status: 'completed',
      startTime: '2024-01-15 10:30:00',
      endTime: '2024-01-15 10:32:15',
      duration: '2m 15s',
      details: [
        {
          timestamp: '10:30:00',
          step: 'File Upload',
          message: 'Transcript file uploaded successfully (lecture_01.pdf)',
          status: 'success'
        },
        {
          timestamp: '10:30:15',
          step: 'Text Extraction',
          message: 'Extracting text from PDF document',
          status: 'info'
        },
        {
          timestamp: '10:31:00',
          step: 'AI Processing',
          message: 'Generating quiz questions using AI model',
          status: 'info'
        },
        {
          timestamp: '10:32:15',
          step: 'Output Generation',
          message: 'Quiz generated with 10 questions',
          status: 'success'
        }
      ]
    },
    {
      id: '2',
      workflowName: 'Absence Approval',
      status: 'running',
      startTime: '2024-01-15 11:15:00',
      details: [
        {
          timestamp: '11:15:00',
          step: 'Request Validation',
          message: 'Validating absence request form',
          status: 'success'
        },
        {
          timestamp: '11:15:30',
          step: 'Faculty Notification',
          message: 'Sending notification to course instructor',
          status: 'info'
        }
      ]
    },
    {
      id: '3',
      workflowName: 'Study Group Setup',
      status: 'failed',
      startTime: '2024-01-15 09:45:00',
      endTime: '2024-01-15 09:47:30',
      duration: '2m 30s',
      details: [
        {
          timestamp: '09:45:00',
          step: 'Student Matching',
          message: 'Finding compatible students for study group',
          status: 'info'
        },
        {
          timestamp: '09:46:15',
          step: 'Schedule Coordination',
          message: 'Checking student availability',
          status: 'warning'
        },
        {
          timestamp: '09:47:30',
          step: 'Group Creation',
          message: 'Failed to create group: Insufficient participants',
          status: 'error'
        }
      ]
    }
  ];

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRows(newExpanded);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'running':
        return <Clock className="w-4 h-4 text-blue-500" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-500" />;
      case 'pending':
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      completed: 'bg-green-100 text-green-800',
      running: 'bg-blue-100 text-blue-800',
      failed: 'bg-red-100 text-red-800',
      pending: 'bg-yellow-100 text-yellow-800'
    };

    return (
      <Badge className={`${variants[status as keyof typeof variants]} border-0`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  return (
    <div className="flex-1 p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Execution Logs</h1>
          <p className="text-gray-600">Monitor and track the progress of your workflow executions</p>
        </div>

        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle>Recent Executions</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="text-left py-3 px-6 font-medium text-gray-900">Workflow</th>
                    <th className="text-left py-3 px-6 font-medium text-gray-900">Status</th>
                    <th className="text-left py-3 px-6 font-medium text-gray-900">Start Time</th>
                    <th className="text-left py-3 px-6 font-medium text-gray-900">Duration</th>
                    <th className="text-left py-3 px-6 font-medium text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockLogs.map((log, index) => (
                    <React.Fragment key={log.id}>
                      <tr 
                        className={`border-b hover:bg-gray-50 ${index % 2 === 0 ? 'bg-white' : 'bg-blue-50/30'}`}
                      >
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => toggleExpanded(log.id)}
                              className="text-gray-400 hover:text-gray-600"
                            >
                              {expandedRows.has(log.id) ? (
                                <ChevronDown className="w-4 h-4" />
                              ) : (
                                <ChevronRight className="w-4 h-4" />
                              )}
                            </button>
                            <span className="font-medium">{log.workflowName}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(log.status)}
                            {getStatusBadge(log.status)}
                          </div>
                        </td>
                        <td className="py-4 px-6 text-gray-600">{log.startTime}</td>
                        <td className="py-4 px-6 text-gray-600">{log.duration || 'In progress'}</td>
                        <td className="py-4 px-6">
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                      
                      {expandedRows.has(log.id) && (
                        <tr key={`${log.id}-details`}>
                          <td colSpan={5} className="bg-gray-50 border-b">
                            <div className="p-6">
                              <h4 className="font-medium mb-4">Execution Details</h4>
                              <div className="space-y-3">
                                {log.details.map((detail, idx) => (
                                  <div key={`${log.id}-detail-${idx}`} className="flex items-start gap-3 p-3 bg-white rounded-lg">
                                    <div className="text-xs text-gray-500 font-mono mt-1 w-16">
                                      {detail.timestamp}
                                    </div>
                                    <div className="flex-1">
                                      <div className="flex items-center gap-2 mb-1">
                                        <span className="font-medium text-sm">{detail.step}</span>
                                        <Badge 
                                          variant="outline" 
                                          className={`text-xs ${
                                            detail.status === 'success' ? 'border-green-200 text-green-700' :
                                            detail.status === 'error' ? 'border-red-200 text-red-700' :
                                            detail.status === 'warning' ? 'border-yellow-200 text-yellow-700' :
                                            'border-blue-200 text-blue-700'
                                          }`}
                                        >
                                          {detail.status}
                                        </Badge>
                                      </div>
                                      <p className="text-sm text-gray-600">{detail.message}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}