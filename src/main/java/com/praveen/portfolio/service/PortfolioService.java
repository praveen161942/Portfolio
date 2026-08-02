package com.praveen.portfolio.service;

import com.praveen.portfolio.model.ContactRequest;
import com.praveen.portfolio.model.ProjectDTO;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class PortfolioService {

    private final Map<String, ProjectDTO> projectsRepository = new ConcurrentHashMap<>();
    private final List<ContactRequest> messagesRepository = Collections.synchronizedList(new ArrayList<>());

    public PortfolioService() {
        initProjects();
    }

    private void initProjects() {
        projectsRepository.put("settlesmart", new ProjectDTO(
                "settlesmart",
                "SettleSmart – Expense Sharing Platform",
                "Java & Spring Boot Backend",
                "Splitwise-Inspired Expense Sharing & Automated Debt Settlement Platform",
                Arrays.asList("Java", "Spring Boot", "Spring Data JPA", "Hibernate", "H2 Database", "RESTful APIs", "OOP Architecture"),
                "SettleSmart is a robust financial backend service engineered using Core Java and Spring Boot. It simplifies group expense tracking, equal and custom expense splitting, and minimizes total transactions through a debt settlement optimization algorithm.",
                Arrays.asList(
                        "Group & Member Management APIs with structured endpoint design adhering to MVC architecture.",
                        "Custom Splitting Algorithms using Java BigDecimal to guarantee zero floating-point precision errors.",
                        "Optimized Settlement Engine using graph/greedy reduction algorithms to minimize net transactions between members.",
                        "Clean Layered Architecture separating Controller, Service, Repository, and DTO layers following SOLID principles.",
                        "RESTful Endpoint Design with comprehensive error handling and status responses."
                ),
                "https://github.com/praveen161942/Springboot-Expense-Splitter",
                "https://github.com/praveen161942/Springboot-Expense-Splitter"
        ));

        projectsRepository.put("media-intelligence", new ProjectDTO(
                "media-intelligence",
                "Media Intelligence: Real vs Rendered Content Recognition",
                "AI & Computer Vision",
                "AI-Powered Real-Time Detection of AI-Generated vs Authentic Media",
                Arrays.asList("Python", "OpenCV", "YOLOv8", "Deep Learning", "Computer Vision", "OOP Service Layer"),
                "Published and presented at Bannari Amman Institute of Technology (2026). Developed a real-time object detection and classification system utilizing YOLOv8 and deep learning to identify AI-generated rendered media versus authentic digital media.",
                Arrays.asList(
                        "Low-Latency Screen Monitoring and live video stream analysis pipeline.",
                        "YOLOv8 Object Detection model fine-tuned for visual artifacts and forensic pattern extraction.",
                        "Modular OOP Architecture in Python mirroring Java backend service patterns for maintainability.",
                        "Published & Presented at National Level Conference 2026."
                ),
                "https://github.com/praveen161942/Media-Intelligence-for-Recognition-of-Real-and-Rendered-Media",
                "https://github.com/praveen161942/Media-Intelligence-for-Recognition-of-Real-and-Rendered-Media"
        ));

        projectsRepository.put("virtual-hci", new ProjectDTO(
                "virtual-hci",
                "Virtual Interaction System with Automation",
                "HCI & Computer Vision",
                "Real-Time Event-Driven Gesture Controlled Human-Computer Interface",
                Arrays.asList("Python", "OpenCV", "MediaPipe", "PyAutoGUI", "NumPy", "Event-Driven Architecture"),
                "Published and presented at Dhanalakshmi Srinivasan College (2025). Engineered an event-driven virtual interaction system achieving 25–30 FPS real-time performance with ultra-low latency gesture recognition.",
                Arrays.asList(
                        "Real-time hand tracking and landmark mapping via MediaPipe & OpenCV.",
                        "Achieved 25–30 FPS with low latency event dispatching for seamless user interaction.",
                        "Automated OS-level virtual mouse clicks, dynamic scrolling, and desktop controls using PyAutoGUI.",
                        "Comprehensive testing and validation across varied lighting environments."
                ),
                "https://github.com/praveen161942/VIRTUAL-INTERACTION-SYSTEM-WITH-AUTOMATION-",
                "https://github.com/praveen161942/VIRTUAL-INTERACTION-SYSTEM-WITH-AUTOMATION-"
        ));

        projectsRepository.put("speech-office", new ProjectDTO(
                "speech-office",
                "Speech Recognition for MS Office Applications",
                "Desktop Integration & Automation",
                "OS-Level API Integration for Voice-Controlled Desktop Productivity",
                Arrays.asList("Python", "PyWin32", "SpeechRecognition", "OS-Level APIs", "Clean Service Layers"),
                "Built an OS-level API integration system enabling hands-free voice control and dictation across Microsoft Office applications like Word and PowerPoint.",
                Arrays.asList(
                        "Integration with Windows COM interface via PyWin32 for direct Office automation.",
                        "Speech-to-text processing using speech recognition models.",
                        "Modular code structure analogous to Java service layers connecting external API contracts.",
                        "Robust exception handling and audio stream noise cancellation."
                ),
                "https://github.com/praveen161942/Speech-Recognition-For-MS-Office-Application",
                "https://github.com/praveen161942/Speech-Recognition-For-MS-Office-Application"
        ));
    }

    public Collection<ProjectDTO> getAllProjects() {
        return projectsRepository.values();
    }

    public Optional<ProjectDTO> getProjectById(String id) {
        return Optional.ofNullable(projectsRepository.get(id));
    }

    public void processContactMessage(ContactRequest request) {
        messagesRepository.add(request);
        System.out.println("📩 New Contact Message Received in Spring Boot Backend:");
        System.out.println("From: " + request.getName() + " (" + request.getEmail() + ")");
        System.out.println("Subject: " + request.getSubject());
        System.out.println("Message: " + request.getMessage());
    }

    public Map<String, Object> getDeveloperSummary() {
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("name", "Praveen P");
        summary.put("role", "Full Stack Java Developer & AI Researcher");
        summary.put("education", "B.E. Computer Science & Engineering (2026 Batch)");
        summary.put("cgpa", 8.09);
        summary.put("email", "praveen161942@gmail.com");
        summary.put("phone", "+91 6374383590");
        summary.put("github", "https://github.com/praveen161942");
        summary.put("linkedin", "https://linkedin.com/in/praveen-p-a309a3257");
        summary.put("certifications", Arrays.asList(
                "NPTEL – Programming in Java (May 2024)",
                "Microsoft – Azure Fundamentals AZ-900 (2024)",
                "NPTEL – Cyber Security and Privacy (Oct 2023)",
                "Skill Nation – AI Dashboards using Power BI (2025)"
        ));
        return summary;
    }
}
