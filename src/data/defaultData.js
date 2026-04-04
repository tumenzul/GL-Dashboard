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
          name: "Static data migration",
          status: "pending",
          progress: 0,
          startDate: "",
          endDate: "",
          notes: "",
          parentId: null
        },
        {
          id: "cb-2",
          name: "Financial data migration",
          status: "pending",
          progress: 0,
          startDate: "",
          endDate: "",
          notes: "",
          parentId: null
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
          name: "Data extraction",
          status: "pending",
          progress: 0,
          startDate: "",
          endDate: "",
          notes: "",
          parentId: null
        },
        {
          id: "db-2",
          name: "Data transformation",
          status: "pending",
          progress: 0,
          startDate: "",
          endDate: "",
          notes: "",
          parentId: null
        },
        {
          id: "db-3",
          name: "Retail user data migration",
          status: "pending",
          progress: 0,
          startDate: "",
          endDate: "",
          notes: "",
          parentId: null
        },
        {
          id: "db-3-1",
          name: "Retry failed executions",
          status: "pending",
          progress: 0,
          startDate: "",
          endDate: "",
          notes: "",
          parentId: "db-3"
        },
        {
          id: "db-3-2",
          name: "Data reconciliation",
          status: "pending",
          progress: 0,
          startDate: "",
          endDate: "",
          notes: "",
          parentId: "db-3"
        },
        {
          id: "db-4",
          name: "SME user data migration",
          status: "pending",
          progress: 0,
          startDate: "",
          endDate: "",
          notes: "",
          parentId: null
        },
        {
          id: "db-4-1",
          name: "Retry failed executions",
          status: "pending",
          progress: 0,
          startDate: "",
          endDate: "",
          notes: "",
          parentId: "db-4"
        },
        {
          id: "db-4-2",
          name: "Data reconciliation",
          status: "pending",
          progress: 0,
          startDate: "",
          endDate: "",
          notes: "",
          parentId: "db-4"
        },
        {
          id: "db-5",
          name: "SME Complex Approval matrix manual creation",
          status: "pending",
          progress: 0,
          startDate: "",
          endDate: "",
          notes: "",
          parentId: null
        },
        {
          id: "db-6",
          name: "Joint account migration",
          status: "pending",
          progress: 0,
          startDate: "",
          endDate: "",
          notes: "",
          parentId: null
        },
        {
          id: "db-7",
          name: "Other data migration",
          status: "pending",
          progress: 0,
          startDate: "",
          endDate: "",
          notes: "",
          parentId: null
        },
        {
          id: "db-8",
          name: "Sanity testing",
          status: "pending",
          progress: 0,
          startDate: "",
          endDate: "",
          notes: "",
          parentId: null
        }
      ]
    }
  ],
  statusUpdates: [],
  settings: {
    dashboardTitle: "Banking Systems Go-Live Dashboard",
    lastUpdated: null
  }
};

export default defaultData;
