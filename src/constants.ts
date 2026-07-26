export interface Project {
  id: string;
  title: string;
  type: string;
  description: string;
  tags: string[];
  metrics: { label: string; value: string }[];
}

export const PROJECTS: Project[] = [
  {
    id: "01",
    title: "E-Commerce Sales Analysis & Forecasting",
    type: "Data Science",
    description: "Analysed 6 months of Zempaa Stores e-commerce data — customer purchasing patterns, seasonal trends, and product performance — using Python and SQL across the full data science pipeline. Recommendations guided pricing, inventory planning, and targeted promotions.",
    tags: ["Python", "SQL", "Forecasting"],
    metrics: [
      { label: "Revenue Uplift", value: "+12%" },
      { label: "Data Window", value: "6 Mo" }
    ]
  },
  {
    id: "02",
    title: "Data Professional Survey Dashboard",
    type: "Business Intelligence",
    description: "Built an end-to-end Power BI solution on 600 data analyst job applications — applying DAX, Power Query, and statistical methods to surface insights on skills, experience, and hiring trends. Fully documented and reproducible.",
    tags: ["Power BI", "DAX", "Power Query"],
    metrics: [
      { label: "Applications Analysed", value: "600" },
      { label: "Reproducible", value: "100%" }
    ]
  },
  {
    id: "03",
    title: "Inventory Optimisation & Automated Reporting",
    type: "Predictive Analytics",
    description: "Designed and deployed predictive and forecasting pipelines to optimise inventory at Zempaa Stores, and built automated Power BI/Excel dashboards that gave executives real-time visibility into sales and stock.",
    tags: ["Python", "Power BI", "Forecasting"],
    metrics: [
      { label: "Stock Waste Cut", value: "20%" },
      { label: "Reporting Time", value: "-40%" }
    ]
  }
];

export const SKILLS = [
  { category: "Python", items: ["pandas", "numpy", "scipy", "scikit-learn", "statsmodels"] },
  { category: "SQL & Databases", items: ["Querying", "Data Manipulation", "Relational Databases"] },
  { category: "Statistics", items: ["Regression", "Forecasting", "Hypothesis Testing"] },
  { category: "Machine Learning", items: ["Supervised / Unsupervised", "Feature Engineering", "Pipelines"] },
  { category: "Visualisation", items: ["Power BI", "Matplotlib", "Seaborn", "Excel"] },
  { category: "Soft Skills", items: ["Teamwork", "Communication", "Critical Thinking", "Collaboration"] }
];

// Real, resume-backed impact (% improvement) delivered across recent projects.
export const VIZ_DATA = [
  { name: 'Revenue', value: 12 },
  { name: 'Inventory', value: 20 },
  { name: 'Reporting', value: 40 },
];
