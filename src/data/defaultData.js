const defaultData = {
  systems: [
    {
      id: "core-banking",
      name: "Core Banking System",
      nameLocal: "Цөм банкны систем",
      targetGoLiveDate: "2026-07-01",
      phases: [
        {
          id: "cb-1",
          name: "Requirements Analysis & Gap Assessment",
          status: "completed",
          progress: 100,
          startDate: "2026-01-15",
          endDate: "2026-02-28",
          notes: "Бүх шаардлага тодорхойлогдсон"
        },
        {
          id: "cb-2",
          name: "System Configuration & Parameterization",
          status: "completed",
          progress: 100,
          startDate: "2026-02-15",
          endDate: "2026-03-30",
          notes: "Параметрүүд тохируулагдсан"
        },
        {
          id: "cb-3",
          name: "Data Migration",
          status: "in-progress",
          progress: 60,
          startDate: "2026-03-15",
          endDate: "2026-04-30",
          notes: "Өгөгдөл шилжүүлэлт явагдаж байна"
        },
        {
          id: "cb-4",
          name: "Integration Development",
          status: "in-progress",
          progress: 40,
          startDate: "2026-03-20",
          endDate: "2026-05-15",
          notes: "GL, Channel интеграци"
        },
        {
          id: "cb-5",
          name: "User Acceptance Testing (UAT)",
          status: "pending",
          progress: 0,
          startDate: "2026-05-01",
          endDate: "2026-05-30",
          notes: ""
        },
        {
          id: "cb-6",
          name: "Performance & Security Testing",
          status: "pending",
          progress: 0,
          startDate: "2026-05-15",
          endDate: "2026-06-10",
          notes: ""
        },
        {
          id: "cb-7",
          name: "User Training",
          status: "pending",
          progress: 0,
          startDate: "2026-05-20",
          endDate: "2026-06-15",
          notes: ""
        },
        {
          id: "cb-8",
          name: "Parallel Run",
          status: "pending",
          progress: 0,
          startDate: "2026-06-10",
          endDate: "2026-06-25",
          notes: ""
        },
        {
          id: "cb-9",
          name: "Go-Live & Cutover",
          status: "pending",
          progress: 0,
          startDate: "2026-06-25",
          endDate: "2026-07-01",
          notes: ""
        }
      ]
    },
    {
      id: "digital-banking",
      name: "Digital Banking",
      nameLocal: "Дижитал банк",
      targetGoLiveDate: "2026-08-15",
      phases: [
        {
          id: "db-1",
          name: "UX/UI Design & Prototyping",
          status: "completed",
          progress: 100,
          startDate: "2026-01-10",
          endDate: "2026-03-01",
          notes: "Дизайн батлагдсан"
        },
        {
          id: "db-2",
          name: "Mobile App Development",
          status: "in-progress",
          progress: 55,
          startDate: "2026-03-01",
          endDate: "2026-05-30",
          notes: "iOS, Android хөгжүүлэлт"
        },
        {
          id: "db-3",
          name: "Internet Banking Development",
          status: "in-progress",
          progress: 35,
          startDate: "2026-03-15",
          endDate: "2026-06-15",
          notes: "Web portal хөгжүүлэлт"
        },
        {
          id: "db-4",
          name: "API Gateway & Integration",
          status: "in-progress",
          progress: 25,
          startDate: "2026-03-20",
          endDate: "2026-06-01",
          notes: "API layer"
        },
        {
          id: "db-5",
          name: "Security & Penetration Testing",
          status: "pending",
          progress: 0,
          startDate: "2026-06-01",
          endDate: "2026-06-30",
          notes: ""
        },
        {
          id: "db-6",
          name: "UAT & Beta Testing",
          status: "pending",
          progress: 0,
          startDate: "2026-06-15",
          endDate: "2026-07-15",
          notes: ""
        },
        {
          id: "db-7",
          name: "App Store Submission & Approval",
          status: "pending",
          progress: 0,
          startDate: "2026-07-15",
          endDate: "2026-08-01",
          notes: ""
        },
        {
          id: "db-8",
          name: "Go-Live & Launch",
          status: "pending",
          progress: 0,
          startDate: "2026-08-01",
          endDate: "2026-08-15",
          notes: ""
        }
      ]
    }
  ],
  statusUpdates: [
    {
      id: "update-1",
      systemId: "core-banking",
      text: "Core Banking UAT орчин бэлтгэгдсэн",
      timestamp: "2026-04-03T10:30:00Z",
      author: "Төслийн баг"
    },
    {
      id: "update-2",
      systemId: "digital-banking",
      text: "Mobile app-ийн alpha хувилбар бэлэн болсон",
      timestamp: "2026-04-02T14:00:00Z",
      author: "Хөгжүүлэлтийн баг"
    },
    {
      id: "update-3",
      systemId: "core-banking",
      text: "Өгөгдөл шилжүүлэлтийн 1-р шат амжилттай дууссан",
      timestamp: "2026-04-01T09:00:00Z",
      author: "Төслийн баг"
    }
  ],
  settings: {
    dashboardTitle: "Banking Systems Go-Live Dashboard",
    lastUpdated: null
  }
};

export default defaultData;
