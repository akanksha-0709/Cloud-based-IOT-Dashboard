import React, { useState } from 'react';
import { Calendar, Clock, GitBranch, Database, Cloud, Monitor, CheckCircle } from 'lucide-react';
import MQTTLiveData from './MQTTLiveData';
import DeviceDataChart from './DeviceDataChart';

interface Task {
  id: string;
  title: string;
  description: string;
  timeEstimate: string;
  dependencies: string[];
  tools: string[];
  deliverables: string[];
  phase: string;
  priority: 'high' | 'medium' | 'low';
  status: 'todo' | 'progress' | 'done';
}

const initialTasks: Task[] = [
  {
    id: '8.1',
    title: 'Unit Testing',
    description: 'Write unit tests for frontend components and backend API functions',
    timeEstimate: '3-4 days',
    dependencies: ['7.2'],
    tools: ['Jest', 'React Testing Library', 'Vitest', 'GitHub Copilot'],
    deliverables: ['Frontend Unit Tests', 'Backend Unit Tests', 'Test Coverage Report'],
    phase: 'Testing',
    priority: 'medium',
    status: 'todo'
  },
  {
    id: '8.2',
    title: 'Integration Testing',
    description: 'Test API integrations, database operations, and external service connections',
    timeEstimate: '2-3 days',
    dependencies: ['8.1'],
    tools: ['Supertest', 'AWS SDK Mocks', 'Test Containers'],
    deliverables: ['API Integration Tests', 'Database Tests', 'AWS Service Tests'],
    phase: 'Testing',
    priority: 'medium',
    status: 'todo'
  },
  {
    id: '8.3',
    title: 'End-to-End Testing',
    description: 'Implement E2E tests covering complete user workflows',
    timeEstimate: '2-3 days',
    dependencies: ['8.2'],
    tools: ['Playwright', 'Cypress', 'GitHub Actions'],
    deliverables: ['E2E Test Suite', 'User Journey Tests', 'Automated Test Reports'],
    phase: 'Testing',
    priority: 'medium',
    status: 'todo'
  }
];

function getStatusColor(status: string) {
  switch (status) {
    case 'todo': return 'bg-slate-100 border-slate-300';
    case 'progress': return 'bg-blue-50 border-blue-300';
    case 'done': return 'bg-green-50 border-green-300';
    default: return 'bg-gray-100 border-gray-300';
  }
}

function getPriorityColor(priority: string) {
  switch (priority) {
    case 'high': return 'bg-red-100 text-red-800 border-red-200';
    case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'low': return 'bg-green-100 text-green-800 border-green-200';
    default: return 'bg-gray-100 text-gray-800 border-gray-200';
  }
}

interface TaskCardProps {
  task: Task;
  onMove: (taskId: string, newStatus: Task['status']) => void;
}

function TaskCard({ task, onMove }: TaskCardProps) {
  return (
    <div className={`border-2 rounded-lg p-4 ${getStatusColor(task.status)} hover:shadow-md transition-shadow`}>
      <div className="flex justify-between items-start mb-2">
        <div className="text-xs font-mono text-gray-500 bg-white px-2 py-1 rounded">{task.id}</div>
        <span className={`text-xs px-2 py-1 rounded-full border ${getPriorityColor(task.priority)}`}>{task.priority}</span>
      </div>
      <h3 className="font-semibold text-gray-900 mb-2 text-sm leading-tight">{task.title}</h3>
      <p className="text-xs text-gray-600 mb-3 line-clamp-2">{task.description}</p>
      <div className="space-y-2 mb-3">
        <div className="flex items-center gap-1 text-xs text-gray-500"><Clock className="w-3 h-3" />{task.timeEstimate}</div>
        <div className="flex items-center gap-1 text-xs text-gray-500"><Database className="w-3 h-3" />{task.phase}</div>
        {task.dependencies.length > 0 && (
          <div className="text-xs text-gray-500"><span className="font-medium">Depends on:</span> {task.dependencies.join(', ')}</div>
        )}
      </div>
      <div className="mb-3">
        <div className="text-xs text-gray-500 mb-1">Tools:</div>
        <div className="flex flex-wrap gap-1">
          {task.tools.slice(0, 3).map((tool, index) => (
            <span key={index} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{tool}</span>
          ))}
          {task.tools.length > 3 && (
            <span className="text-xs text-gray-500">+{task.tools.length - 3} more</span>
          )}
        </div>
      </div>
      <div className="mb-3">
        <div className="text-xs text-gray-500 mb-1">Deliverables:</div>
        <ul className="text-xs text-gray-600 space-y-1">
          {task.deliverables.slice(0, 2).map((deliverable, index) => (
            <li key={index} className="flex items-start gap-1"><span className="w-1 h-1 bg-gray-400 rounded-full mt-1.5"></span>{deliverable}</li>
          ))}
          {task.deliverables.length > 2 && (
            <li className="text-xs text-gray-500">+{task.deliverables.length - 2} more</li>
          )}
        </ul>
      </div>
      <div className="flex gap-2">
        {task.status !== 'todo' && (
          <button onClick={() => onMove(task.id, 'todo')} className="text-xs bg-slate-200 text-slate-700 px-2 py-1 rounded hover:bg-slate-300">To Do</button>
        )}
        {task.status !== 'progress' && (
          <button onClick={() => onMove(task.id, 'progress')} className="text-xs bg-blue-200 text-blue-700 px-2 py-1 rounded hover:bg-blue-300">In Progress</button>
        )}
        {task.status !== 'done' && (
          <button onClick={() => onMove(task.id, 'done')} className="text-xs bg-green-200 text-green-700 px-2 py-1 rounded hover:bg-green-300">Done</button>
        )}
      </div>
    </div>
  );
}

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [selectedPhase, setSelectedPhase] = useState<string>('All');

  const phases = ['All', ...Array.from(new Set(tasks.map(task => task.phase)))];

  const moveTask = (taskId: string, newStatus: Task['status']) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, status: newStatus } : task
    ));
  };

  const filteredTasks = selectedPhase === 'All'
    ? tasks
    : tasks.filter(task => task.phase === selectedPhase);

  const todoTasks = filteredTasks.filter(task => task.status === 'todo');
  const progressTasks = filteredTasks.filter(task => task.status === 'progress');
  const doneTasks = filteredTasks.filter(task => task.status === 'done');

  const totalEstimatedDays = tasks.length * 2; // Rough estimate
  const completedTasks = tasks.filter(task => task.status === 'done').length;
  const progressPercentage = (completedTasks / tasks.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          {/* Live IoT Data Section */}
          <MQTTLiveData />
          {/* Device Data Chart Section */}
          <DeviceDataChart />
          <h1 className="text-4xl font-bold text-gray-900 mb-4 flex items-center gap-3">
            <Cloud className="text-blue-600" />
            Cloud-Based IoT Dashboard Project Plan
          </h1>
          {/* Project Overview */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{tasks.length}</div>
                <div className="text-sm text-gray-600">Total Tasks</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{completedTasks}</div>
                <div className="text-sm text-gray-600">Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{totalEstimatedDays} days</div>
                <div className="text-sm text-gray-600">Est. Duration</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{Math.round(progressPercentage)}%</div>
                <div className="text-sm text-gray-600">Complete</div>
              </div>
            </div>
            <div className="mt-4 bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
          {/* Phase Filter */}
          <div className="flex flex-wrap gap-2 mb-6">
            {phases.map(phase => (
              <button
                key={phase}
                onClick={() => setSelectedPhase(phase)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedPhase === phase
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                {phase}
              </button>
            ))}
          </div>
        </div>
        {/* Kanban Board */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* To Do Column */}
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-slate-500" />
                To Do ({todoTasks.length})
              </h2>
            </div>
            <div className="space-y-3 max-h-[800px] overflow-y-auto">
              {todoTasks.map(task => (
                <TaskCard key={task.id} task={task} onMove={moveTask} />
              ))}
            </div>
          </div>
          {/* In Progress Column */}
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Monitor className="w-5 h-5 text-blue-500" />
                In Progress ({progressTasks.length})
              </h2>
            </div>
            <div className="space-y-3 max-h-[800px] overflow-y-auto">
              {progressTasks.map(task => (
                <TaskCard key={task.id} task={task} onMove={moveTask} />
              ))}
            </div>
          </div>
          {/* Done Column */}
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                Done ({doneTasks.length})
              </h2>
            </div>
            <div className="space-y-3 max-h-[800px] overflow-y-auto">
              {doneTasks.map(task => (
                <TaskCard key={task.id} task={task} onMove={moveTask} />
              ))}
            </div>
          </div>
        </div>
        {/* Project Timeline */}
        <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <GitBranch className="w-6 h-6 text-purple-600" />
            Recommended Development Approach
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Key Recommendations:</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2"></span>Use GitHub Copilot to accelerate coding across all development phases</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2"></span>Implement CI/CD early to enable continuous integration and deployment</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2"></span>Set up monitoring and logging from the beginning of deployment</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2"></span>Use Bolt features for task tracking and milestone management</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Critical Dependencies:</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2"></span>AWS IoT Core setup must be completed before device integration</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2"></span>DynamoDB schema finalization blocks backend API development</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2"></span>UI/UX design completion enables efficient frontend development</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2"></span>Backend API completion required for frontend integration</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;