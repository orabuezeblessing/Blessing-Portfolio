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
    title: "Data Prof. Survey Dashboard",
    type: "Visualization",
    description: "An end-to-end Power BI dashboard analyzing global data professional survey results, featuring sentiment analysis and salary trends.",
    tags: ["Power BI", "Data Cleaning", "DAX"],
    metrics: [
      { label: "Surveys Analyzed", value: "6.4k" },
      { label: "Insights Generated", value: "12" }
    ]
  },
  {
    id: "02",
    title: "SQL Cleaning Pipeline",
    type: "Data Engineering",
    description: "Comprehensive SQL transformation scripts for sanitizing raw residential property data, improving data integrity for nested records.",
    tags: ["SQL", "Data Cleaning", "PostgreSQL"],
    metrics: [
      { label: "Records Processed", value: "1.2M" },
      { label: "Schema Stability", value: "100%" }
    ]
  },
  {
    id: "03",
    title: "Power BI Case Studies",
    type: "Business Intelligence",
    description: "A collection of interactive reports focusing on retail sales performance and manufacturing supply chain bottlenecks.",
    tags: ["Power BI", "Excel", "Data Modeling"],
    metrics: [
      { label: "Dashboard Count", value: "15+" },
      { label: "Performance Gain", value: "+22%" }
    ]
  }
];

export const SKILLS = [
  { category: "Core Technologies", items: ["SQL (T-SQL, PostgreSQL)", "R Programming", "Python (Pandas)", "Excel (Advanced)"] },
  { category: "Visual Analytics", items: ["Power BI (DAX, M)", "Tableau", "Chart.js", "D3.js"] },
  { category: "Methodologies", items: ["Data Cleaning", "Statistical Modeling", "A/B Testing", "ETL Pipelines"] },
  { category: "Soft Skills", items: ["Critical Thinking", "Technical Reporting", "Stakeholder Mgmt"] }
];

export const VIZ_DATA = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 900 },
];
