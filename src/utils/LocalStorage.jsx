const employees = [
  {
    "id": 1,
    "firstName": "Amit",
    "email": "employee1@example.com",
    "password": "123",
    "tasks": [
      {
        "taskTitle": "Prepare Report",
        "taskDescription": "Complete the monthly sales report",
        "taskDate": "2025-08-25",
        "category": "Reports",
        "important": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "active": true   
      },
      {
        "taskTitle": "Team Meeting",
        "taskDescription": "Attend the weekly team sync meeting",
        "taskDate": "2025-08-26",
        "category": "Meetings",
        "important": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "active": true  
      },
      {
        "taskTitle": "Client Follow-up",
        "taskDescription": "Call the client to get feedback on project",
        "taskDate": "2025-08-27",
        "category": "Communication",
        "important": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "active": true  
      }
    ],
    "taskCount": {
      "active": 2,
      "completed": 1,
      "failed": 0,
      "newTask": 1
    }
  },
  {
    "id": 2,
    "firstName": "Priya",
    "email": "employee2@example.com",
    "password": "123",
    "tasks": [
      {
        "taskTitle": "Update Website",
        "taskDescription": "Fix bugs on homepage and update banners",
        "taskDate": "2025-08-25",
        "category": "Development",
        "important": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "active": true  
      },
      {
        "taskTitle": "Documentation",
        "taskDescription": "Update API documentation",
        "taskDate": "2025-08-28",
        "category": "Documentation",
        "important": false,
        "newTask": false,
        "completed": false,
        "failed": false,
        "active": true  
      },
      {
        "taskTitle": "Code Review",
        "taskDescription": "Review teammate's pull request",
        "taskDate": "2025-08-26",
        "category": "Development",
        "important": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "active": true  
      },
      {
        "taskTitle": "Bug Fix",
        "taskDescription": "Resolve login issue",
        "taskDate": "2025-08-29",
        "category": "Development",
        "important": true,
        "newTask": false,
        "completed": false,
        "failed": true,
        "active": true  
      }
    ],
    "taskCount": {
      "active": 2,
      "completed": 1,
      "failed": 1,
      "newTask": 1
    }
  },
  {
    "id": 3,
    "firstName": "Rohit",
    "email": "employee3@example.com",
    "password": "123",
    "tasks": [
      {
        "taskTitle": "Inventory Check",
        "taskDescription": "Verify all stock items",
        "taskDate": "2025-08-25",
        "category": "Operations",
        "important": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "active": true  
      },
      {
        "taskTitle": "Vendor Meeting",
        "taskDescription": "Discuss new supply contract",
        "taskDate": "2025-08-30",
        "category": "Meetings",
        "important": false,
        "newTask": false,
        "completed": false,
        "failed": false,
        "active": true  
      },
      {
        "taskTitle": "Training Session",
        "taskDescription": "Conduct employee training on new software",
        "taskDate": "2025-08-27",
        "category": "Training",
        "important": true,
        "newTask": false,
        "completed": true,
        "failed": false,
        "active": true  
      }
    ],
    "taskCount": {
      "active": 2,
      "completed": 1,
      "failed": 0,
      "newTask": 1
    }
  },
  {
    "id": 4,
    "firstName": "Neha",
    "email": "employee4@example.com",
    "password": "123",
    "tasks": [
      {
        "taskTitle": "Create Presentation",
        "taskDescription": "Prepare slides for management review",
        "taskDate": "2025-08-26",
        "category": "Reports",
        "important": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "active": true  
      },
      {
        "taskTitle": "Email Campaign",
        "taskDescription": "Launch email marketing campaign",
        "taskDate": "2025-08-29",
        "category": "Marketing",
        "important": false,
        "newTask": false,
        "completed": false,
        "failed": false,
        "active": true  
      },
      {
        "taskTitle": "Market Research",
        "taskDescription": "Collect competitor analysis data",
        "taskDate": "2025-08-28",
        "category": "Research",
        "important": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "active": true  
      }
    ],
    "taskCount": {
      "active": 2,
      "completed": 1,
      "failed": 0,
      "newTask": 1
    }
  },
  {
    "id": 5,
    "firstName": "Vikram",
    "email": "employee5@example.com",
    "password": "123",
    "tasks": [
      {
        "taskTitle": "Server Maintenance",
        "taskDescription": "Perform scheduled maintenance",
        "taskDate": "2025-08-25",
        "category": "IT",
        "important": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "active": true  
      },
      {
        "taskTitle": "Security Audit",
        "taskDescription": "Check system vulnerabilities",
        "taskDate": "2025-08-30",
        "category": "Security",
        "important": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "active": true  
      },
      {
        "taskTitle": "System Backup",
        "taskDescription": "Backup production database",
        "taskDate": "2025-08-28",
        "category": "IT",
        "important": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "active": true  
      },
      {
        "taskTitle": "Patch Update",
        "taskDescription": "Deploy latest patches",
        "taskDate": "2025-08-29",
        "category": "IT",
        "important": true,
        "newTask": false,
        "completed": false,
        "failed": true,
        "active": true  
      }
    ],
    "taskCount": {
      "active": 2,
      "completed": 1,
      "failed": 1,
      "newTask": 1
    }
  }
]

  
  const admin = 
    {
      "id": 101,
      "email": "admin@example.com",
      "password": "123"
    }
  

  
  export const Setlocalstorage = () => {
      localStorage.setItem('employees', JSON.stringify(employees))
      localStorage.setItem('admin', JSON.stringify(admin))
  }

  export const Getlocalstorage = () => {
     const employees = JSON.parse(localStorage.getItem('employees')) || []
     const admin =  JSON.parse(localStorage.getItem('admin')) || {}

     return {employees,admin};
  }