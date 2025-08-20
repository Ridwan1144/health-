// Mock data for n8n clone
export const mockWorkflowData = {
  id: "workflow-1",
  name: "Customer Onboarding Automation",
  nodes: [
    {
      id: "node-1",
      type: "webhook",
      label: "Webhook Trigger",
      icon: "webhook",
      position: { x: 100, y: 200 },
      data: {
        method: "POST",
        path: "/onboarding"
      },
      connections: ["node-2"]
    },
    {
      id: "node-2", 
      type: "function",
      label: "Process Data",
      icon: "code",
      position: { x: 350, y: 200 },
      data: {
        code: "return { user: items[0].json.user, email: items[0].json.email };"
      },
      connections: ["node-3", "node-4"]
    },
    {
      id: "node-3",
      type: "email",
      label: "Send Welcome Email",
      icon: "mail",
      position: { x: 600, y: 150 },
      data: {
        to: "{{ $json.email }}",
        subject: "Welcome to our platform!",
        body: "Welcome {{ $json.user }}!"
      },
      connections: ["node-5"]
    },
    {
      id: "node-4",
      type: "database",
      label: "Save to Database",
      icon: "database",
      position: { x: 600, y: 250 },
      data: {
        table: "users",
        operation: "insert"
      },
      connections: ["node-5"]
    },
    {
      id: "node-5",
      type: "slack",
      label: "Notify Team",
      icon: "slack",
      position: { x: 850, y: 200 },
      data: {
        channel: "#onboarding",
        message: "New user {{ $json.user }} has been onboarded!"
      },
      connections: []
    }
  ],
  connections: [
    { from: "node-1", to: "node-2" },
    { from: "node-2", to: "node-3" },
    { from: "node-2", to: "node-4" },
    { from: "node-3", to: "node-5" },
    { from: "node-4", to: "node-5" }
  ]
};

export const nodeTypes = [
  {
    category: "Triggers",
    nodes: [
      { type: "webhook", label: "Webhook", icon: "webhook", description: "Receive HTTP requests" },
      { type: "schedule", label: "Schedule", icon: "calendar", description: "Run on a schedule" },
      { type: "email", label: "Email Trigger", icon: "mail", description: "Trigger on email receipt" }
    ]
  },
  {
    category: "Actions", 
    nodes: [
      { type: "http", label: "HTTP Request", icon: "globe", description: "Make HTTP requests" },
      { type: "email", label: "Send Email", icon: "mail", description: "Send emails" },
      { type: "database", label: "Database", icon: "database", description: "Database operations" },
      { type: "function", label: "Function", icon: "code", description: "Execute JavaScript code" }
    ]
  },
  {
    category: "Integrations",
    nodes: [
      { type: "slack", label: "Slack", icon: "slack", description: "Slack integration" },
      { type: "github", label: "GitHub", icon: "github", description: "GitHub integration" },
      { type: "google", label: "Google Sheets", icon: "sheets", description: "Google Sheets integration" },
      { type: "notion", label: "Notion", icon: "notion", description: "Notion integration" }
    ]
  }
];

export const mockExecutions = [
  {
    id: "exec-1",
    status: "success",
    startTime: "2025-01-20T10:30:00Z",
    endTime: "2025-01-20T10:30:05Z",
    duration: 5000
  },
  {
    id: "exec-2", 
    status: "error",
    startTime: "2025-01-20T09:15:00Z",
    endTime: "2025-01-20T09:15:03Z",
    duration: 3000,
    error: "Connection timeout"
  },
  {
    id: "exec-3",
    status: "running",
    startTime: "2025-01-20T11:00:00Z",
    duration: null
  }
];