'use client';
import Head from 'next/head';
import Header from '../../components/Header';
import { useState } from 'react';

export default function Resources() {
  const [activeTab, setActiveTab] = useState('notes');
  const [showPreview, setShowPreview] = useState(false);
  const [selectedResource, setSelectedResource] = useState<any>(null);

  // NOTE: if you want persistent storage, replace these with API calls / DB
 const labMaterials = [
    {
      id: '1',
      title: 'Computer Science Lab Manual - MAKAUT',
      subject: 'Computer Science',
      semester: '3rd Semester',
      author: 'MAKAUT University',
      downloads: 2156,
      rating: 4.8,
      type: 'PDF',
      experiments: 15,
      university: 'MAKAUT',
      previewContent: 'Comprehensive CSE lab manual for MAKAUT university covering Programming in C, Data Structures, Object Oriented Programming, Database Management, and Computer Networks. Each experiment includes theory, algorithm, code implementation, sample input/output, and viva questions. Follows latest MAKAUT syllabus with practical assignments.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1ueIcztVFdlQM_VuT8TmvnM77eQD_jPZQ',
    },
    {
      id: '2',
      title: 'Programming in C Lab Manual - MSTBE',
      subject: 'Computer Science',
      semester: '2nd Semester',
      author: 'Mharastra state Board of Technical Education',
      downloads: 1834,
      rating: 4.7,
      type: 'PDF',
      experiments: 25,
      university: 'MSBTE',
      previewContent: 'C programming lab manual covering basics to advanced concepts including control structures, functions, arrays, pointers, structures, and file handling. Each experiment includes objectives, theory, sample code, input/output examples, and viva questions. Suitable for diploma-level students following MSBTE curriculum.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1-Fe0J7tDRxNGhYHxIhOscBEFm5Lzc5FN',
    },
    {
      id: '3',
      title: 'Linux Basic Lab Manual - MSTBE',
      subject: 'Civil Engineering',
      semester: '6th Semester',
      author: 'Mharastra state Board of Technical Education',
      downloads: 1654,
      rating: 4.6,
      type: 'PDF',
      experiments: 17,
      university: 'MSBTE',
      previewContent: 'Comprehensive civil engineering lab manual covering Concrete Technology, Soil Mechanics, Surveying, and Structural Analysis. Experiments include concrete cube testing, compaction tests, theodolite operations, and steel testing. Follows IS codes and MAKAUT examination pattern.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1ZVAPURCWIsaJy9KszOuLZqzaHb5sjpnv',
    },
    {
      id: '4',
      title: 'Heat Transfer Lab Manual - MSBTE',
      subject: 'Chemical Engineering',
      semester: '5th Semester',
      author: 'Maharastra state Board of Technical Education',
      downloads: 1923,
      rating: 4.8,
      type: 'PDF',
      experiments: 10,
      university: 'MSBTE',
      previewContent: 'Chemical engineering lab manual covering conduction, convection, and radiation heat transfer experiments. Includes thermal conductivity of materials, heat exchanger performance, and emissivity measurements. Each experiment has objectives, theory, procedure, data analysis, and viva questions.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1s6WLF2t0QWnBHRIMWxuZWrfksLYayhQy',
    },
    {
      id: '5',
      title: 'Food Technology Lab Manual - MSBTE',
      subject: 'Chemical Engineering',
      semester: '5th Semester',
      author: 'Maharastra state Board of Technical Education',
      downloads: 1745,
      rating: 4.7,
      type: 'PDF',
      experiments: 10,
      university: 'MSBTE',
      previewContent: 'Chemical engineering lab manual covering food processing, preservation, quality control, and packaging experiments. Includes proximate analysis, microbial testing, sensory evaluation, and shelf-life studies. Each experiment has objectives, theory, procedure, data analysis, and viva questions.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=13DOPvcp09THai20ycu8bGwllwHltb4D2',
    },
    {
      id: '6',
      title: 'Membrane Technology Lab Manual - MSBTE',
      subject: 'Information Technology',
      semester: '5th Semester',
      author: 'Mharastra state Board of Technical Education',
      downloads: 1567,
      rating: 4.6,
      type: 'PDF',
      experiments: 10,
      university: 'MSBTE',
      previewContent: 'Information Technology lab manual covering networking fundamentals, protocols, network devices, and security concepts. Experiments include IP addressing, subnetting, routing protocols, firewall configuration, and network troubleshooting. Each experiment has objectives, theory, procedure, data analysis, and viva questions.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1a-Ny3Dj2n9S3IuIsCyFE4IBgRJT_HFbu',
    },
    {
      id: '7',
      title: 'Operating System Lab Manual - MSTBE',
      subject: 'Computer Science',
      semester: '5th Semester',
      author: 'Mharastra state Board of Technical Education',
      downloads: 943,
      rating: 4.5,
      type: 'PDF',
      experiments: 12,
      university: 'MSTBE',
      previewContent: 'Comprehensive CSE lab manual covering Operating System concepts including process management, memory management, file systems, and shell scripting. Each experiment includes theory, algorithm, code implementation in C, sample input/output, and viva questions. Follows latest MAKAUT syllabus with practical assignments.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1Fa2KEZ-TdA8X--RtPdXpaZGmvXiZJf1W',
    },
    {
      id: '8',
      title: 'Advance Computer Networks Lab Manual - MSBTE',
      subject: 'Computer Science',
      semester: '5th Semester',
      author: 'Mahrastra state Board of Technical Education',
      downloads: 876,
      rating: 4.4,
      type: 'PDF',
      experiments: 15,
      university: 'MSBTE',
      previewContent: 'Computer Engineering lab manual covering advanced networking concepts including TCP/IP protocols, routing algorithms, network security, and wireless networks. Experiments include packet analysis, routing protocol simulation, firewall configuration, and VPN setup. Each experiment has objectives, theory, procedure, data analysis, and viva questions.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=16OtYBT9XpxrdwPtt4XTNFLWVtpyfHAgq',
    },
    {
      id: '9',
      title: 'Software Engineering Lab Manual - MSBTE',
      subject: 'Computer Science',
      semester: '5th Semester',
      author: 'Mahrastra state Board of Technical Education',
      downloads: 654,
      rating: 4.3,
      type: 'PDF',
      experiments: 18,
      university: 'MSBTE',
      previewContent: 'Computer Engineering lab manual covering software development life cycle, requirement analysis, design patterns, testing methodologies, and project management. Experiments include UML diagram creation, code reviews, test case development, and project documentation. Each experiment has objectives, theory, procedure, data analysis, and viva questions.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1ztwakgm9i37StK1miFcmJFBOCOLts02d',
    },
    {
      id: '10',
      title: 'Metallurgical Engineering Lab Manual - NIT',
      subject: 'Metallurgical Engineering',
      semester: '5th Semester',
      author: 'NIT Durgapur',
      downloads: 532,
      rating: 4.2,
      type: 'PDF',
      experiments: 11,
      university: 'NIT',
      previewContent: 'Metallurgical engineering lab manual covering Physical Metallurgy, Extractive Metallurgy, and Materials Characterization. Experiments include heat treatment, alloy preparation, microscopy, hardness testing, and phase diagram studies. Equipment operation and safety guidelines.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1ueIcztVFdlQM_VuT8TmvnM77eQD_jPZQ',
    },
    {
      id: '11',
      title: 'Basic Science Physics Lab Manual - MSBTE',
      subject: 'Physics',
      semester: '1st Semester',
      author: 'Mharastra state Board of Technical Education',
      downloads: 532,
      rating: 4.2,
      type: 'PDF',
      experiments: 15,
      university: 'MSBTE',
      previewContent: 'Basic Science Physics lab manual covering Mechanics, Heat, Optics, and Electricity experiments. Includes projectile motion, calorimetry, lens/mirror experiments, and Ohm’s law verification. Detailed procedures, observations tables, and viva questions provided.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1pY_3OCTi0usNVgime1pdaT7qzCSR_zj1',
    },
    {
      id: '12',
      title: 'Web Page Designing Lab Manual - MSBTE',
      subject: 'Computer Science',
      semester: '2nd Semester',
      author: 'Mharastra state Board of Technical Education',
      downloads: 537,
      rating: 4.1,
      type: 'PDF',
      experiments: 25,
      university: 'MSBTE',
      previewContent: 'Web Page Designing lab manual covering HTML, CSS, JavaScript, and basic web development concepts. Experiments include creating static web pages, styling with CSS, adding interactivity with JavaScript, and form validation. Step-by-step instructions and sample code provided.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1UNVZyEKMX_cy8rOFE_D3Naa42J49_7QL',
    },
    {
      id: '13',
      title: 'Data Structures in C Lab Manual - MSBTE',
      subject: 'Computer Science',
      semester: '3rd Semester',
      author: 'Mharastra state Board of Technical Education',
      downloads: 521,
      rating: 4.6,
      type: 'PDF',
      experiments: 27,
      university: 'MSBTE',
      previewContent: 'Data Structures in C lab manual covering Arrays, Linked Lists, Stacks, Queues, Trees, and Graphs implementations. Each experiment includes problem statements, algorithms, C code examples, input/output samples, and complexity analysis. Suitable for diploma-level students.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1lHYIesOZ5q1abkuIfbIYegYSAwce95db',
    },
    {
      id: '14',
      title: 'DBMS Lab Manual - MSBTE',
      subject: 'Computer Science',
      semester: '3rd Semester',
      author: 'Mharastra state Board of Technical Education',
      downloads: 251,
      rating: 4.4,
      type: 'PDF',
      experiments: 26,
      university: 'MSBTE',
      previewContent: 'DBMS lab manual covering Relational Database Concepts, SQL Queries, Normalization, and Transaction Management. Each experiment includes problem statements, SQL code examples, input/output samples, and explanations. Suitable for diploma-level students.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=127rHqSA_uFB6ZnfMGn5mb6kXxRUJQeC9',
    },
    {
      id: '15',
      title: 'OOPs in C++ Lab Manual - MSBTE',
      subject: 'Computer Science',
      semester: '3rd Semester',
      author: 'Mharastra state Board of Technical Education',
      downloads: 781,
      rating: 4.6,
      type: 'PDF',
      experiments: 26,
      university: 'MSBTE',
      previewContent: 'OOPs in C++ lab manual covering Classes & Objects, Inheritance, Polymorphism, Encapsulation, and File Handling. Each experiment includes problem statements, C++ code examples, input/output samples, and explanations. Suitable for diploma-level students.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1Ndv31nMLyhj9njgHLTJ4fdVMUx0UHqs1',
    },
    {
      id: '16',
      title: 'Analog Digital Lab manual - MSBTE',
      subject: 'Computer Science',
      semester: '2nd Semester',
      author: 'Mharastra state Board of Technical Education',
      downloads: 789,
      rating: 4.2,
      type: 'PDF',
      experiments: 28,
      university: 'MSBTE',
      previewContent: 'Analog Digital lab manual covering Analog Circuits, Digital Logic Design, Microprocessors, and Signal Processing. Each experiment includes problem statements, circuit diagrams, code examples, input/output samples, and explanations. Suitable for diploma-level students.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=17WajwtSQSpGmli-2MLkTNnvdhpZSNxkd',
    },
    {
      id: '17',
      title: 'Circuit and Networks Lab Manual- MSBTE',
      subject: 'Electrical Engineering',
      semester: '2rd Semester',
      author: 'Mharastra state Board of Technical Education',
      downloads: 899,
      rating: 4.1,
      type: 'PDF',
      experiments: 30,
      university: 'MSBTE',
      previewContent: 'Circuit and Networks lab manual covering Circuit Theorems, AC/DC Analysis, Network',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=179MDiz9Ds3Jsv4DbEFq-YlucY8PJhng_',
    },
    {
      id: '18',
      title: 'Communication Skills Lab Manual - MSBTE',
      subject: 'Engineering Courses',
      semester: '1st Semester',
      author: 'Mharastra state Board of Technical Education',
      downloads: 231,
      rating: 4.3,
      type: 'PDF',
      experiments: 16,
      university: 'MSBTE',
      previewContent: 'Communication Skills lab manual covering Verbal & Non-Verbal Communication, Technical Writing, Presentation Skills, and Group Discussions. Each experiment includes objectives, activities, examples, and evaluation criteria. Suitable for diploma-level students to enhance communication proficiency.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1YnBPmHTQ2i7DhSCQp1EEr4Ta36dmi6Xf',
    },
    {
      id: '19',
      title: 'Operating System Lab Manual - MSBTE',
      subject: 'Computer Science',
      semester: '3rd Semester',
      author: 'Mharastra state Board of Technical Education',
      downloads: 871,
      rating: 4.2,
      type: 'PDF',
      experiments: 16,
      university: 'MSBTE',
      previewContent: 'Operating System lab manual covering Process Management, Memory Management, File Systems, and Shell Scripting. Each experiment includes problem statements, code examples in C, input/output samples, and explanations. Suitable for diploma-level students.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1wIaS7LcsI8w0d06fHNc4DqcegqjYDov5',
    },
    {
      id: '20',
      title: 'Basic Electronics Lab Manual - MJCAT',
      subject: 'Computer Science',
      semester: '3rd Semester',
      author: 'MUFFAKHAM JAH COLLEGE OF ENGINEERING AND TECHNOLOGY',
      downloads: 321,
      rating: 2.8,
      type: 'PDF',
      experiments: 14,
      university: 'Osmania University',
      previewContent: 'Basic Electronics lab manual covering Diode Circuits, Transistor Amplifiers, Operational Amplifiers, and Digital Logic Gates. Each experiment includes objectives, theory, circuit diagrams, procedure, observations, and viva questions. Suitable for undergraduate engineering students.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1plKFBQNCPCb2I76xmdwG3CJWYxf9hsGD',
    },
    {
      id: '21',
      title: 'Advance Database Management Lab Manual - MSTBE',
      subject: 'Computer Science',
      semester: '5th Semester',
      author: 'Maharastra state Board of Technical Education',
      downloads: 321,
      rating: 2.8,
      type: 'PDF',
      experiments: 17,
      university: 'MSBTE',
      previewContent: 'Database Management lab manual covering advanced SQL queries, normalization, transaction management, and database security. Each experiment includes problem statements, SQL code examples, input/output samples, and explanations. Suitable for diploma-level students.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1PoCECj1GZj1vnyvLAoakPZerII89dlLg',
    },
    {
      id: '22',
      title: 'Cloud Computing Lab Manual - MSTBE',
      subject: 'Computer Science',
      semester: '5th Semester',
      author: 'Maharastra state Board of Technical Education',
      downloads: 871,
      rating: 4.2,
      type: 'PDF',
      experiments: 19,
      university: 'MSBTE',
      previewContent: 'Cloud Computing lab manual covering Cloud Models, Virtualization, Cloud Services, and Deployment. Each experiment includes problem statements, code examples using cloud platforms, input/output samples, and explanations. Suitable for diploma-level students.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1W0wmEpks3Oj1mW0krWrDAOozT401GVvs',
    },
    {
      id: '23',
      title: 'A.C Machines Performance Lab Manual - MSTBE',
      subject: 'Computer Science',
      semester: '5th Semester',
      author: 'Maharastra state Board of Technical Education',
      downloads: 889,
      rating: 4.1,
      type: 'PDF',
      experiments: 12,
      university: 'MSBTE',
      previewContent: 'A.C Machines Performance lab manual covering Induction Motors, Synchronous Machines, and Transformers. Each experiment includes objectives, theory, circuit diagrams, procedure, observations, and viva questions. Suitable for diploma-level students.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1Dkbppx8PoDAH2fzrsxoRrb0d9IGr_nXk',
    },
    {
      id: '24',
      title: 'Electric Vehicle Lab Manual - MSTBE',
      subject: 'Computer Science',
      semester: '5th Semester',
      author: 'Maharastra state Board of Technical Education',
      downloads: 765,
      rating: 3.1,
      type: 'PDF',
      experiments: 12,
      university: 'MSBTE',
      previewContent: 'Electric Vehicle lab manual covering EV Components, Battery Management, Motor Control, and Charging Systems. Each experiment includes objectives, theory, circuit diagrams, procedure, observations, and viva questions. Suitable for diploma-level students.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1I6-18LIZDMnZe0QUK4sAbFGtiqTAzr0P',
    },
    {
      id: '25',
      title: 'Power System and Control Manual- MSTBE',
      subject: 'Electrical Engineering',
      semester: '5th Semester',
      author: 'Maharastra state Board of Technical Education',
      downloads: 898,
      rating: 3.5,
      type: 'PDF',
      experiments: 16,
      university: 'MSBTE',
      previewContent: 'Power System and Control lab manual covering Power Generation, Transmission, Distribution, and Control Systems. Each experiment includes objectives, theory, circuit diagrams, procedure, observations, and viva questions. Suitable for diploma-level students.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1I6-18LIZDMnZe0QUK4sAbFGtiqTAzr0P',
    },
    {
      id: '26',
      title: 'Renewable energy Technology Lab Manual - MSTBE',
      subject: 'Electrical Engineering',
      semester: '5th Semester',
      author: 'Maharastra state Board of Technical Education',
      downloads: 776,
      rating: 3.8,
      type: 'PDF',
      experiments: 13,
      university: 'MSBTE',
      previewContent: 'Renewable Energy Technology lab manual covering Solar, Wind, Biomass, and Hydro Energy Systems. Each experiment includes objectives, theory, circuit diagrams, procedure, observations, and viva questions. Suitable for diploma-level students.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1eZnLIGPCEAsQGbAkfkvBcdKvzGzCVCgS',
    },
    {
      id: '27',
      title: 'Embedded System Lab Manual - MSTBE',
      subject: 'Electronics Engineering',
      semester: '5th Semester',
      author: 'Maharastra state Board of Technical Education',
      downloads: 567,
      rating: 4.8,
      type: 'PDF',
      experiments: 10,
      university: 'MSBTE',
      previewContent: 'Embedded System lab manual covering Microcontrollers, Interfacing, Real-Time Operating Systems, and Embedded C Programming. Each experiment includes objectives, theory, circuit diagrams, procedure, observations, and viva questions. Suitable for diploma-level students.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1onC3VFicGcoubIAiI9isoJvWKsljgxza',
    },
    {
      id: '28',
      title: 'Mobile & and Wireless Communication Lab Manual - MSTBE',
      subject: 'Electronics Engineering',
      semester: '5th Semester',
      author: 'Maharastra state Board of Technical Education',
      downloads: 631,
      rating: 3.1,
      type: 'PDF',
      experiments: 10,
      university: 'MSBTE',
      previewContent: 'Mobile & Wireless Communication lab manual covering Cellular Concepts, Modulation Techniques, Antennas, and Wireless Standards. Each experiment includes objectives, theory, circuit diagrams, procedure, observations, and viva questions. Suitable for diploma-level students.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1TVDagrV-SvGjj_PxcCHI4p3oGS5gM0X3',
    },
    {
      id: '29',
      title: 'Advance Power Electronics Lab Manual - MSTBE',
      subject: 'Electronics Engineering',
      semester: '5th Semester',
      author: 'Maharastra state Board of Technical Education',
      downloads: 351,
      rating: 3.8,
      type: 'PDF',
      experiments: 10,
      university: 'MSBTE',
      previewContent: 'Advance Power Electronics lab manual covering Converters, Inverters, AC-DC Drives, and Power Quality. Each experiment includes objectives, theory, circuit diagrams, procedure, observations, and viva questions. Suitable for diploma-level students.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1jeN15iBjwtp9wtYQoaHdxZtNScyOLB03',
    },
    {
      id: '30',
      title: 'IOT Application Lab Manual - MSTBE',
      subject: 'Electronics Engineering',
      semester: '5th Semester',
      author: 'Maharastra state Board of Technical Education',
      downloads: 321,
      rating: 4.8,
      type: 'PDF',
      experiments: 10,
      university: 'MSBTE',
      previewContent: 'IOT Application lab manual covering IoT Architecture, Sensors & Actuators, Cloud Integration, and Data Analytics. Each experiment includes objectives, theory, circuit diagrams, procedure, observations, and viva questions. Suitable for diploma-level students.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1fieJXwlQ9lLzIAZR0UG2aWdS5xtiDBg2',
    }
  ];

  const [notes] = useState<any[]>([
    {
      id: '1',
      title: 'Physics',
      subject: 'Organizer',
      semester: '1st Semester',
      author: 'MAKAUT',
      downloads: 1250,
      rating: 4.8,
      type: 'PDF',
      size: '2.5 MB',
      pages: 45,
      previewContent:
        'This comprehensive guide covers all fundamental of Physics-1 including quantum Physics. Each topic includes detailed explanations,Classical mechanics, and practice problems. Perfect for exam preparation',
      // default folder link you gave earlier (if you want direct-download, replace with uc?export=download&id=FILE_ID)
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1mFUDX9Ab6zuKrXQ9KP83R4AABx77NXN3',
    },
    {
      id: '2',
      title: 'Data Structures & Algorithms Notes',
      subject: 'Computer Science',
      semester: '3rd Semester',
      author: 'Rajesh Kumar',
      downloads: 1250,
      rating: 4.8,
      type: 'PDF',
      size: '2.5 MB',
      pages: 45,
      previewContent:
        'This comprehensive guide covers all fundamental data structures including Arrays, Linked Lists, Stacks, Queues, Trees, and Graphs. Each topic includes detailed explanations, code examples in C++ and Java, complexity analysis, and practice problems. Perfect for exam preparation and interview practice.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1QDvlJhbPPsGAD6b9jaNnghsbXtFVdBGF',
    },
    {
      id: '3',
      title: 'Organic Chemistry Complete Notes',
      subject: 'Chemistry',
      semester: '2nd Semester',
      author: 'Priya Sharma',
      downloads: 890,
      rating: 4.6,
      type: 'PDF',
      size: '3.2 MB',
      pages: 67,
      previewContent:
        'Complete organic chemistry notes covering reaction mechanisms, stereochemistry, biomolecules, and named reactions. Includes clear diagrams, mechanism arrows, and step-by-step explanations. Contains solved examples and previous year questions for thorough understanding.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=120rpbaUNJP33b_FyR3UEtFPsEcpH8S44',
    },
    {
      id: '4',
      title: 'Electrical Engineering Organizer Notes',
      subject: 'Electrical Engineering',
      semester: '1st Semester',
      author: 'Makaut University',
      downloads: 1034,
      rating: 4.3,
      type: 'PDF',
      size: '54 MB',
      pages: 100,
      previewContent:
        'Complete Electrical Syllabus Notes covering reaction mechanisms, stereochemistry, biomolecules, and named reactions. Includes clear diagrams, mechanism arrows, and step-by-step explanations. Contains solved examples and previous year questions for thorough understanding.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=18EHDKFM9H7VCFFSJ7O8ijdQxRPwdhQwG',
    },
    {
      id: '5',
      title: 'Engieneering Mathematics Organizer Notes',
      subject: 'Mathematics',
      semester: '1st Semester',
      author: 'Makaut University',
      downloads: 835,
      rating: 4.2,
      type: 'PDF',
      size: '40 MB',
      pages: 99,
      previewContent:
        'Complete Syllabus Notes and Question Answers covering Engieneering Mathematics. Includes clear diagrams, mechanism arrows, and step-by-step explanations. Contains solved examples and previous year questions for thorough understanding.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1886kX9XKUQERYyzhGrkHtk8XRVKYPvEI',
    },
    {
      id: '6',
      title: 'Vector Calculus Notes',
      subject: 'Mathematics',
      semester: '1st Semester',
      author: 'Anjali Verma',
      downloads: 834,
      rating: 4.1,
      type: 'PDF',
      size: '0.3 MB',
      pages: 18,
      previewContent:
        'Comprehensive notes on Vector Calculus covering vector algebra, vector functions, gradient, divergence, curl, line integrals, surface integrals, and theorems of Green, Stokes, and Gauss. Includes clear explanations, solved examples, and practice problems. Ideal for engineering students preparing for exams.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1MP7mvnLl83JVaphHmwUrCxmZtijURQna',
    },
    {
      id: '7',
      title: 'Basic Electrical Engineering Notes',
      subject: 'Electrical Engineering',
      semester: '1st Semester',
      author: 'Rohit Mehta',
      downloads: 549,
      rating: 2.5,
      type: 'PDF',
      size: '51 MB',
      pages: 1000,
      previewContent:
        'Comprehensive notes on Basic Electrical Engineering covering circuit theory, AC/DC analysis, transformers, and electrical machines. Includes detailed explanations, diagrams, solved examples, and practice problems. Ideal for first-year engineering students preparing for exams.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=16IDKO0TfT7UVh49JUXfAZZlpNbtiwiNJ',
    },
    {
      id: '8',
      title: 'Basic Electrical Engineering Notes',
      subject: 'Electrical Engineering',
      semester: '2nd Semester',
      author: 'S.K Bhattacharya',
      downloads: 890,
      rating: 4.6,
      type: 'PDF',
      size: '4 MB',
      pages: 440,
      previewContent:
        'Comprehensive notes on Basic Electrical Engineering covering circuit theory, AC/DC analysis, transformers, and electrical machines. Includes detailed explanations, diagrams, solved examples, and practice problems. Ideal for first-year engineering students preparing for exams.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=16RdavHcU5Ff8yT5o9viNyTRn-VNlyt--',
    },
    {
      id: '9',
      title: 'Calculus Notes',
      subject: 'Mathematics',
      semester: '2nd Semester',
      author: 'Book Bazar',
      downloads: 890,
      rating: 4.3,
      type: 'PDF',
      size: '5 MB',
      pages: '65',
      previewContent:
        'Complete Calculus notes covering limits, derivatives, integrals, sequences, and series. Includes clear explanations, solved examples, and practice problems. Perfect for exam preparation and understanding key concepts.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1AljlcNmmZ9lbip8PcKxU514A2a3tPwgQ',
    },
    {
      id: '10',
      title: 'Matrix Algebra Notes',
      subject: 'Mathematics',
      semester: '5th Semester',
      author: 'Book Bazar',
      downloads: 889,
      rating: 4.1,
      type: 'PDF',
      size: '4.7 MB',
      pages: '15',
      previewContent:
        'Complete Matrix Algebra notes covering matrix operations, determinants, inverses, eigenvalues, and eigenvectors. Includes clear explanations, solved examples, and practice problems. Perfect for exam preparation and understanding key concepts.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1Ph0FNYA-kC-nww7ncVe8FnKyTl2_mhXC',
    },
    {
      id: '11',
      title: 'Matrix Algebra Notes',
      subject: 'Mathematics',
      semester: '5th Semester',
      author: 'Book Bazar',
      downloads: 445,
      rating: 4.8,
      type: 'PDF',
      size: '3.3MB',
      pages: '10',
      previewContent:
        'complete Matrix Algebra notes covering matrix operations, determinants, inverses, eigenvalues, and eigenvectors. Includes clear explanations, solved examples, and practice problems. Perfect for exam preparation and understanding key concepts.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=10YwqannPKCSzLkmGBCOHxohHBIInkHH1',
    },
    {
      id: '12',
      title: 'matrix Algebra Notes',
      subject: 'Mathematics',
      semester: '4th Semester',
      author: 'Book Bazar',
      downloads: 890,
      rating: 4.8,
      type: 'PDF',
      size: '4 MB',
      pages: '13',
      previewContent:
        'Complete Matrix Algebra notes covering matrix operations, determinants, inverses, eigenvalues, and eigenvectors. Includes clear explanations, solved examples, and practice problems. Perfect for exam preparation and understanding key concepts.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=10YwqannPKCSzLkmGBCOHxohHBIInkHH1',
    },
    {
      id: '13',
      title: 'Friction Notes',
      subject: 'Physics',
      semester: '1st Semester',
      author: 'Book Bazar',
      downloads: 790,
      rating: 4.3,
      type: 'PDF',
      size: '0.23 MB',
      pages: '19',
      previewContent:
        'Complete Friction notes covering types of friction, laws of friction, and applications. Includes clear explanations, solved examples, and practice problems. Perfect for exam preparation and understanding key concepts.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1hufmbH4JqJasEaHyw7qMBXqs1L1AYq9D',
    },
    {
      id: '14',
      title: 'Frictionmos Notes',
      subject: 'Physics',
      semester: '1st Semester',
      author: 'Book Bazar',
      downloads: 990,
      rating: 4.9,
      type: 'PDF',
      size: '0.9 MB',
      pages: '10',
      previewContent:
        'Complete Friction notes covering types of friction, laws of friction, and applications. Includes clear explanations, solved examples, and practice problems. Perfect for exam preparation and understanding key concepts.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1Nu8W8MhSZiRAllXPBW-p13D2pwsrZbWA',
    },
    {
      id: '15',
      title: 'Law of Motion Notes',
      subject: 'Physics',
      semester: '1st Semester',
      author: 'Book Bazar',
      downloads: 1500,
      rating: 4.8,
      type: 'PDF',
      size: '0.6 MB',
      pages: '28',
      previewContent:
        'Complete Friction notes covering types of friction, laws of friction, and applications. Includes clear explanations, solved examples, and practice problems. Perfect for exam preparation and understanding key concepts.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1xKMDt-rxDetBd46A_-GZYWxClq1ibSsb',
    },
    {
      id: '16',
      title: 'Nortons Theorem Notes',
      subject: 'Electrical Engineering',
      semester: '1st Semester',
      author: 'Book Bazar',
      downloads: 1368,
      rating: 4.5,
      type: 'PDF',
      size: '1.3 MB',
      pages: '10',
      previewContent:
        'Comprehensive notes on Nortons Theorem covering circuit analysis, source transformation, and practical applications. Includes clear explanations, solved examples, and practice problems. Ideal for electrical engineering students preparing for exams.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1pXh6xmRNgNj4uZ33r0D8TzkQfIoH_xhj',
    },
    {
      id: '17',
      title: 'Differential Calculus Notes',
      subject: 'Mathematics',
      semester: '5th Semester',
      author: 'Book Bazar',
      downloads: 1900,
      rating: 4.7,
      type: 'PDF',
      size: '0.6 MB',
      pages: '15',
      previewContent:
        'Complete Differential Calculus notes covering limits, derivatives, applications of derivatives, and curve sketching. Includes clear explanations, solved examples, and practice problems. Perfect for exam preparation and understanding key concepts.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1GGIccrVhgXKjCanPS0dhHzC4eH01UZbQ',
    },
    {
      id: '18',
      title: 'SHM and waves Notes',
      subject: 'Physics',
      semester: '1st Semester',
      author: 'Book Bazar',
      downloads: 1390,
      rating: 4.1,
      type: 'PDF',
      size: '3 MB',
      pages: '30',
      previewContent:
        'Complete SHM and Waves notes covering simple harmonic motion, wave properties, sound waves, and wave equations. Includes clear explanations, solved examples, and practice problems. Perfect for exam preparation and understanding key concepts.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=16Yy2cbktpLnq4J2WPPCVwtiSc7aD1sB0',
    },
    {
      id: '19',
      title: 'Alternate Current Notes',
      subject: 'Analog and Digital Electronics',
      semester: '5st Semester',
      author: 'Book Bazar',
      downloads: 1230,
      rating: 4.1,
      type: 'PDF',
      size: '2 MB',
      pages: '10',
      previewContent:
        'Complete Alternate Current notes covering AC circuits, phasors, impedance, resonance, and power in AC circuits. Includes clear explanations, solved examples, and practice problems. Perfect for exam preparation and understanding key concepts.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1UyeD2eIs4K_7Hu9slkmn0Gnd8qxu6IrC',
    },
    {
      id: '20',
      title: 'Direct Current Notes',
      subject: 'Analog and Digital Electronics',
      semester: '5th Semester',
      author: 'Book Bazar',
      downloads: 1240,
      rating: 4.5,
      type: 'PDF',
      size: '2.2 MB',
      pages: '7',
      previewContent:
        'Complete Friction notes covering types of friction, laws of friction, and applications. Includes clear explanations, solved examples, and practice problems. Perfect for exam preparation and understanding key concepts.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1VuZr842P9pjhUjf8uFiMx1foPxRCDJ1u',
    }
  ]);

  const [questionPapers] = useState<any[]>([
    {
      id: '1',
      title: 'Data Structures Mid-Term 2023',
      subject: 'Computer Science',
      semester: '3rd Semester',
      year: '2023',
      exam: 'Mid-Term',
      downloads: 934,
      rating: 4.6,
      University: 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Mid-term examination paper with questions on arrays, linked lists, stacks, queues, and trees. Includes both theoretical concepts and programming problems. Duration: 2 hours, Total marks: 100. Answer key available separately.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1ueIcztVFdlQM_VuT8TmvnM77eQD_jPZQ',
    },
    {
      id: '2',
      title: 'Engineering Mathematics Final 2022',
      subject: 'Computer Science',
      semester: '1st Semester',
      year: '2022',
      exam: 'Final',
      downloads: 1267,
      rating: 4.8,
      University: 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination covering calculus, differential equations, linear algebra, and probability. Mix of theoretical proofs and numerical problems. Duration: 3 hours, Total marks: 100. Previous year trends and important topics highlighted.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1ueIcztVFdlQM_VuT8TmvnM77eQD_jPZQ',
    },
    {
      id: '3',
      title: 'Engineering Physics Final 2013',
      subject: 'Computer Science',
      semester: '1st Semester',
      year: '2013',
      exam: 'Final',
      downloads: 576,
      rating: 4.1,
      University: 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination paper covering mechanics, thermodynamics, waves, and optics. Includes both numerical problems and theoretical questions. Duration: 3 hours, Total marks: 100. Useful for understanding exam pattern and question types.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1SfVlB6gdL-EZmHPRLeYRtY8QB3U8_T-M',
    },
    {
      id: '4',
      title: 'Engineering Physics Final 2017',
      subject: 'Computer Science',
      semester: '1st Semester',
      year: '2017',
      exam: 'Final',
      downloads: 776,
      rating: 4.4,
      University: 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination paper covering mechanics, thermodynamics, waves, and optics. Includes both numerical problems and theoretical questions. Duration: 3 hours, Total marks: 100. Useful for understanding exam pattern and question types.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=11uIJTgvdTosdqEWjzqzTWRa8tBn4SzoC',
    },
    {
      id: '5',
      title: 'Engineering Physics Final 2014',
      subject: 'Computer Science',
      semester: '1st Semester',
      year: '2014',
      exam: 'Final',
      downloads: 888,
      rating: 4.5,
      University: 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination paper covering mechanics, thermodynamics, waves, and optics. Includes both numerical problems and theoretical questions. Duration: 3 hours, Total marks: 100. Useful for understanding exam pattern and question types.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1tKoryGWttntaBnJTXNVDsu_x0P0YWUVG',
    },
    {
      id: '6',
      title: 'Engineering Physics Final 2015',
      subject: 'Computer Science',
      semester: '1st Semester',
      year: '2015',
      exam: 'Final',
      downloads: 873,
      rating: 4.6,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination paper covering mechanics, thermodynamics, waves, and optics. Includes both numerical problems and theoretical questions. Duration: 3 hours, Total marks: 100. Useful for understanding exam pattern and question types.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1mJWigRKpxPZnNmScP8gtSHct3qU3L0CV',
    },
    {
      id: '7',
      title: 'Engineering Physics Final 2016',
      subject: 'Computer Science',
      semester: '1st Semester',
      year: '2016',
      exam: 'Final',
      downloads: 1080,
      rating: 4.2,
      University: 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination paper covering mechanics, thermodynamics, waves, and optics. Includes both numerical problems and theoretical questions. Duration: 3 hours, Total marks: 100. Useful for understanding exam pattern and question types.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1pdnAojc_Wr7xDaaRbHDfaQJAm08KxQRW',
    },
    {
      id: '8',
      title: 'Engineering Physics Final 2018',
      subject: 'Computer Science',
      semester: '1st Semester',
      year: '2018',
      exam: 'Final',
      downloads: 1508,
      rating: 4.1,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination paper covering mechanics, thermodynamics, waves, and optics. Includes both numerical problems and theoretical questions. Duration: 3 hours, Total marks: 100. Useful for understanding exam pattern and question types.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1MKaClDImANJCD9zwQHbVUHblCRDewhBl',
    },
    {
      id: '9',
      title: 'Engineering Physics Final 2019',
      subject: 'Computer Science',
      semester: '1st Semester',
      year: '2019',
      exam: 'Final',
      downloads: 2488,
      rating: 4.7,
      University: 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination paper covering mechanics, thermodynamics, waves, and optics. Includes both numerical problems and theoretical questions. Duration: 3 hours, Total marks: 100. Useful for understanding exam pattern and question types.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1pdyyohJUqH1CXLOtzNX967qETBR2IWSq',
    },
    {
      id: '10',
      title: 'Engineering Physics Final 2020',
      subject: 'Computer Science',
      semester: '1st Semester',
      year: '2020',
      exam: 'Final',
      downloads: 1123,
      rating: 4.6,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination paper covering mechanics, thermodynamics, waves, and optics. Includes both numerical problems and theoretical questions. Duration: 3 hours, Total marks: 100. Useful for understanding exam pattern and question types.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1AxMKq8Mvh1nF9ZflKU9HNBzMlQ-wVyb3',
    },
    {
      id: '11',
      title: 'Engineering Physics Final 2023',
      subject: 'Computer Science',
      semester: '1st Semester',
      year: '2023',
      exam: 'Final',
      downloads: 1890,
      rating: 4.9,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination paper covering mechanics, thermodynamics, waves, and optics. Includes both numerical problems and theoretical questions. Duration: 3 hours, Total marks: 100. Useful for understanding exam pattern and question types.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=15FdLdKgmjymusmGO8lq2sxZle1J44ctW',
    },
    {
      id: '12',
      title: 'Engineering Mathematics Final 2023',
      subject: 'Computer Science',
      semester: '1st Semester',
      year: '2023',
      exam: 'Final',
      downloads: 2012,
      rating: 4.2,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination covering calculus, differential equations, linear algebra, and probability. Mix of theoretical proofs and numerical problems. Duration: 3 hours, Total marks: 100. Previous year trends and important topics highlighted.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1uKsuJhHGa2hsGoYY_MWqgy09y5TGhXPt',
    },
    {
      id: '13',
      title: 'Engineering Mathematics Final 2017',
      subject: 'Computer Science',
      semester: '1st Semester',
      year: '2017',
      exam: 'Final',
      downloads: 1890,
      rating: 4.4,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination covering calculus, differential equations, linear algebra, and probability. Mix of theoretical proofs and numerical problems. Duration: 3 hours, Total marks: 100. Previous year trends and important topics highlighted.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1bY_lku5CPVly4NIjwke_Vrw9BwK8BTmH',
    },
    {
      id: '14',
      title: 'Engineering Mathematics Final 2016',
      subject: 'Computer Science',
      semester: '1st Semester',
      year: '2016',
      exam: 'Final',
      downloads: 1898,
      rating: 4.6,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination covering calculus, differential equations, linear algebra, and probability. Mix of theoretical proofs and numerical problems. Duration: 3 hours, Total marks: 100. Previous year trends and important topics highlighted.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=166PV40DY5XQPIVEwxkwQ8zdL7Bv8bh_T',
    },
    {
      id: '15',
      title: 'Engineering Mathematics Final 2015',
      subject: 'Computer Science',
      semester: '1st Semester',
      year: '2015',
      exam: 'Final',
      downloads: 1300,
      rating: 4.8,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination covering calculus, differential equations, linear algebra, and probability. Mix of theoretical proofs and numerical problems. Duration: 3 hours, Total marks: 100. Previous year trends and important topics highlighted.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1LxhTDP-Sehe-kYipOPVnQ1OHAPA5rrOZ',
    },
    {
      id: '16',
      title: 'Engineering Mathematics Final 2014',
      subject: 'Computer Science',
      semester: '1st Semester',
      year: '2014',
      exam: 'Final',
      downloads: 887,
      rating: 4.6,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination covering calculus, differential equations, linear algebra, and probability. Mix of theoretical proofs and numerical problems. Duration: 3 hours, Total marks: 100. Previous year trends and important topics highlighted.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1ipgsDaJBBST1IIL-Fw71NVv2zDlJsteZ',
    },
    {
      id: '17',
      title: 'Electrical Final 2019',
      subject: 'Electrical Engineering',
      semester: '2nd Semester',
      year: '2019',
      exam: 'Final',
      downloads: 987,
      rating: 4.4,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination covering circuit theory, signals and systems, electrical machines, and power systems. Mix of theoretical questions and numerical problems. Duration: 3 hours, Total marks: 100. Important topics and question patterns highlighted.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1CPIiOQNza06WIm8pdo7gVD7BPQq_LHpM',
    },
    {
      id: '18',
      title: 'Electrical Final 2018',
      subject: 'Electrical Engineering',
      semester: '2nd Semester',
      year: '2018',
      exam: 'Final',
      downloads: 867,
      rating: 4.6,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination covering circuit theory, signals and systems, electrical machines, and power systems. Mix of theoretical questions and numerical problems. Duration: 3 hours, Total marks: 100. Important topics and question patterns highlighted.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1wtkQfbodWnmlXKGeLGwnLmDi4aKeSKiZ',
    },
    {
      id: '19',
      title: 'Electrical Final 2023',
      subject: 'Electrical Engineering',
      semester: '2nd Semester',
      year: '2023',
      exam: 'Final',
      downloads: 789,
      rating: 4.0,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination covering circuit theory, signals and systems, electrical machines, and power systems. Mix of theoretical questions and numerical problems. Duration: 3 hours, Total marks: 100. Important topics and question patterns highlighted.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1yjSh5rUEP1ihEkV8z8c_2dF9gBA9zZlP',
    },
    {
      id: '20',
      title: 'Electrical Final 2020',
      subject: 'Electrical Engineering',
      semester: '2nd Semester',
      year: '2020',
      exam: 'Final',
      downloads: 885,
      rating: 4.5,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination covering circuit theory, signals and systems, electrical machines, and power systems. Mix of theoretical questions and numerical problems. Duration: 3 hours, Total marks: 100. Important topics and question patterns highlighted.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1MWOG9989QUZDjU5po06OMQPBb5bwfoH5',
    },
    {
      id: '21',
      title: 'Computer Networks Final 2015',
      subject: 'Computer Science',
      semester: '5th Semester',
      year: '2015',
      exam: 'Final',
      downloads: 1085,
      rating: 4.3,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination covering OSI model, TCP/IP protocols, routing algorithms, and network security. Mix of theoretical questions and practical scenarios. Duration: 3 hours, Total marks: 100. Key topics and question patterns highlighted.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=10pL_pfoXWnu_cq68UQPUMQp54O4sKcbZ',
    },
    {
      id: '22',
      title: 'Database Management System Final 2016',
      subject: 'Computer Science',
      semester: '6th Semester',
      year: '2015',
      exam: 'Final',
      downloads: 1089,
      rating: 4.8,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination covering ER modeling, relational algebra, normalization, and SQL queries. Mix of theoretical questions and practical problems. Duration: 3 hours, Total marks: 100. Key topics and question patterns highlighted.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1tzGLblLXH9zSvLX75ZD0s7GkV7cARtJU',
    },
    {
      id: '23',
      title: 'Object Oriented Programming 2015',
      subject: 'Computer Science',
      semester: '5th Semester',
      year: '2015',
      exam: 'Final',
      downloads: 898,
      rating: 4.3,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination covering OOP concepts, classes and objects, inheritance, polymorphism, and exception handling. Mix of theoretical questions and programming problems. Duration: 3 hours, Total marks: 100. Key topics and question patterns highlighted.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1mLdtBvJuvBmMyaZRmA-Jt_1aRlUhf9Ro',
    },
    {
      id: '24',
      title: 'Object Oriented Programming Final 2016',
      subject: 'Electrical Engineering',
      semester: '5th Semester',
      year: '2016',
      exam: 'Final',
      downloads: 785,
      rating: 4.3,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination covering OOP concepts, classes and objects, inheritance, polymorphism, and exception handling. Mix of theoretical questions and programming problems. Duration: 3 hours, Total marks: 100. Key topics and question patterns highlighted.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1qGSjepGf2xEpvnJXiYkqmtkvGLyxtI3O',
    },
    {
      id: '25',
      title: 'Object Oreinted Programming Final 2017',
      subject: 'Computer Science',
      semester: '2nd Semester',
      year: '2017',
      exam: 'Final',
      downloads: 975,
      rating: 4.1,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination covering OOP concepts, classes and objects, inheritance, polymorphism, and exception handling. Mix of theoretical questions and programming problems. Duration: 3 hours, Total marks: 100. Key topics and question patterns highlighted.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1HGw308s34f9c3SPpPL3BLJ74zXXPGnYR',
    },
    {
      id: '26',
      title: 'Database Management System Final 2015',
      subject: 'Computer Science',
      semester: '6th Semester',
      year: '2015',
      exam: 'Final',
      downloads: 995,
      rating: 4.4,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination covering ER modeling, relational algebra, normalization, and SQL queries. Mix of theoretical questions and practical problems. Duration: 3 hours, Total marks: 100. Key topics and question patterns highlighted.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1X6DONzNGL1ZgOW0QaysFZI_h5PCrXzpQ',
    },
    {
      id: '27',
      title: 'Database Management System Final 2016',
      subject: 'Computer Science',
      semester: '6th Semester',
      year: '2016',
      exam: 'Final',
      downloads: 905,
      rating: 3.1,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination covering ER modeling, relational algebra, normalization, and SQL queries. Mix of theoretical questions and practical problems. Duration: 3 hours, Total marks: 100. Key topics and question patterns highlighted.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=11tYLyVVQTJO77IjvQFhDsdlD0sCFyZQS',
    },
    {
      id: '28',
      title: 'Materials Engineering Final 2022',
      subject: 'Mechanical Engineering',
      semester: '4th Semester',
      year: '2022',
      exam: 'Final',
      downloads: 565,
      rating: 4.8,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination covering material properties, phase diagrams, heat treatment, and composites. Mix of theoretical questions and practical applications. Duration: 3 hours, Total marks: 100. Important topics and question patterns highlighted.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1UgRoirGONbvf0Fiv9s5eDwJ2lcZ75SLR',
    },
    {
      id: '29',
      title: 'Fluid Mechanics and Hydraulic Machines Final 2015',
      subject: 'Mechanical Engineering',
      semester: '4th Semester',
      year: '2015',
      exam: 'Final',
      downloads: 795,
      rating: 3.5,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination covering fluid properties, fluid statics and dynamics, and hydraulic machines. Mix of theoretical questions and numerical problems. Duration: 3 hours, Total marks: 100. Key topics and question patterns highlighted.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1MWOG9989QUZDjU5po06OMQPBb5bwfoH5',
    },
    {
      id: '30',
      title: 'Fluid Mechanics and Hydraulic Machines Final 2016',
      subject: 'Mechanical Engineering',
      semester: '4th Semester',
      year: '2016',
      exam: 'Final',
      downloads: 905,
      rating: 3.9,
      University : 'MAKAUT',
      type: 'PDF',
      previewContent:
        'Final semester examination covering fluid properties, fluid statics and dynamics, and hydraulic machines. Mix of theoretical questions and numerical problems. Duration: 3 hours, Total marks: 100. Key topics and question patterns highlighted.',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1jKKQqAdtMT7OkpEhanYjOopgjpXCstx1',
    }
  ]);

  const subjects = ['All', 'Computer Science', 'Engineering', 'Mathematics', 'Physics', 'Chemistry', 'Biology'];

  // Filter state
  const [filters, setFilters] = useState({
    subject: 'All',
    university: '',
    semester: '',
    sort: 'downloads',
  });

  // Handler for filter changes
  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // Handler for Apply Filters button
  const handleApplyFilters = () => {
    setAppliedFilters(filters);
  };

  // Handler for Clear Filters button
  const handleClearFilters = () => {
    const defaultFilters = {
      subject: 'All',
      university: '',
      semester: '',
      sort: 'downloads',
    };
    setFilters(defaultFilters);
    setAppliedFilters(defaultFilters);
  };

  // Applied filters state (to trigger filtering)
  const [appliedFilters, setAppliedFilters] = useState(filters);

  // Filtering logic
  const filterResources = (resources: any[]) => {
    let filtered = resources;
    if (appliedFilters.subject && appliedFilters.subject !== 'All') {
      filtered = filtered.filter((r) => r.subject === appliedFilters.subject);
    }
    if (appliedFilters.university) {
      if (appliedFilters.university === 'Maharastra state Board of Technical Education') {
        filtered = filtered.filter(
          (r) =>
            (r.university &&
              [
                'MSBTE',
                'MSTBE',
                'Maharastra state Board of Technical Education',
                'Maharashtra state Board of Technical Education',
              ].includes(r.university)
            ) ||
            (r.author &&
              r.author.toLowerCase().includes('maharastra state board of technical education'))
        );
      } else {
        filtered = filtered.filter((r) => (r.university || r.University) === appliedFilters.university);
      }
    }
    if (appliedFilters.semester) {
      filtered = filtered.filter((r) => r.semester === `${appliedFilters.semester}th Semester` || r.semester === `${appliedFilters.semester}st Semester` || r.semester === `${appliedFilters.semester}nd Semester` || r.semester === `${appliedFilters.semester}rd Semester`);
    }
    // Sorting
    if (appliedFilters.sort === 'downloads') {
      filtered = filtered.slice().sort((a, b) => b.downloads - a.downloads);
    } else if (appliedFilters.sort === 'rating') {
      filtered = filtered.slice().sort((a, b) => b.rating - a.rating);
    } else if (appliedFilters.sort === 'recent') {
      filtered = filtered.slice().sort((a, b) => b.id - a.id);
    }
    return filtered;
  };

  const handlePreview = (resource: any) => {
    setSelectedResource(resource);
    setShowPreview(true);
  };

  const closePreview = () => {
    setShowPreview(false);
    setSelectedResource(null);
  };

  const renderResourceCard = (resource: any, type: string) => (
    <div key={resource.id} className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-2">{resource.title}</h3>
          <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
            <span className="flex items-center">
              <i className="ri-book-line mr-1"></i>
              {resource.subject}
            </span>
            <span className="flex items-center">
              <i className="ri-calendar-line mr-1"></i>
              {resource.semester}
            </span>
            {resource.university && (
              <span className="flex items-center">
                <i className="ri-building-line mr-1"></i>
                {resource.university}
              </span>
            )}
            {type === 'papers' && (
              <span className="flex items-center">
                <i className="ri-time-line mr-1"></i>
                {resource.year}
              </span>
            )}
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span>by {resource.author}</span>
            <span className="flex items-center">
              <i className="ri-download-line mr-1"></i>
              {resource.downloads}
            </span>
            <span className="flex items-center">
              <i className="ri-star-fill text-yellow-400 mr-1"></i>
              {resource.rating}
            </span>
          </div>
        </div>
        <div className="text-right">
          <span
            className={`inline-block px-2 py-1 rounded text-xs font-medium ${
              resource.type === 'PDF' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
            }`}
          >
            {resource.type}
          </span>
          {type === 'notes' && <p className="text-xs text-gray-500 mt-1">{resource.pages} pages</p>}
          {type === 'lab' && <p className="text-xs text-gray-500 mt-1">{resource.experiments} experiments</p>}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:space-x-3">
        {/* Download anchor: clicking will open link in new tab. For direct auto-download use Drive uc?export=download&id=FILE_ID */}
        <a
          href={resource.downloadUrl || '#'}
          target="_blank"
          rel="noopener noreferrer"
          download
          className="flex-1 inline-flex items-center justify-center bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium cursor-pointer whitespace-nowrap mb-3 sm:mb-0"
        >
          <i className="ri-download-line mr-2"></i>
          Download
        </a>

        <button
          onClick={() => handlePreview(resource)}
          className="flex-1 border border-blue-600 text-blue-600 py-2 px-4 rounded-md hover:bg-blue-50 transition-colors text-sm font-medium cursor-pointer whitespace-nowrap mb-3 sm:mb-0"
        >
          <i className="ri-eye-line mr-2"></i>
          Preview
        </button>
      </div>
    </div>
  );

  const getActiveResources = () => {
    switch (activeTab) {
      case 'notes':
        return filterResources(notes);
      case 'lab':
        return filterResources(labMaterials);
      case 'papers':
        return filterResources(questionPapers);
      default:
        return filterResources(notes);
    }
  };

  return (
    <>
      <Head>
        <title>Resources | BookHub</title>
      </Head>
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Free Study Resources</h1>
          <p className="text-gray-600">Access notes, lab materials, and question papers shared by your peers</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 mb-8 bg-gray-100 p-1 rounded-lg w-fit">
          <button
            onClick={() => setActiveTab('notes')}
            className={`px-6 py-3 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'notes' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <i className="ri-file-text-line mr-2"></i>
            Uni_Organizer
          </button>
          <button
            onClick={() => setActiveTab('lab')}
            className={`px-6 py-3 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'lab' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <i className="ri-flask-line mr-2"></i>
            Lab Materials
          </button>
          <button
            onClick={() => setActiveTab('papers')}
            className={`px-6 py-3 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'papers' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <i className="ri-file-list-3-line mr-2"></i>
            Question Papers
          </button>
        </div>

        {/* Filters (now functional) */}
        <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
          <div className="grid md:grid-cols-5 gap-4">
            <div>
              <label htmlFor="subject-filter" className="block text-sm font-medium text-gray-700 mb-2">
                Subject
              </label>
              <div className="relative">
                <select
                  id="subject-filter"
                  name="subject"
                  value={filters.subject}
                  onChange={handleFilterChange}
                  className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                >
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
                <i className="ri-arrow-down-s-line absolute right-0 top-2.5 text-gray-400 pointer-events-none"></i>
              </div>
            </div>

            <div>
              <label htmlFor="university-filter" className="block text-sm font-medium text-gray-700 mb-2">
                University
              </label>
              <div className="relative">
                <select
                  id="university-filter"
                  name="university"
                  value={filters.university}
                  onChange={handleFilterChange}
                  className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                >
                  <option value="">All Universities</option>
                  <option value="MAKAUT">MAKAUT</option>
                  <option value="VTU">VTU</option>
                  <option value="NIT">NIT</option>
                  <option value="IIT">IIT</option>
                  <option value="WBUT">WBUT</option>
                  <option value="Maharastra state Board of Technical Education">Maharastra state Board of Technical Education</option>
                </select>
                <i className="ri-arrow-down-s-line absolute right-0 top-2.5 text-gray-400 pointer-events-none"></i>
              </div>
            </div>

            <div>
              <label htmlFor="semester-filter" className="block text-sm font-medium text-gray-700 mb-2">
                Semester
              </label>
              <div className="relative">
                <select
                  id="semester-filter"
                  name="semester"
                  value={filters.semester}
                  onChange={handleFilterChange}
                  className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                >
                  <option value="">All Semesters</option>
                  <option value="1">1st Semester</option>
                  <option value="2">2nd Semester</option>
                  <option value="3">3rd Semester</option>
                  <option value="4">4th Semester</option>
                  <option value="5">5th Semester</option>
                  <option value="6">6th Semester</option>
                  <option value="7">7th Semester</option>
                  <option value="8">8th Semester</option>
                </select>
                <i className="ri-arrow-down-s-line absolute right-0 top-2.5 text-gray-400 pointer-events-none"></i>
              </div>
            </div>

            <div>
              <label htmlFor="sort-filter" className="block text-sm font-medium text-gray-700 mb-2">
                Sort By
              </label>
              <div className="relative">
                <select
                  id="sort-filter"
                  name="sort"
                  value={filters.sort}
                  onChange={handleFilterChange}
                  className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                >
                  <option value="downloads">Most Downloaded</option>
                  <option value="rating">Highest Rated</option>
                  <option value="recent">Recently Added</option>
                </select>
                <i className="ri-arrow-down-s-line absolute right-0 top-2.5 text-gray-400 pointer-events-none"></i>
              </div>
            </div>

            <div className="flex flex-col items-end space-y-2">
              <button
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium cursor-pointer whitespace-nowrap"
                onClick={handleApplyFilters}
              >
                Apply Filters
              </button>
              <button
                className="w-full bg-gray-200 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-300 transition-colors font-medium cursor-pointer whitespace-nowrap"
                onClick={handleClearFilters}
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {getActiveResources().map((resource) => renderResourceCard(resource, activeTab))}
        </div>

        {/* Upload CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white p-8 rounded-lg mt-12 text-center">
          <h2 className="text-2xl font-bold mb-4">Share Your Study Materials</h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Help fellow students by sharing your notes, lab manuals, and study materials. Build a collaborative learning community.
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap">
              Share Notes
            </button>
            <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap">
              Share Lab Material
            </button>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && selectedResource && (
        <div className="fixed inset-0 bg-black bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Resource Preview</h2>
              <button
                onClick={closePreview}
                className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{selectedResource.title}</h3>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                  <span className="flex items-center">
                    <i className="ri-book-line mr-1"></i>
                    {selectedResource.subject}
                  </span>
                  <span className="flex items-center">
                    <i className="ri-calendar-line mr-1"></i>
                    {selectedResource.semester}
                  </span>
                  <span className="flex items-center">
                    <i className="ri-user-line mr-1"></i>
                    {selectedResource.author}
                  </span>
                </div>

                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      selectedResource.type === 'PDF' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {selectedResource.type}
                  </span>
                  {selectedResource.pages && <span>{selectedResource.pages} pages</span>}
                  {selectedResource.experiments && <span>{selectedResource.experiments} experiments</span>}
                  <span className="flex items-center">
                    <i className="ri-star-fill text-yellow-400 mr-1"></i>
                    {selectedResource.rating}
                  </span>
                  <span className="flex items-center">
                    <i className="ri-download-line mr-1"></i>
                    {selectedResource.downloads}
                  </span>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Content Preview</h4>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-700 leading-relaxed">{selectedResource.previewContent}</p>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <div className="flex items-start space-x-3">
                  <i className="ri-information-line text-blue-600 mt-0.5"></i>
                  <div>
                    <h5 className="font-medium text-blue-900 mb-1">Download Information</h5>
                    <p className="text-blue-800 text-sm">This resource is shared by fellow students. Please respect copyright and use for educational purposes only.</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:space-x-3">
                <a
                  href={selectedResource.downloadUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="flex-1 inline-flex items-center justify-center bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap mb-3 sm:mb-0"
                  onClick={() => {
                    // close preview after launching download
                    closePreview();
                  }}
                >
                  <i className="ri-download-line mr-2"></i>
                  Download Now
                </a>

                <button
                  onClick={closePreview}
                  className="flex-1 border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
}