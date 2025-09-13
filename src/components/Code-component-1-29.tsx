import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { 
  Check, 
  X, 
  Clock, 
  User, 
  Calendar,
  FileText,
  AlertCircle
} from 'lucide-react';

interface ApprovalRequest {
  id: string;
  studentName: string;
  studentId: string;
  requestType: string;
  subject: string;
  description: string;
  submittedDate: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'approved' | 'rejected';
  dueDate?: string;
}

export function ApprovalDashboard() {
  const [requests, setRequests] = useState<ApprovalRequest[]>([
    {
      id: '1',
      studentName: 'Sarah Johnson',
      studentId: 'STU001',
      requestType: 'Absence Request',
      subject: 'Medical Appointment',
      description: 'Request for absence on Jan 20th due to scheduled medical appointment. Doctor\'s note attached.',
      submittedDate: '2024-01-15',
      priority: 'medium',
      status: 'pending',
      dueDate: '2024-01-18'
    },
    {
      id: '2',
      studentName: 'Michael Chen',
      studentId: 'STU002',
      requestType: 'Extension Request',
      subject: 'Assignment Extension - CS101',
      description: 'Requesting 3-day extension for final project due to family emergency.',
      submittedDate: '2024-01-14',
      priority: 'high',
      status: 'pending',
      dueDate: '2024-01-17'
    },
    {
      id: '3',
      studentName: 'Emily Rodriguez',
      studentId: 'STU003',
      requestType: 'Grade Appeal',
      subject: 'Midterm Exam Review',
      description: 'Requesting review of midterm exam grade. Believe there was an error in scoring.',
      submittedDate: '2024-01-13',
      priority: 'medium',
      status: 'pending'
    },
    {
      id: '4',
      studentName: 'David Kim',
      studentId: 'STU004',
      requestType: 'Course Override',
      subject: 'Advanced Physics Enrollment',
      description: 'Requesting override to enroll in Advanced Physics despite not meeting prerequisites.',
      submittedDate: '2024-01-12',
      priority: 'low',
      status: 'approved'
    },
    {
      id: '5',
      studentName: 'Lisa Thompson',
      studentId: 'STU005',
      requestType: 'Lab Makeup',
      subject: 'Chemistry Lab Session',
      description: 'Missed lab session due to illness. Requesting makeup session.',
      submittedDate: '2024-01-11',
      priority: 'urgent',
      status: 'rejected'
    }
  ]);

  const handleApproval = (id: string, approved: boolean) => {
    setRequests(prev => 
      prev.map(req => 
        req.id === id 
          ? { ...req, status: approved ? 'approved' : 'rejected' }
          : req
      )
    );
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'low':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 border"><Clock className="w-3 h-3 mr-1" />Pending</Badge>;
      case 'approved':
        return <Badge className="bg-green-100 text-green-800 border-green-200 border"><Check className="w-3 h-3 mr-1" />Approved</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 border-red-200 border"><X className="w-3 h-3 mr-1" />Rejected</Badge>;
      default:
        return null;
    }
  };

  const pendingRequests = requests.filter(req => req.status === 'pending');
  const processedRequests = requests.filter(req => req.status !== 'pending');

  return (
    <div className="flex-1 p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Approval Dashboard</h1>
          <p className="text-gray-600">Review and manage student requests requiring faculty approval</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Pending Requests</p>
                  <p className="text-2xl font-semibold text-gray-900">{pendingRequests.length}</p>
                </div>
                <div className="bg-yellow-100 p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Approved Today</p>
                  <p className="text-2xl font-semibold text-green-600">3</p>
                </div>
                <div className="bg-green-100 p-3 rounded-lg">
                  <Check className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Urgent</p>
                  <p className="text-2xl font-semibold text-red-600">1</p>
                </div>
                <div className="bg-red-100 p-3 rounded-lg">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Avg. Response Time</p>
                  <p className="text-2xl font-semibold text-blue-600">2.3h</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-lg">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pending Requests */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Pending Approvals</h2>
          <div className="space-y-4">
            {pendingRequests.map((request) => (
              <Card key={request.id} className="border-0 shadow-md">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-blue-100 text-blue-600">
                          {request.studentName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg">{request.subject}</CardTitle>
                        <CardDescription className="flex items-center gap-4 mt-1">
                          <span className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {request.studentName} ({request.studentId})
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {request.submittedDate}
                          </span>
                          {request.dueDate && (
                            <span className="flex items-center gap-1 text-red-600">
                              <Clock className="w-4 h-4" />
                              Due: {request.dueDate}
                            </span>
                          )}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={`${getPriorityColor(request.priority)} border`}>
                        {request.priority.toUpperCase()}
                      </Badge>
                      <Badge variant="outline">{request.requestType}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{request.description}</p>
                  <div className="flex gap-3">
                    <Button 
                      onClick={() => handleApproval(request.id, true)}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Approve
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => handleApproval(request.id, false)}
                      className="border-red-200 text-red-600 hover:bg-red-50"
                    >
                      <X className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                    <Button variant="outline">
                      <FileText className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Decisions */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Decisions</h2>
          <Card className="border-0 shadow-md">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="text-left py-3 px-6 font-medium text-gray-900">Student</th>
                      <th className="text-left py-3 px-6 font-medium text-gray-900">Request Type</th>
                      <th className="text-left py-3 px-6 font-medium text-gray-900">Subject</th>
                      <th className="text-left py-3 px-6 font-medium text-gray-900">Status</th>
                      <th className="text-left py-3 px-6 font-medium text-gray-900">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {processedRequests.map((request, index) => (
                      <tr 
                        key={request.id}
                        className={`border-b hover:bg-gray-50 ${index % 2 === 0 ? 'bg-white' : 'bg-blue-50/30'}`}
                      >
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            <Avatar className="w-8 h-8">
                              <AvatarFallback className="bg-gray-100 text-gray-600 text-sm">
                                {request.studentName.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <span className="font-medium">{request.studentName}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-gray-600">{request.requestType}</td>
                        <td className="py-4 px-6 text-gray-600">{request.subject}</td>
                        <td className="py-4 px-6">{getStatusBadge(request.status)}</td>
                        <td className="py-4 px-6 text-gray-600">{request.submittedDate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}