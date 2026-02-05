import React, { useState } from 'react';
import { Brain, Database, Cpu, Network, Cloud, Smartphone, Bot, Code, FileCode, FileText, Download, ChevronRight, Eye } from 'lucide-react';

const Worksheets = () => {
  const [selectedSubject, setSelectedSubject] = useState(null);

  const subjects = [
    { 
      id: 'daa', 
      name: 'Data Structures & Algorithms', 
      icon: <Brain size={40} />,
      color: '#667eea'
    },
    { 
      id: 'os', 
      name: 'Operating Systems', 
      icon: <Cpu size={40} />,
      color: '#f59e0b'
    },
    { 
      id: 'dbms', 
      name: 'Database Management', 
      icon: <Database size={40} />,
      color: '#10b981'
    },
    { 
      id: 'networks', 
      name: 'Computer Networks', 
      icon: <Network size={40} />,
      color: '#ef4444'
    },
    { 
      id: 'cloud', 
      name: 'Cloud Computing', 
      icon: <Cloud size={40} />,
      color: '#8b5cf6'
    },
    { 
      id: 'iot', 
      name: 'Internet of Things', 
      icon: <Smartphone size={40} />,
      color: '#06b6d4'
    },
    { 
      id: 'ai', 
      name: 'Principles of AI', 
      icon: <Bot size={40} />,
      color: '#f97316'
    },
    { 
      id: 'fullstack', 
      name: 'Full Stack Development', 
      icon: <Code size={40} />,
      color: '#84cc16'
    },
    { 
      id: 'cpp', 
      name: 'C++ Programming', 
      icon: <FileCode size={40} />,
      color: '#6366f1'
    }
  ];

  const worksheets = {
    daa: [
      { id: 1, title: 'Arrays and Strings - Basic Operations', description: 'Practice array manipulation and string operations' },
      { id: 2, title: 'Linked Lists - Implementation', description: 'Create and manipulate singly and doubly linked lists' },
      { id: 3, title: 'Stacks and Queues', description: 'Implement stack and queue data structures' },
      { id: 4, title: 'Binary Trees - Traversal', description: 'Practice tree traversal algorithms' },
      { id: 5, title: 'Binary Search Trees', description: 'BST operations and balancing' },
      { id: 6, title: 'Sorting Algorithms', description: 'Implement and analyze various sorting algorithms' },
      { id: 7, title: 'Searching Algorithms', description: 'Linear and binary search implementations' },
      { id: 8, title: 'Graph Algorithms - BFS & DFS', description: 'Graph traversal and pathfinding' },
      { id: 9, title: 'Dynamic Programming', description: 'Solve problems using DP techniques' },
      { id: 10, title: 'Hashing and Hash Tables', description: 'Implement hash tables and collision resolution' }
    ],
    os: [
      { id: 1, title: 'Process Management', description: 'Understanding process creation and termination' },
      { id: 2, title: 'CPU Scheduling Algorithms', description: 'FCFS, SJF, Round Robin implementations' },
      { id: 3, title: 'Process Synchronization', description: 'Semaphores and mutex implementation' },
      { id: 4, title: 'Deadlock Detection', description: 'Banker\'s algorithm and deadlock prevention' },
      { id: 5, title: 'Memory Management', description: 'Paging and segmentation techniques' },
      { id: 6, title: 'Page Replacement Algorithms', description: 'FIFO, LRU, Optimal page replacement' },
      { id: 7, title: 'File System Operations', description: 'File allocation and directory structures' },
      { id: 8, title: 'Disk Scheduling', description: 'FCFS, SSTF, SCAN algorithms' },
      { id: 9, title: 'Inter-Process Communication', description: 'Pipes, message queues, shared memory' },
      { id: 10, title: 'Thread Management', description: 'Multi-threading and synchronization' }
    ],
    dbms: [
      { id: 1, title: 'SQL Basics - DDL Commands', description: 'CREATE, ALTER, DROP operations' },
      { id: 2, title: 'SQL DML Operations', description: 'INSERT, UPDATE, DELETE, SELECT queries' },
      { id: 3, title: 'SQL Joins', description: 'INNER, OUTER, CROSS joins practice' },
      { id: 4, title: 'Normalization', description: '1NF, 2NF, 3NF, BCNF exercises' },
      { id: 5, title: 'ER Diagrams', description: 'Entity-Relationship modeling' },
      { id: 6, title: 'Transactions and ACID', description: 'Transaction management exercises' },
      { id: 7, title: 'Indexing', description: 'Creating and optimizing database indexes' },
      { id: 8, title: 'Stored Procedures', description: 'Writing and executing stored procedures' },
      { id: 9, title: 'Triggers', description: 'Database trigger implementation' },
      { id: 10, title: 'Query Optimization', description: 'Analyzing and optimizing SQL queries' }
    ],
    networks: [
      { id: 1, title: 'OSI Model Layers', description: 'Understanding the 7-layer OSI model' },
      { id: 2, title: 'IP Addressing', description: 'IPv4 and IPv6 addressing schemes' },
      { id: 3, title: 'Subnetting', description: 'Network subnetting calculations' },
      { id: 4, title: 'TCP/IP Protocol Suite', description: 'Understanding TCP and UDP protocols' },
      { id: 5, title: 'Routing Algorithms', description: 'Distance vector and link state routing' },
      { id: 6, title: 'Network Security', description: 'Firewalls, VPN, and encryption' },
      { id: 7, title: 'DNS and DHCP', description: 'Domain name system and dynamic addressing' },
      { id: 8, title: 'HTTP and HTTPS', description: 'Web protocols and secure communication' },
      { id: 9, title: 'Network Troubleshooting', description: 'Using ping, traceroute, netstat' },
      { id: 10, title: 'Wireless Networks', description: 'WiFi standards and configuration' }
    ],
    cloud: [
      { id: 1, title: 'Cloud Service Models', description: 'IaaS, PaaS, SaaS comparison' },
      { id: 2, title: 'Virtual Machines Setup', description: 'Creating and managing VMs' },
      { id: 3, title: 'Cloud Storage Solutions', description: 'Object storage and file systems' },
      { id: 4, title: 'Load Balancing', description: 'Implementing load balancers' },
      { id: 5, title: 'Auto Scaling', description: 'Configuring auto-scaling groups' },
      { id: 6, title: 'Serverless Computing', description: 'AWS Lambda and Azure Functions' },
      { id: 7, title: 'Container Orchestration', description: 'Docker and Kubernetes basics' },
      { id: 8, title: 'Cloud Security', description: 'IAM, security groups, and policies' },
      { id: 9, title: 'Cloud Monitoring', description: 'CloudWatch and monitoring tools' },
      { id: 10, title: 'Cost Optimization', description: 'Managing cloud costs effectively' }
    ],
    iot: [
      { id: 1, title: 'IoT Architecture', description: 'Understanding IoT system components' },
      { id: 2, title: 'Sensor Integration', description: 'Working with temperature and motion sensors' },
      { id: 3, title: 'Arduino Programming', description: 'Basic Arduino sketches and circuits' },
      { id: 4, title: 'Raspberry Pi Setup', description: 'Configuring Raspberry Pi for IoT' },
      { id: 5, title: 'MQTT Protocol', description: 'Implementing MQTT communication' },
      { id: 6, title: 'IoT Data Collection', description: 'Collecting and storing sensor data' },
      { id: 7, title: 'IoT Security', description: 'Securing IoT devices and networks' },
      { id: 8, title: 'Edge Computing', description: 'Processing data at the edge' },
      { id: 9, title: 'IoT Cloud Integration', description: 'Connecting IoT to cloud platforms' },
      { id: 10, title: 'Smart Home Project', description: 'Building a smart home automation system' }
    ],
    ai: [
      { id: 1, title: 'Linear Regression', description: 'Implementing simple linear regression' },
      { id: 2, title: 'Logistic Regression', description: 'Binary classification problems' },
      { id: 3, title: 'Decision Trees', description: 'Building decision tree classifiers' },
      { id: 4, title: 'K-Means Clustering', description: 'Unsupervised learning with clustering' },
      { id: 5, title: 'Neural Networks Basics', description: 'Building a simple neural network' },
      { id: 6, title: 'Convolutional Neural Networks', description: 'Image classification with CNNs' },
      { id: 7, title: 'Natural Language Processing', description: 'Text processing and sentiment analysis' },
      { id: 8, title: 'Reinforcement Learning', description: 'Q-learning and policy gradients' },
      { id: 9, title: 'Model Evaluation', description: 'Accuracy, precision, recall metrics' },
      { id: 10, title: 'Deep Learning Project', description: 'End-to-end ML project implementation' }
    ],
    fullstack: [
      { id: 1, title: 'HTML5 Fundamentals', description: 'Semantic HTML and forms' },
      { id: 2, title: 'CSS3 Styling', description: 'Flexbox, Grid, and responsive design' },
      { id: 3, title: 'JavaScript ES6+', description: 'Modern JavaScript features' },
      { id: 4, title: 'React Components', description: 'Building reusable React components' },
      { id: 5, title: 'REST API Development', description: 'Creating RESTful APIs with Node.js' },
      { id: 6, title: 'Database Integration', description: 'Connecting to MongoDB/PostgreSQL' },
      { id: 7, title: 'Authentication System', description: 'JWT and session-based auth' },
      { id: 8, title: 'State Management', description: 'Redux and Context API' },
      { id: 9, title: 'Deployment', description: 'Deploying to Heroku/Vercel/AWS' },
      { id: 10, title: 'Full Stack Project', description: 'Complete CRUD application' }
    ],
    cpp: [
      { id: 1, title: 'C++ Basics', description: 'Variables, data types, and operators' },
      { id: 2, title: 'Control Structures', description: 'Loops and conditional statements' },
      { id: 3, title: 'Functions and Recursion', description: 'Function overloading and recursion' },
      { id: 4, title: 'Classes and Objects', description: 'OOP fundamentals in C++' },
      { id: 5, title: 'Inheritance', description: 'Single and multiple inheritance' },
      { id: 6, title: 'Polymorphism', description: 'Virtual functions and operator overloading' },
      { id: 7, title: 'Templates', description: 'Function and class templates' },
      { id: 8, title: 'STL Containers', description: 'Vector, map, set, and algorithms' },
      { id: 9, title: 'File Handling', description: 'Reading and writing files' },
      { id: 10, title: 'Exception Handling', description: 'Try-catch and custom exceptions' }
    ]
  };

  const selectedSubjectData = subjects.find(s => s.id === selectedSubject);

  return (
    <div style={{ minHeight: '90vh', padding: '40px 0' }}>
      <div className="container">
        {/* Header */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '16px',
          padding: '32px',
          marginBottom: '32px',
          textAlign: 'center'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '16px'
          }}>
            <FileText size={48} color="#667eea" />
          </div>
          <h1 style={{
            fontSize: '32px',
            fontWeight: '600',
            color: '#1f2937',
            marginBottom: '8px'
          }}>
            Worksheets & Experiments
          </h1>
          <p style={{ color: '#6b7280', fontSize: '18px' }}>
            Download practical worksheets and experiment guides for hands-on learning
          </p>
        </div>

        {!selectedSubject ? (
          // Subject Selection Grid
          <div>
            <h2 style={{
              fontSize: '24px',
              fontWeight: '600',
              color: 'white',
              marginBottom: '24px',
              textAlign: 'center'
            }}>
              Select a Subject
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px'
            }}>
              {subjects.map((subject) => (
                <div
                  key={subject.id}
                  className="card"
                  onClick={() => setSelectedSubject(subject.id)}
                  style={{
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.boxShadow = '0 20px 50px rgba(0, 0, 0, 0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.1)';
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: subject.color
                  }} />
                  
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    marginBottom: '16px'
                  }}>
                    <div style={{ color: subject.color }}>
                      {subject.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{
                        fontSize: '18px',
                        fontWeight: '600',
                        color: '#1f2937',
                        marginBottom: '4px'
                      }}>
                        {subject.name}
                      </h3>
                      <p style={{ fontSize: '14px', color: '#6b7280' }}>
                        10 Worksheets Available
                      </p>
                    </div>
                    <ChevronRight size={24} color={subject.color} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          // Worksheet List
          <div>
            <button
              onClick={() => setSelectedSubject(null)}
              className="btn btn-secondary"
              style={{ marginBottom: '24px' }}
            >
              ← Back to Subjects
            </button>

            <div style={{
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '16px',
              padding: '24px',
              marginBottom: '24px'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px'
              }}>
                <div style={{ color: selectedSubjectData.color }}>
                  {selectedSubjectData.icon}
                </div>
                <div>
                  <h2 style={{
                    fontSize: '24px',
                    fontWeight: '600',
                    color: '#1f2937',
                    marginBottom: '4px'
                  }}>
                    {selectedSubjectData.name}
                  </h2>
                  <p style={{ color: '#6b7280' }}>
                    {worksheets[selectedSubject].length} practical worksheets and experiments
                  </p>
                </div>
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '20px'
            }}>
              {worksheets[selectedSubject].map((worksheet) => (
                <div key={worksheet.id} className="card">
                  <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '16px'
                  }}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '12px',
                      background: `${selectedSubjectData.color}15`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <FileText size={24} color={selectedSubjectData.color} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        marginBottom: '8px'
                      }}>
                        <span style={{
                          fontSize: '12px',
                          fontWeight: '600',
                          color: selectedSubjectData.color,
                          background: `${selectedSubjectData.color}15`,
                          padding: '4px 8px',
                          borderRadius: '4px'
                        }}>
                          Worksheet {worksheet.id}
                        </span>
                      </div>
                      <h3 style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: '#1f2937',
                        marginBottom: '8px'
                      }}>
                        {worksheet.title}
                      </h3>
                      <p style={{
                        fontSize: '14px',
                        color: '#6b7280',
                        marginBottom: '16px',
                        lineHeight: '1.5'
                      }}>
                        {worksheet.description}
                      </p>
                      <div style={{
                        display: 'flex',
                        gap: '8px'
                      }}>
                        <button
                          className="btn btn-secondary"
                          style={{
                            flex: 1,
                            padding: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px'
                          }}
                          onClick={() => {
                            const fileUrl = `/worksheets/${selectedSubject}/worksheet-${worksheet.id}.pdf`;
                            // Open in new tab to view
                            window.open(fileUrl, '_blank');
                          }}
                        >
                          <Eye size={16} />
                          View
                        </button>
                        <button
                          className="btn btn-primary"
                          style={{
                            flex: 1,
                            background: selectedSubjectData.color,
                            border: 'none',
                            padding: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px'
                          }}
                          onClick={() => {
                            // Try PDF first, then Word formats
                            const formats = ['pdf', 'docx', 'doc'];
                            const baseUrl = `/worksheets/${selectedSubject}/worksheet-${worksheet.id}`;
                            
                            // Try to download the file
                            const link = document.createElement('a');
                            link.href = `${baseUrl}.pdf`; // Default to PDF
                            link.download = `${selectedSubjectData.name}-Worksheet-${worksheet.id}.pdf`;
                            link.target = '_blank';
                            document.body.appendChild(link);
                            link.click();
                            document.body.removeChild(link);
                          }}
                        >
                          <Download size={16} />
                          Download
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Worksheets;