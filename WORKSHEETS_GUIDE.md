# 📚 Worksheets Guide - Elera Platform

## Overview

The Worksheets section allows students to browse and download practical experiment worksheets for all 9 subjects. Each subject has 10 worksheets covering different topics and experiments.

## 🎯 Features

- **9 Subjects**: DAA, OS, DBMS, Networks, Cloud, IoT, AI, Full Stack, C++
- **10 Worksheets per Subject**: Total of 90 worksheets
- **Beautiful UI**: Color-coded subjects with icons
- **Easy Navigation**: Select subject → View worksheets → Download PDF
- **Organized Structure**: Clear categorization and descriptions

## 📁 How to Add PDF Worksheets

### Step 1: Create Subject Folders

Navigate to `client/public/worksheets/` and create folders for each subject:

```bash
cd client/public/worksheets/

# Create folders for all subjects
mkdir daa os dbms networks cloud iot ai fullstack cpp
```

### Step 2: Add Your PDF Files

Add your PDF files to the appropriate subject folder with this naming convention:

```
worksheet-1.pdf
worksheet-2.pdf
worksheet-3.pdf
...
worksheet-10.pdf
```

### Example Structure:

```
client/public/worksheets/
├── daa/
│   ├── worksheet-1.pdf  (Arrays and Strings - Basic Operations)
│   ├── worksheet-2.pdf  (Linked Lists - Implementation)
│   ├── worksheet-3.pdf  (Stacks and Queues)
│   └── ... (up to worksheet-10.pdf)
├── os/
│   ├── worksheet-1.pdf  (Process Management)
│   ├── worksheet-2.pdf  (CPU Scheduling Algorithms)
│   └── ...
├── dbms/
│   ├── worksheet-1.pdf  (SQL Basics - DDL Commands)
│   └── ...
├── networks/
├── cloud/
├── iot/
├── ai/
├── fullstack/
└── cpp/
```

### Step 3: Rebuild and Restart (if needed)

If you add PDFs while the server is running, they should be accessible immediately. If not, rebuild:

```bash
cd client
npm run build
cd ..
node server/server-production.js
```

## 📝 Worksheet Topics by Subject

### Data Structures & Algorithms (DAA)
1. Arrays and Strings - Basic Operations
2. Linked Lists - Implementation
3. Stacks and Queues
4. Binary Trees - Traversal
5. Binary Search Trees
6. Sorting Algorithms
7. Searching Algorithms
8. Graph Algorithms - BFS & DFS
9. Dynamic Programming
10. Hashing and Hash Tables

### Operating Systems (OS)
1. Process Management
2. CPU Scheduling Algorithms
3. Process Synchronization
4. Deadlock Detection
5. Memory Management
6. Page Replacement Algorithms
7. File System Operations
8. Disk Scheduling
9. Inter-Process Communication
10. Thread Management

### Database Management Systems (DBMS)
1. SQL Basics - DDL Commands
2. SQL DML Operations
3. SQL Joins
4. Normalization
5. ER Diagrams
6. Transactions and ACID
7. Indexing
8. Stored Procedures
9. Triggers
10. Query Optimization

### Computer Networks
1. OSI Model Layers
2. IP Addressing
3. Subnetting
4. TCP/IP Protocol Suite
5. Routing Algorithms
6. Network Security
7. DNS and DHCP
8. HTTP and HTTPS
9. Network Troubleshooting
10. Wireless Networks

### Cloud Computing
1. Cloud Service Models
2. Virtual Machines Setup
3. Cloud Storage Solutions
4. Load Balancing
5. Auto Scaling
6. Serverless Computing
7. Container Orchestration
8. Cloud Security
9. Cloud Monitoring
10. Cost Optimization

### Internet of Things (IoT)
1. IoT Architecture
2. Sensor Integration
3. Arduino Programming
4. Raspberry Pi Setup
5. MQTT Protocol
6. IoT Data Collection
7. IoT Security
8. Edge Computing
9. IoT Cloud Integration
10. Smart Home Project

### Principles of AI
1. Linear Regression
2. Logistic Regression
3. Decision Trees
4. K-Means Clustering
5. Neural Networks Basics
6. Convolutional Neural Networks
7. Natural Language Processing
8. Reinforcement Learning
9. Model Evaluation
10. Deep Learning Project

### Full Stack Development
1. HTML5 Fundamentals
2. CSS3 Styling
3. JavaScript ES6+
4. React Components
5. REST API Development
6. Database Integration
7. Authentication System
8. State Management
9. Deployment
10. Full Stack Project

### C++ Programming
1. C++ Basics
2. Control Structures
3. Functions and Recursion
4. Classes and Objects
5. Inheritance
6. Polymorphism
7. Templates
8. STL Containers
9. File Handling
10. Exception Handling

## 🔗 Accessing Worksheets

### For Students:
1. Login to Elera platform
2. Click "Worksheets" in the navigation bar
3. Select a subject
4. Browse the 10 available worksheets
5. Click "Download PDF" to get the worksheet

### Direct URL Pattern:
```
http://localhost:3000/worksheets/{subject}/worksheet-{number}.pdf
```

Examples:
- `http://localhost:3000/worksheets/daa/worksheet-1.pdf`
- `http://localhost:3000/worksheets/os/worksheet-5.pdf`
- `http://localhost:3000/worksheets/cpp/worksheet-10.pdf`

## 💡 Tips for Creating Worksheets

1. **Clear Instructions**: Include step-by-step instructions for experiments
2. **Learning Objectives**: State what students will learn
3. **Prerequisites**: List required knowledge or tools
4. **Expected Output**: Show what the result should look like
5. **Questions**: Add review questions at the end
6. **Resources**: Include links to additional reading materials

## 🎨 Customization

To modify worksheet titles or descriptions, edit:
```
client/src/pages/Worksheets.js
```

Look for the `worksheets` object and update the titles and descriptions as needed.

## 🚀 Future Enhancements

Potential features to add:
- Upload interface for instructors
- Worksheet completion tracking
- Student submissions
- Grading system
- Worksheet search functionality
- Tags and filtering
- Preview before download

## 📞 Support

If you need help adding worksheets or have questions, refer to the main README.md file.

---

**Happy Teaching with Elera! 🎓**