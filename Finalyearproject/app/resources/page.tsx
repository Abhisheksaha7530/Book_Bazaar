
'use client';
import Header from '../../components/Header';
import { useState } from 'react';

export default function Resources() {
  const [activeTab, setActiveTab] = useState('notes');
  const [showPreview, setShowPreview] = useState(false);
  const [selectedResource, setSelectedResource] = useState<any>(null);

  const labMaterials = [
    {
      id: '1',
      title: 'Computer Science Lab Manual - MAKAUT',
      subject: 'Computer Science & Engineering',
      semester: '3rd Semester',
      author: 'MAKAUT University',
      downloads: 2156,
      rating: 4.8,
      type: 'PDF',
      experiments: 15,
      university: 'MAKAUT',
      previewContent: 'Comprehensive CSE lab manual for MAKAUT university covering Programming in C, Data Structures, Object Oriented Programming, Database Management, and Computer Networks. Each experiment includes theory, algorithm, code implementation, sample input/output, and viva questions. Follows latest MAKAUT syllabus with practical assignments.',
    },
    {
      id: '2',
      title: 'Mechanical Engineering Lab Manual - MAKAUT',
      subject: 'Mechanical Engineering',
      semester: '4th Semester',
      author: 'MAKAUT University',
      downloads: 1834,
      rating: 4.7,
      type: 'PDF',
      experiments: 18,
      university: 'MAKAUT',
      previewContent: 'Complete mechanical engineering lab manual covering Fluid Mechanics, Thermodynamics, Manufacturing Processes, and Machine Design experiments. Includes detailed procedures for lathe operations, milling, drilling, welding, and material testing. Safety guidelines and measurement techniques included.',
    },
    {
      id: '3',
      title: 'Civil Engineering Lab Manual - MAKAUT',
      subject: 'Civil Engineering',
      semester: '3rd Semester',
      author: 'MAKAUT University',
      downloads: 1654,
      rating: 4.6,
      type: 'PDF',
      experiments: 20,
      university: 'MAKAUT',
      previewContent: 'Comprehensive civil engineering lab manual covering Concrete Technology, Soil Mechanics, Surveying, and Structural Analysis. Experiments include concrete cube testing, compaction tests, theodolite operations, and steel testing. Follows IS codes and MAKAUT examination pattern.',
    },
    {
      id: '4',
      title: 'Electrical Engineering Lab Manual - MAKAUT',
      subject: 'Electrical Engineering',
      semester: '4th Semester',
      author: 'MAKAUT University',
      downloads: 1923,
      rating: 4.8,
      type: 'PDF',
      experiments: 16,
      university: 'MAKAUT',
      previewContent: 'Complete electrical engineering lab manual covering Circuit Analysis, Electrical Machines, Power Electronics, and Control Systems. Includes experiments on transformers, motors, generators, oscilloscopes usage, and power measurement. Circuit diagrams and safety precautions included.',
    },
    {
      id: '5',
      title: 'Electronics & Communication Lab Manual - MAKAUT',
      subject: 'Electronics & Communication',
      semester: '5th Semester',
      author: 'MAKAUT University',
      downloads: 1745,
      rating: 4.7,
      type: 'PDF',
      experiments: 17,
      university: 'MAKAUT',
      previewContent: 'ECE lab manual covering Digital Electronics, Analog Circuits, Communication Systems, and Microprocessors. Experiments include operational amplifiers, flip-flops, multiplexers, AM/FM modulation, and 8085 microprocessor programming. Pin diagrams and truth tables provided.',
    },
    {
      id: '6',
      title: 'Information Technology Lab Manual - MAKAUT',
      subject: 'Information Technology',
      semester: '3rd Semester',
      author: 'MAKAUT University',
      downloads: 1567,
      rating: 4.6,
      type: 'PDF',
      experiments: 14,
      university: 'MAKAUT',
      previewContent: 'IT lab manual covering Web Development, Database Programming, Software Engineering, and Network Administration. Includes HTML/CSS/JavaScript projects, SQL queries, system analysis design, and network configuration. Practical assignments with evaluation criteria.',
    },
    {
      id: '7',
      title: 'Biotechnology Lab Manual - MAKAUT',
      subject: 'Biotechnology',
      semester: '4th Semester',
      author: 'MAKAUT University',
      downloads: 943,
      rating: 4.5,
      type: 'PDF',
      experiments: 12,
      university: 'MAKAUT',
      previewContent: 'Biotechnology lab manual covering Microbiology, Biochemistry, Molecular Biology, and Bioprocess Engineering. Experiments include bacterial culturing, enzyme assays, DNA extraction, protein purification, and fermentation processes. Safety protocols and sterile techniques emphasized.',
    },
    {
      id: '8',
      title: 'Chemical Engineering Lab Manual - WBUT/MAKAUT',
      subject: 'Chemical Engineering',
      semester: '5th Semester',
      author: 'MAKAUT University',
      downloads: 876,
      rating: 4.4,
      type: 'PDF',
      experiments: 15,
      university: 'MAKAUT',
      previewContent: 'Chemical engineering lab manual covering Unit Operations, Heat Transfer, Mass Transfer, and Reaction Engineering. Experiments include distillation, extraction, heat exchangers, and reactor design. Process calculations and equipment handling procedures included.',
    },
    {
      id: '9',
      title: 'Instrumentation Lab Manual - VTU',
      subject: 'Instrumentation Engineering',
      semester: '4th Semester',
      author: 'VTU University',
      downloads: 654,
      rating: 4.3,
      type: 'PDF',
      experiments: 13,
      university: 'VTU',
      previewContent: 'Instrumentation engineering lab manual covering Process Control, Sensors & Transducers, and Industrial Automation. Experiments include temperature, pressure, flow measurement, PID controllers, and PLC programming. Calibration procedures and error analysis included.',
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
    },
  ];

  const notes = [
    {
      id: '1',
      title: 'Data Structures & Algorithms Notes',
      subject: 'Computer Science',
      semester: '3rd Semester',
      author: 'Rajesh Kumar',
      downloads: 1250,
      rating: 4.8,
      type: 'PDF',
      size: '2.5 MB',
      pages: 45,
      previewContent: 'This comprehensive guide covers all fundamental data structures including Arrays, Linked Lists, Stacks, Queues, Trees, and Graphs. Each topic includes detailed explanations, code examples in C++ and Java, complexity analysis, and practice problems. Perfect for exam preparation and interview practice.',
    },
    {
      id: '2',
      title: 'Organic Chemistry Complete Notes',
      subject: 'Chemistry',
      semester: '2nd Semester',
      author: 'Priya Sharma',
      downloads: 890,
      rating: 4.6,
      type: 'PDF',
      size: '3.2 MB',
      pages: 67,
      previewContent: 'Complete organic chemistry notes covering reaction mechanisms, stereochemistry, biomolecules, and named reactions. Includes clear diagrams, mechanism arrows, and step-by-step explanations. Contains solved examples and previous year questions for thorough understanding.',
    },
    {
      id: '3',
      title: 'Engineering Mathematics - Calculus',
      subject: 'Mathematics',
      semester: '1st Semester',
      author: 'Amit Gupta',
      downloads: 1580,
      rating: 4.9,
      type: 'PDF',
      size: '4.1 MB',
      pages: 89,
      previewContent: 'Detailed calculus notes covering limits, derivatives, integration, differential equations, and series. Each concept explained with multiple examples, graphical representations, and engineering applications. Includes practice problems with detailed solutions.',
    },
  ];

  const questionPapers = [
    {
      id: '1',
      title: 'Data Structures Mid-Term 2023',
      subject: 'Computer Science',
      semester: '3rd Semester',
      year: '2023',
      exam: 'Mid-Term',
      downloads: 934,
      rating: 4.6,
      type: 'PDF',
      previewContent: 'Mid-term examination paper with questions on arrays, linked lists, stacks, queues, and trees. Includes both theoretical concepts and programming problems. Duration: 2 hours, Total marks: 100. Answer key available separately.',
    },
    {
      id: '2',
      title: 'Engineering Mathematics Final 2022',
      subject: 'Mathematics',
      semester: '1st Semester',
      year: '2022',
      exam: 'Final',
      downloads: 1267,
      rating: 4.8,
      type: 'PDF',
      previewContent: 'Final semester examination covering calculus, differential equations, linear algebra, and probability. Mix of theoretical proofs and numerical problems. Duration: 3 hours, Total marks: 100. Previous year trends and important topics highlighted.',
    },
    {
      id: '3',
      title: 'Physics End Semester 2023',
      subject: 'Physics',
      semester: '2nd Semester',
      year: '2023',
      exam: 'End Semester',
      downloads: 845,
      rating: 4.5,
      type: 'PDF',
      previewContent: 'End semester physics examination covering mechanics, thermodynamics, waves, and optics. Includes derivations, numerical problems, and conceptual questions. Duration: 3 hours, Total marks: 100. Marking scheme and common mistakes guide included.',
    },
  ];

  const subjects = ['All', 'Computer Science', 'Engineering', 'Mathematics', 'Physics', 'Chemistry', 'Biology'];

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

      <div className="flex space-x-3">
        <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium cursor-pointer whitespace-nowrap">
          <i className="ri-download-line mr-2"></i>
          Download
        </button>
        <button
          onClick={() => handlePreview(resource)}
          className="flex-1 border border-blue-600 text-blue-600 py-2 px-4 rounded-md hover:bg-blue-50 transition-colors text-sm font-medium cursor-pointer whitespace-nowrap"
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
        return notes;
      case 'lab':
        return labMaterials;
      case 'papers':
        return questionPapers;
      default:
        return notes;
    }
  };

  return (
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
            Lecture Notes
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

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
          <div className="grid md:grid-cols-5 gap-4">
            <div>
              <label htmlFor="subject-filter" className="block text-sm font-medium text-gray-700 mb-2">
                Subject
              </label>
              <div className="relative">
                <select
                  id="subject-filter"
                  className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                >
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
                <i className="ri-arrow-down-s-line absolute right-2 top-2.5 text-gray-400 pointer-events-none"></i>
              </div>
            </div>

            <div>
              <label htmlFor="university-filter" className="block text-sm font-medium text-gray-700 mb-2">
                University
              </label>
              <div className="relative">
                <select
                  id="university-filter"
                  className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                >
                  <option value="">All Universities</option>
                  <option value="MAKAUT">MAKAUT</option>
                  <option value="VTU">VTU</option>
                  <option value="NIT">NIT</option>
                  <option value="IIT">IIT</option>
                  <option value="WBUT">WBUT</option>
                </select>
                <i className="ri-arrow-down-s-line absolute right-2 top-2.5 text-gray-400 pointer-events-none"></i>
              </div>
            </div>

            <div>
              <label htmlFor="semester-filter" className="block text-sm font-medium text-gray-700 mb-2">
                Semester
              </label>
              <div className="relative">
                <select
                  id="semester-filter"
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
                <i className="ri-arrow-down-s-line absolute right-2 top-2.5 text-gray-400 pointer-events-none"></i>
              </div>
            </div>

            <div>
              <label htmlFor="sort-filter" className="block text-sm font-medium text-gray-700 mb-2">
                Sort By
              </label>
              <div className="relative">
                <select
                  id="sort-filter"
                  className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                >
                  <option value="downloads">Most Downloaded</option>
                  <option value="rating">Highest Rated</option>
                  <option value="recent">Recently Added</option>
                </select>
                <i className="ri-arrow-down-s-line absolute right-2 top-2.5 text-gray-400 pointer-events-none"></i>
              </div>
            </div>

            <div className="flex items-end">
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium cursor-pointer whitespace-nowrap">
                Apply Filters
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
              Upload Notes
            </button>
            <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap">
              Upload Lab Material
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
                    <p className="text-blue-800 text-sm">
                      This resource is shared by fellow students. Please respect copyright and use for educational purposes only.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={closePreview}
                  className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-download-line mr-2"></i>
                  Download Now
                </button>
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
  );
}
