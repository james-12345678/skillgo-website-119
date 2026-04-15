import { useEffect, useRef, useState } from "react";
import AIIncubatorLayout from "@/components/AIIncubatorLayout";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const AIIncubator = () => {
  const curriculumRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState("home");
  const [incubationSubTab, setIncubationSubTab] = useState("conversation");
  const [selectedNotification, setSelectedNotification] = useState<number | null>(null);
  const [readNotifications, setReadNotifications] = useState<number[]>([]);
  const [menteeStatus, setMenteeStatus] = useState<Record<number, string>>({
    1: "Active",
    2: "Active",
    3: "Active",
    4: "Completed"
  });
  const [draggedMentee, setDraggedMentee] = useState<number | null>(null);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const handlePdfExport = async () => {
    if (!curriculumRef.current) return;

    try {
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      // Capture the entire curriculum section as one image
      const canvas = await html2canvas(curriculumRef.current, {
        backgroundColor: "#ffffff",
        scale: 1.5,
        allowTaint: true,
        useCORS: true,
        logging: false,
        windowHeight: curriculumRef.current.scrollHeight,
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * pageWidth) / canvas.width;

      // Add first page
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Add additional pages as needed
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save("SkillGo Verify Ltd Curriculum.pdf");
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    }
  };

  const notifications = [
    {
      id: 1,
      title: "Sarah Johnson - Tools/Stack Selection",
      content: "Hi coach, I've selected my tech stack: ChatGPT, Canva, and Perplexity AI for my AI Content Creator Platform. Would love your feedback!",
      fullContent: "Stage: Tools/Stack Selection\n\nHi coach, I've completed my technical stack selection for my AI Content Creator Platform. Here's what I've chosen:\n\n• ChatGPT: For intelligent content generation and ideation\n• Canva: For design and visual content creation tools\n• Perplexity AI: For advanced research and information synthesis\n\nI believe this combination aligns well with my problem scope. Would you have time to review and share any feedback or concerns about these choices? I'm open to adjustments if needed.",
      color: "blue"
    },
    {
      id: 2,
      title: "Sarah Johnson - Problem Definition",
      content: "Hi coach, I've completed my problem statement and scope definition. Ready for your review and guidance.",
      fullContent: "Stage: Problem Definition\n\nHi coach, I've worked through the problem definition phase and I'm ready for your feedback. Here's my scope:\n\nProblem: Small businesses struggle to create consistent, quality marketing content due to time and budget constraints.\n\nSolution: An AI-powered platform that helps generate, design, and optimize content at scale.\n\nDesired Outcome: Empower 100+ small businesses in the first year with affordable AI content creation.\n\nSuccess Criteria:\n• 50+ active users by Q2\n• 80%+ user satisfaction rating\n• Cost reduction of 60% vs traditional content creation\n\nI'd appreciate your thoughts on clarity, feasibility, and any adjustments you'd recommend.",
      color: "blue"
    },
    {
      id: 3,
      title: "Sarah Johnson - Phase 1 Complete",
      content: "I've successfully completed Problem Definition. Ready to move forward to the next stage!",
      fullContent: "Stage: Problem Definition (COMPLETED)\n\nExcited to share that I've successfully completed Phase 1 - Problem Definition! Here's what I've accomplished:\n\n✓ Identified a real-world problem affecting small businesses\n✓ Defined clear desired outcomes and measurable success criteria\n✓ Established scope, intent, and feasibility parameters\n✓ Incorporated feedback and refined my approach\n\nI'm now ready to move on to Phase 2: Tools/Stack Selection. Looking forward to discussing the next steps with you!",
      color: "green"
    }
  ];

  const handleNotificationClick = (id: number) => {
    setSelectedNotification(id);
    if (!readNotifications.includes(id)) {
      setReadNotifications([...readNotifications, id]);
    }
  };

  const handleDragStart = (menteeId: number) => {
    setDraggedMentee(menteeId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (status: string) => {
    if (draggedMentee !== null) {
      setMenteeStatus((prev) => ({
        ...prev,
        [draggedMentee]: status
      }));
      setDraggedMentee(null);
    }
  };

  const handleStatusChange = (menteeId: number, status: string) => {
    setMenteeStatus((prev) => ({
      ...prev,
      [menteeId]: status
    }));
  };

  const handleDragEnd = () => {
    setDraggedMentee(null);
  };

  const dummyMentees = [
    {
      id: 1,
      name: "Sarah Johnson",
      project: "AI Content Creator Platform",
      phase: "Problem Definition",
      status: "Active",
      progress: 25
    },
    {
      id: 2,
      name: "Michael Chen",
      project: "Smart Scheduling Assistant",
      phase: "Tools / Stack Selection",
      status: "Active",
      progress: 50
    },
    {
      id: 3,
      name: "Emma Williams",
      project: "Customer Support Chatbot",
      phase: "AI Navigation",
      status: "Active",
      progress: 75
    },
    {
      id: 4,
      name: "David Martinez",
      project: "AI Resume Builder",
      phase: "Skillgo Engine Submission",
      status: "Completed",
      progress: 100
    }
  ];

  const curriculumPhases = [
    {
      id: 1,
      title: "Ideation (Problem Definition)",
      focus: "The mentee defines the problem they want to solve.",
      menteeActions: [
        "Identifies a real-world problem",
        "Defines desired outcome and success criteria",
        "Sets scope and intent",
      ],
      consultantGuidance: [
        "Refining and challenging problem clarity",
        "Correcting vague or unrealistic ideas",
        "Ensuring focus and feasibility",
      ],
      outcome: "A well-defined and validated problem statement.",
      image: "https://cdn.builder.io/api/v1/image/assets%2F339d34023c93424fb97c16b54a4bb307%2Fb4148f79369a42fd9a3dd29cc39f5b7a?format=webp&width=800&height=1200",
    },
    {
      id: 2,
      title: "Tools / Stack Selection",
      focus: "Choosing the right technical foundation.",
      menteeActions: [
        "Selects AI approach and tools",
        "Chooses development stack",
        "Prepares environment setup direction",
      ],
      consultantGuidance: [
        "Correcting unsuitable tool choices",
        "Ensuring alignment between stack and problem",
        "Validating feasibility and scalability",
      ],
      outcome: "A clear, approved technical stack and setup plan.",
      image: "https://cdn.builder.io/api/v1/image/assets%2F339d34023c93424fb97c16b54a4bb307%2F75b42f0a347e43038089589357a0f501?format=webp&width=800&height=1200",
    },
    {
      id: 3,
      title: "AI Navigation (Skills & Tool Mastery)",
      focus: "Consultant actively teaches how to work with AI tools effectively.",
      menteeActions: [
        "Learns how to use AI tools effectively",
        "Practices prompt engineering and AI workflows",
        "Applies guided exercises in real time",
        "Develops confidence in AI tool usage",
      ],
      consultantGuidance: [
        "Teaching prompt engineering techniques",
        "Demonstrating AI workflows and best practices",
        "Correcting misuse of tools and approaches",
        "Building the mentee's practical AI fluency",
      ],
      outcome: "A mentee who is capable of effectively navigating AI tools and workflows.",
      image: "https://cdn.builder.io/api/v1/image/assets%2F339d34023c93424fb97c16b54a4bb307%2F3ed14b84b9ac4d938cf89255f8656aaa?format=webp&width=800&height=1200",
    },
    {
      id: 4,
      title: "Skillgo Engine Submission (Implementation Proof)",
      focus: "The mentee independently produces and submits a working solution.",
      menteeActions: [
        "Builds and finalizes his/her project",
        "Submits project to Skillgo Engine",
        "Generates a recruiter-ready shareable link",
        "Demonstrates applied skill through output",
      ],
      consultantGuidance: [],
      outcome: "A verified AI project on the Skillgo Engine showing real implementation capability, applied AI tool mastery, and shareable portfolio evidence for recruiters.",
      showConsultantRole: true,
      image: "https://cdn.builder.io/api/v1/image/assets%2F339d34023c93424fb97c16b54a4bb307%2F1e225b37fd4248aaacc6168115c482e6?format=webp&width=800&height=1200",
    },
  ];

  return (
    <AIIncubatorLayout activeTab={activeTab} onTabChange={setActiveTab}>

      {/* Home Tab Content */}
      {activeTab === "home" && (
        <section className="py-8 sm:py-12">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
              <span className="inline-block bg-gradient-to-br from-logo-blue to-logo-gold bg-clip-text text-transparent">
                Welcome to the AI Incubator
              </span>
            </h1>
            <p className="mx-auto max-w-3xl text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
              Guide, mentor, and support students and graduates as they grow into skilled AI professionals
            </p>
          </div>
        </section>
      )}

      {/* Curriculum Tab Content */}
      {activeTab === "curriculum" && (
        <section className="py-8 sm:py-12">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* PDF Export Button */}
            <div className="flex justify-end mb-4">
              <button
                onClick={handlePdfExport}
                className="inline-flex items-center gap-2 px-4 py-2 bg-logo-gold text-white font-semibold rounded-lg hover:bg-logo-blue transition-colors"
              >
                <span>📄</span>
                Download
              </button>
            </div>
            <div ref={curriculumRef} className="space-y-8">
              <h1 className="text-3xl font-bold text-slate-900 mb-8">SkillGo Curriculum</h1>
              {curriculumPhases.map((phase) => (
              <div
                key={phase.id}
                className="phase-card rounded-lg border-2 border-logo-gold/20 bg-gradient-to-br from-white to-logo-gold/5 overflow-hidden"
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-logo-blue/10 to-logo-gold/10 px-6 py-4 border-b border-logo-gold/10">
                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-full bg-gradient-to-br from-logo-blue to-logo-gold flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {phase.id}
                    </span>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-900">{phase.title}</h3>
                      <p className="text-sm text-slate-600 mt-1">Focus: {phase.focus}</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="px-6 py-6 flex gap-8">
                  <div className="flex-1 space-y-6">
                    {/* Mentee Actions */}
                    <div>
                      <h4 className="text-sm font-bold text-logo-blue uppercase tracking-wide mb-2">Mentee does:</h4>
                      <ul className="space-y-1 pl-4">
                        {phase.menteeActions.map((action, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                            <span className="w-1.5 h-1.5 rounded-full bg-logo-blue mt-1.5 flex-shrink-0" />
                            <span>{action}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Consultant Guidance */}
                    {phase.consultantGuidance.length > 0 && (
                      <div>
                        <h4 className="text-sm font-bold text-logo-gold uppercase tracking-wide mb-2">
                          Consultant guides by:
                        </h4>
                        <ul className="space-y-1 pl-4">
                          {phase.consultantGuidance.map((guidance, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                              <span className="w-1.5 h-1.5 rounded-full bg-logo-gold mt-1.5 flex-shrink-0" />
                              <span>{guidance}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Consultant Role for Phase 4 */}
                    {phase.showConsultantRole && (
                      <div>
                        <h4 className="text-sm font-bold text-slate-600 uppercase tracking-wide mb-3">
                          Consultant role:
                        </h4>
                        <p className="text-sm text-slate-600">None</p>
                      </div>
                    )}

                    {/* Outcome */}
                    <div className="pt-4 border-t border-logo-gold/10">
                      <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-2">Outcome:</h4>
                      <p className="text-sm text-slate-700 leading-relaxed">{phase.outcome}</p>
                    </div>
                  </div>

                  {/* Image Section */}
                  {phase.image && (
                    <div className={`flex-shrink-0 ${phase.id === 4 ? 'mt-2' : 'mt-8'}`}>
                      <img
                        src={phase.image}
                        alt={phase.title}
                        className={`h-auto rounded-lg object-cover shadow-md ${phase.id === 4 ? 'w-52' : 'w-96'}`}
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
            </div>
          </div>
        </section>
      )}

      {/* Incubation Room Tab Content */}
      {activeTab === "incubation" && (
        <section className="py-8 sm:py-12 h-[calc(100vh-200px)] flex flex-col">
          <div className="max-w-4xl mx-auto w-full flex flex-col h-full space-y-4">
            {/* Sub-tabs */}
            <div className="flex gap-4 border-b-2 border-slate-200">
              <button
                onClick={() => setIncubationSubTab("conversation")}
                className={`pb-4 px-2 font-semibold transition-colors ${
                  incubationSubTab === "conversation"
                    ? "text-logo-gold border-b-2 border-logo-gold -mb-0.5"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                One on One Conversation
              </button>
              <button
                onClick={() => setIncubationSubTab("mentees")}
                className={`pb-4 px-2 font-semibold transition-colors ml-auto ${
                  incubationSubTab === "mentees"
                    ? "text-logo-gold border-b-2 border-logo-gold -mb-0.5"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                My Mentees
              </button>
            </div>

            {/* One on One Conversation Tab */}
            {incubationSubTab === "conversation" && (
            <div className="flex gap-4 h-full flex-1 min-h-0">
              {/* Chat Area */}
              <div className="flex-1 flex flex-col bg-white rounded-lg border-2 border-slate-200 overflow-hidden">
                {/* Chat Input */}
                <div className="border-t border-slate-200 p-4 bg-white">
                  <textarea
                    placeholder="Type your feedback or guidance for your mentee... Make sure you give detailed guidance"
                    className="w-full h-64 p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-logo-gold resize-none"
                  />
                  <button className="mt-2 w-full bg-logo-gold text-white font-semibold py-2 rounded-lg hover:bg-logo-blue transition-colors">
                    Send Feedback
                  </button>
                </div>
              </div>

              {/* Notifications Area */}
              <div className="w-80 bg-white rounded-lg border-2 border-slate-200 p-4 overflow-y-auto flex flex-col">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Notifications</h3>

                {/* Unread Section */}
                <div className="mb-6">
                  <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wide mb-2">Unread</h4>
                  <div className="space-y-2">
                    {notifications
                      .filter(notif => !readNotifications.includes(notif.id))
                      .map((notif) => (
                        <button
                          key={notif.id}
                          onClick={() => handleNotificationClick(notif.id)}
                          className={`w-full p-3 rounded ring-1 border-l-4 text-left transition-all hover:shadow-md cursor-pointer ${
                            notif.color === "blue"
                              ? "bg-blue-50 border-logo-blue ring-blue-200 hover:bg-blue-100"
                              : "bg-green-50 border-green-600 ring-green-200 hover:bg-green-100"
                          }`}
                        >
                          <p className="text-sm font-semibold text-slate-900">{notif.title}</p>
                          <p className="text-xs text-slate-600 mt-1 line-clamp-2">{notif.content}</p>
                        </button>
                      ))}
                  </div>
                </div>

                {/* Read Section */}
                {readNotifications.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wide mb-2">Read</h4>
                    <div className="space-y-2">
                      {notifications
                        .filter(notif => readNotifications.includes(notif.id))
                        .map((notif) => (
                          <button
                            key={notif.id}
                            onClick={() => handleNotificationClick(notif.id)}
                            className={`w-full p-3 rounded border-l-4 text-left transition-all opacity-60 hover:opacity-100 cursor-pointer ${
                              notif.color === "blue"
                                ? "bg-blue-50 border-logo-blue hover:bg-blue-100"
                                : "bg-green-50 border-green-600 hover:bg-green-100"
                            }`}
                          >
                            <p className="text-sm font-semibold text-slate-900">{notif.title}</p>
                            <p className="text-xs text-slate-600 mt-1 line-clamp-2">{notif.content}</p>
                          </button>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
            )}

            {/* My Mentees Tab - Kanban Board */}
            {incubationSubTab === "mentees" && (
            <div className="grid grid-cols-2 gap-6 flex-1 min-h-0">
              {/* In Progress Column */}
              <div className="flex flex-col bg-white rounded-lg border-2 border-logo-blue/20 overflow-hidden">
                <div className="bg-gradient-to-r from-logo-blue/10 to-logo-gold/10 px-4 py-3 border-b-2 border-logo-blue/20">
                  <h3 className="text-sm font-bold text-logo-blue uppercase tracking-wide">In Progress</h3>
                  <p className="text-xs text-slate-600 mt-1">
                    {dummyMentees.filter(m => menteeStatus[m.id] === "Active" || (m.status === "Active" && !menteeStatus[m.id])).length} mentees
                  </p>
                </div>
                <div
                  onDragOver={handleDragOver}
                  onDrop={() => handleDrop("Active")}
                  className="flex-1 p-4 overflow-y-auto space-y-3 bg-logo-blue/5 hover:bg-logo-blue/10 transition-colors"
                >
                  {dummyMentees
                    .filter(m => (menteeStatus[m.id] || m.status) === "Active")
                    .map((mentee) => (
                      <div
                        key={mentee.id}
                        draggable
                        onDragStart={() => handleDragStart(mentee.id)}
                        onDragEnd={handleDragEnd}
                        className={`p-3 bg-white rounded-lg border-2 border-logo-blue/30 hover:shadow-lg transition-all ${
                          draggedMentee === mentee.id ? "opacity-50 shadow-lg" : ""
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-slate-900">{mentee.name}</p>
                            <p className="text-xs text-slate-500 mt-1">{mentee.project}</p>
                          </div>
                          <div className="flex-shrink-0 relative">
                            <button
                              onClick={() => setOpenDropdown(openDropdown === mentee.id ? null : mentee.id)}
                              className="px-2 py-1 text-xs font-semibold text-white bg-logo-blue hover:bg-logo-blue/90 rounded transition-colors"
                              title="Change status"
                            >
                              Change Status
                            </button>
                            {openDropdown === mentee.id && (
                              <div className="absolute right-0 mt-1 w-40 bg-white rounded-lg border-2 border-logo-blue/30 shadow-lg z-10">
                                <button
                                  onClick={() => {
                                    handleStatusChange(mentee.id, "Active");
                                    setOpenDropdown(null);
                                  }}
                                  className="w-full text-left px-3 py-2 text-sm hover:bg-logo-blue/10 transition-colors first:rounded-t-[6px] border-b border-logo-blue/10"
                                >
                                  ◉ In Progress
                                </button>
                                <button
                                  onClick={() => {
                                    handleStatusChange(mentee.id, "Completed");
                                    setOpenDropdown(null);
                                  }}
                                  className="w-full text-left px-3 py-2 text-sm hover:bg-logo-blue/10 transition-colors last:rounded-b-[6px]"
                                >
                                  ◉ Completed
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  {dummyMentees.filter(m => (menteeStatus[m.id] || m.status) === "Active").length === 0 && (
                    <div className="text-center py-8 text-slate-400">
                      <p className="text-sm">No mentees in progress</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Completed Column */}
              <div className="flex flex-col bg-white rounded-lg border-2 border-logo-gold/20 overflow-hidden">
                <div className="bg-gradient-to-r from-logo-gold/10 to-logo-blue/10 px-4 py-3 border-b-2 border-logo-gold/20">
                  <h3 className="text-sm font-bold text-logo-gold uppercase tracking-wide">Completed</h3>
                  <p className="text-xs text-slate-600 mt-1">
                    {dummyMentees.filter(m => menteeStatus[m.id] === "Completed" || (m.status === "Completed" && !menteeStatus[m.id])).length} mentees
                  </p>
                </div>
                <div
                  onDragOver={handleDragOver}
                  onDrop={() => handleDrop("Completed")}
                  className="flex-1 p-4 overflow-y-auto space-y-3 bg-logo-gold/5 hover:bg-logo-gold/10 transition-colors"
                >
                  {dummyMentees
                    .filter(m => (menteeStatus[m.id] || m.status) === "Completed")
                    .map((mentee) => (
                      <div
                        key={mentee.id}
                        draggable
                        onDragStart={() => handleDragStart(mentee.id)}
                        onDragEnd={handleDragEnd}
                        className={`p-3 bg-white rounded-lg border-2 border-logo-gold/30 hover:shadow-lg transition-all ${
                          draggedMentee === mentee.id ? "opacity-50 shadow-lg" : ""
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-slate-900">{mentee.name}</p>
                            <p className="text-xs text-slate-500 mt-1">{mentee.project}</p>
                          </div>
                          <div className="flex-shrink-0 relative">
                            <button
                              onClick={() => setOpenDropdown(openDropdown === mentee.id ? null : mentee.id)}
                              className="px-2 py-1 text-xs font-semibold text-white bg-logo-gold hover:bg-logo-gold/90 rounded transition-colors"
                              title="Change status"
                            >
                              Change Status
                            </button>
                            {openDropdown === mentee.id && (
                              <div className="absolute right-0 mt-1 w-40 bg-white rounded-lg border-2 border-logo-gold/30 shadow-lg z-10">
                                <button
                                  onClick={() => {
                                    handleStatusChange(mentee.id, "Active");
                                    setOpenDropdown(null);
                                  }}
                                  className="w-full text-left px-3 py-2 text-sm hover:bg-logo-gold/10 transition-colors first:rounded-t-[6px] border-b border-logo-gold/10"
                                >
                                  ◉ In Progress
                                </button>
                                <button
                                  onClick={() => {
                                    handleStatusChange(mentee.id, "Completed");
                                    setOpenDropdown(null);
                                  }}
                                  className="w-full text-left px-3 py-2 text-sm hover:bg-logo-gold/10 transition-colors last:rounded-b-[6px]"
                                >
                                  ◉ Completed
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  {dummyMentees.filter(m => (menteeStatus[m.id] || m.status) === "Completed").length === 0 && (
                    <div className="text-center py-8 text-slate-400">
                      <p className="text-sm">No completed mentees</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
            )}
          </div>
        </section>
      )}

      {/* Notification Modal */}
      {selectedNotification !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-lg">
            {notifications.find(n => n.id === selectedNotification) && (
              <>
                <div className="flex items-center gap-2 mb-3">
                  <div className={`w-3 h-3 rounded-full ${notifications.find(n => n.id === selectedNotification)?.color === "blue" ? "bg-logo-blue" : "bg-green-600"}`}></div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {notifications.find(n => n.id === selectedNotification)?.title}
                  </h2>
                </div>
                <p className="text-slate-700 text-sm whitespace-pre-line mb-4">
                  {notifications.find(n => n.id === selectedNotification)?.fullContent}
                </p>
                <button
                  onClick={() => setSelectedNotification(null)}
                  className="w-full bg-logo-gold text-white font-semibold py-2 rounded-lg hover:bg-logo-blue transition-colors"
                >
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </AIIncubatorLayout>
  );
};

export default AIIncubator;
