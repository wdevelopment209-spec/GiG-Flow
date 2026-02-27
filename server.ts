import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock data based on the document analysis
  const baseTickets = [
    {
      id: 1,
      client: "ulisespaiz",
      title: "Edit Small Text in 2 PDFs",
      priority: "Medium",
      status: "Closed",
      assignedTo: "Subhan Babar",
      createdDate: "2025-11-07",
      dueDate: "2025-11-08",
      description: "Minor text correction in Outpatient Vestibular.pdf and Outpatient Super Bill.pdf.",
      overview: "The documents displayed 'B.' instead of her complete last name 'Besch'.",
      requirements: ["Update 'Heather B.' to 'Heather Besch' consistently."],
      workPerformed: ["Reviewed documents", "Edited name field", "Ensured formatting consistency"],
      skills: ["PDF Editing", "Attention to Detail"]
    },
    {
      id: 2,
      client: "suzanne_oasispc",
      title: "Develop Fillable PDF",
      priority: "Critical",
      status: "Closed",
      assignedTo: "Subhan Babar",
      createdDate: "2025-11-06",
      dueDate: "2025-11-07",
      description: "Development and correction of a fillable PDF form based on DISC - Participant Workbook.pdf.",
      overview: "Task required starting from page 8 and ensuring all required form fields were properly added.",
      requirements: ["Begin editing from page 8", "Add missing text fields", "Add checkboxes for Strengths/Struggles from page 10"],
      workPerformed: ["Identified missing fields", "Created aligned checkboxes", "Corrected formatting"],
      skills: ["Advanced PDF Form Development", "Adobe Acrobat"]
    },
    {
      id: 33,
      client: "jarekg399",
      title: "Remake & Develop Advanced Fillable PDF",
      priority: "High",
      status: "Closed",
      assignedTo: "Subhan Babar",
      createdDate: "2026-01-25",
      dueDate: "2026-01-28",
      description: "Technical Verification Protocol – AMBER GRID 261 (EN) for industrial energy systems.",
      overview: "Engineering-grade fillable PDF with automatic calculations and validation.",
      requirements: ["Do NOT change text content", "Improve spacing/readability only", "JavaScript validation required"],
      workPerformed: ["Created fixed-row power tables", "Implemented SUM calculations", "Added warning logic"],
      skills: ["JavaScript Validation", "Industrial Engineering Style"]
    },
    {
      id: 75,
      client: "professorpennys",
      title: "Fix Checkbox & Calculation Issues",
      priority: "High",
      status: "Closed",
      assignedTo: "Subhan Babar",
      createdDate: "2026-02-18",
      dueDate: "2026-02-20",
      description: "Fix cross-selecting checkboxes and broken calculation totals in Medicaid Qualification forms.",
      overview: "Issues with shared field names causing cross-selection and incorrect totals.",
      requirements: ["Rename every checkbox with unique names", "Fix 'Living' checkboxes showing circles", "Correct Medicaid calculation errors"],
      workPerformed: ["Global rename of fields", "Forced check style to checkmark", "Corrected horizontal/vertical totals"],
      skills: ["Complex Logic Debugging", "Global Field Management"]
    }
  ];

  // Generate 98 tickets to match the stats
  const tickets = Array.from({ length: 98 }, (_, i) => {
    const base = baseTickets[i % baseTickets.length];
    const priorities = ["Low", "Medium", "High", "Critical"];
    const statuses = ["Open", "In Progress", "QA", "Closed"];
    return {
      ...base,
      id: i + 1,
      priority: priorities[i % 4],
      status: statuses[i % 4],
      client: i < 4 ? base.client : `${base.client}_${i + 1}`,
      title: i < 4 ? base.title : `${base.title} (Batch ${Math.floor(i / 4) + 1})`
    };
  });

  const risks = [
    {
      id: "R-101",
      category: "Technical Risk",
      title: "Cross-Platform PDF Inconsistency",
      severity: "Critical",
      probability: 85,
      impact: "High",
      mitigation: "Implement standardized field naming and avoid Acrobat-only JS features. Test on Apple Preview and mobile viewers.",
      owner: "Subhan Babar",
      evolution: [
        { date: "2025-11-01", status: "Identified", note: "Initial discovery of JS breaking in non-Adobe viewers." },
        { date: "2025-12-15", status: "Escalated", note: "Major client reported broken calculations on iPad." },
        { date: "2026-02-10", status: "Mitigated", note: "Standardized calculation script library implemented." }
      ]
    },
    {
      id: "R-102",
      category: "Security Risk",
      title: "Sensitive Data Mirroring",
      severity: "High",
      probability: 40,
      impact: "Critical",
      mitigation: "Mandatory field audit for shared names. Implement 'Clear on Close' scripts for SSN fields.",
      owner: "Aniqagulfam35",
      evolution: [
        { date: "2026-01-10", status: "Identified", note: "Ghost fields found mirroring SSN data across pages." },
        { date: "2026-01-20", status: "Resolved", note: "Global field renaming protocol established." }
      ]
    },
    {
      id: "R-103",
      category: "Operational Risk",
      title: "High Volume QA Bottleneck",
      severity: "Medium",
      probability: 60,
      impact: "Medium",
      mitigation: "Automate pre-flight checks for duplicate field names and tab order.",
      owner: "Abdul Saboor",
      evolution: [
        { date: "2026-02-01", status: "Identified", note: "QA turnaround exceeding 48 hours for large batches." }
      ]
    }
  ];

  const optimizations = [
    { id: 1, category: "Performance", title: "API Response Virtualization", progress: 75, description: "Implementing server-side pagination for ticket list." },
    { id: 2, category: "Scalability", title: "SQLite Migration", progress: 40, description: "Moving from in-memory arrays to persistent disk storage." },
    { id: 3, category: "UI/UX", title: "Dark Mode Support", progress: 90, description: "Applying theme variables across all components." },
    { id: 4, category: "Database", title: "Indexing Strategy", progress: 20, description: "Optimizing search queries for client-specific lookups." }
  ];

  // API Routes
  app.get("/api/tickets", (req, res) => {
    const { page = 1, limit = 10, search = "", priority, status } = req.query;
    let filtered = tickets;

    if (search) {
      filtered = filtered.filter(t => 
        t.title.toLowerCase().includes(String(search).toLowerCase()) || 
        t.client.toLowerCase().includes(String(search).toLowerCase())
      );
    }

    if (priority) filtered = filtered.filter(t => t.priority === priority);
    if (status) filtered = filtered.filter(t => t.status === status);

    const startIndex = (Number(page) - 1) * Number(limit);
    const paginated = filtered.slice(startIndex, startIndex + Number(limit));

    res.json({
      data: paginated,
      total: filtered.length,
      page: Number(page),
      totalPages: Math.ceil(filtered.length / Number(limit))
    });
  });

  app.get("/api/risks", (req, res) => res.json(risks));
  app.get("/api/optimizations", (req, res) => res.json(optimizations));

  app.get("/api/stats", (req, res) => {
    res.json({
      total: tickets.length,
      completed: tickets.filter(t => t.status === 'Closed').length,
      pending: tickets.filter(t => t.status !== 'Closed').length,
      highPriority: tickets.filter(t => t.priority === 'Critical' || t.priority === 'High').length
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);

    // Explicitly serve index.html for non-API routes in dev mode
    app.get("*", async (req, res, next) => {
      const url = req.originalUrl;
      if (url.startsWith("/api")) return next();

      try {
        let template = fs.readFileSync(path.resolve(__dirname, "index.html"), "utf-8");
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ "Content-Type": "text/html" }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist/index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
