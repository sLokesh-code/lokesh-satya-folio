/* ==========================================================================
   content.js  —  THE ONLY FILE YOU NORMALLY NEED TO EDIT
   --------------------------------------------------------------------------
   Everything on the site is rendered from this object. Edit, save, refresh.
   To publish: git add . && git commit -m "update" && git push

   ADD A BLOG POST  → add one object at the TOP of the `blogs` array below.
   REMOVE A SECTION → empty its array ([]); empty sections hide themselves.
   ========================================================================== */

window.PROFILE = {
  name: "Lokesh Satyavada",
  // The hero cycles through these, typed out one by one.
  roles: [
    "DevSecOps Engineer",
    "Platform Engineer",
    "Site Reliability Engineering",
    "MLOps Infrastructure",
  ],
  tagline:
    "I automate cloud infrastructure, ship secure CI/CD pipelines and keep AWS and Azure environments cheap, observable and resilient.",
  location: "Hyderabad, India",
  email: "lokesh.1512@hotmail.com",
  // TODO: replace YOUR-HANDLE with your real LinkedIn handle.
  linkedin: "https://www.linkedin.com/in/YOUR-HANDLE",
  // Optional: add  github: "https://github.com/YOUR-USERNAME"  to show a GitHub link.
  github: "",

  /* --------------------------------------------------------------------
     HERO DEMO: the live "secure edge" panel next to your name.
     Each event sends one packet across the network diagram and prints a log
     line plus a "# why" lesson. Events play in order and loop.
       verdict: "ALLOW" or "DENY"
       path:    "user-app"       user → WAF → ALB → app        (normal traffic)
                "app-db"         app → database                (internal traffic)
                "attacker-edge"  attacker → stopped at WAF/firewall
                "attacker-db"    attacker → stopped at the isolated DB subnet
     IPs use documentation ranges (RFC 5737), never real addresses.
     -------------------------------------------------------------------- */
  demo: {
    command: "./watch-edge.sh   # stream WAF + security-group decisions",
    events: [
      { verdict: "ALLOW", path: "user-app", log: "tcp 198.51.100.24 → alb:443  rule=allow-https", why: "only HTTPS is public; the ALB forwards to a private app" },
      { verdict: "DENY", path: "attacker-edge", log: "tcp 203.0.113.7 → :22  rule=no-public-ssh", why: "admins use SSM Session Manager, so port 22 never opens" },
      { verdict: "DENY", path: "attacker-edge", log: "GET /api?id=1' OR '1'='1  waf=SQLi-managed-rule", why: "the WAF drops injection before it reaches the app" },
      { verdict: "ALLOW", path: "app-db", log: "tcp app → db:5432  sg-app → sg-db", why: "security group references security group, not an IP range" },
      { verdict: "DENY", path: "attacker-db", log: "tcp 203.0.113.50 → db:5432  no-route", why: "the isolated subnet has no route to the internet at all" },
      { verdict: "DENY", path: "attacker-edge", log: "203.0.113.9 scan ports 1-1024  rate-limit", why: "port scans get throttled and flagged" },
    ],
  },

  about: [
    "DevSecOps engineer with 1.7+ years of experience building secure delivery pipelines and automating cloud infrastructure on AWS and Azure.",
    "I put security checks (SAST, SCA, DAST) into every commit, PR and release. I also run self-hosted observability for AI/LLM workloads and design disaster-recovery setups for production products. Open to DevSecOps, DevOps, SRE, platform and MLOps roles.",
  ],

  // Headline numbers. `value` is shown large, `label` underneath.
  stats: [
    { value: "$11K", label: "monthly cloud spend saved" },
    { value: "34%", label: "cost reduction ($32K → $23K)" },
    { value: "3", label: "AWS credentials" },
    { value: "1.7+", label: "years in DevOps / DevSecOps" },
  ],

  // One panel per audience you want to attract.
  capabilities: [
    {
      title: "Security",
      tag: "DevSecOps",
      items: ["SonarQube (SAST)", "OWASP Dependency-Check (SCA)", "Trivy", "OWASP ZAP (DAST)", "Secure Java/Python CI/CD"],
    },
    {
      title: "Platform & IaC",
      tag: "Platform",
      items: ["Terraform", "Terragrunt", "CloudFormation", "Azure Bicep", "Helm", "Kubernetes", "Docker & Compose", "GitHub Actions"],
    },
    {
      title: "SRE & Observability",
      tag: "SRE",
      items: ["Prometheus", "Grafana", "OpenTelemetry", "Tempo", "Warm-standby & active-active DR", "Cost anomaly alerting"],
    },
    {
      title: "MLOps / AI Infra",
      tag: "MLOps",
      items: ["vLLM on EC2 (HA + auto-scaling)", "LLM performance-test infrastructure", "Self-hosted LLM observability", "Private-network deployments"],
    },
  ],

  experience: [
    {
      role: "DevSecOps Engineer (SDE-I)",
      org: "Backflipt Software Solutions",
      period: "Mar 2025 — Present",
      bullets: [
        { label: "DevSecOps", text: "Integrated SonarQube (SAST), OWASP Dependency-Check (SCA) and Trivy into CI on every commit, PR and release. Led DAST testing with OWASP ZAP across secure Java/Python pipelines." },
        { label: "TransferIQ (MFT product)", text: "Built the AWS CloudFormation infrastructure (ECS, SQS, S3, EventBridge, Transfer Family SFTP/AS2) for a managed file transfer product published on AWS Marketplace. Designed DR strategies: warm standby and multi-site active-active." },
        { label: "TransferView (MFT product)", text: "Built event-driven, serverless architectures on AWS Lambda and SQS for low-latency, decoupled service communication." },
        { label: "AI/LLM infra & observability", text: "Implemented a self-hosted observability stack (OTEL, Prometheus, Grafana, Tempo). Configured HA and auto-scaling for vLLM on EC2 to support Lumen performance testing." },
        { label: "Lumen deployment", text: "Deployed Lumen into a Fortinet private network with Docker, Docker Compose and Nginx. Currently migrating the infrastructure to Azure with Azure Bicep." },
        { label: "Platform operations", text: "Day-to-day Kubernetes network debugging, plus ongoing CI/CD pipeline fixes and enhancements." },
      ],
    },
    {
      role: "DevOps Engineer (Intern)",
      org: "Backflipt Software Solutions",
      period: "Dec 2024 — Mar 2025",
      bullets: [
        { label: "Cloud cost optimization", text: "Built an automated start/stop scheduling pipeline (GitHub Actions, Terraform, Terragrunt, Helm). Used AWS Cost Explorer and Anomaly Detection to decommission unused EC2, EBS and S3 resources. Cut monthly spend from $32,000 to $23,000 ($11,000 saved, 34%)." },
        { label: "Budgets & alerting", text: "Set up budget planning and alerts to track spend and prevent overruns across environments." },
      ],
    },
  ],

  // Optional per project: link (live demo / write-up), repo (source code)
  projects: [
    {
      name: "Cost-Optimization Scheduler",
      stack: ["GitHub Actions", "Terraform", "Terragrunt", "Helm", "AWS Cost Explorer"],
      desc: "Automated start/stop scheduling for non-production environments plus cleanup of unused resources. Result: $11K/month saved (34%).",
    },
    {
      name: "TransferIQ & TransferView",
      stack: ["CloudFormation", "ECS", "Lambda", "SQS", "EventBridge", "Transfer Family"],
      desc: "Infrastructure for two managed-file-transfer products: SFTP/AS2 on ECS (published to AWS Marketplace) and an event-driven serverless pipeline.",
    },
    {
      name: "LLM Observability & Serving",
      stack: ["vLLM", "EC2", "OpenTelemetry", "Prometheus", "Grafana", "Tempo"],
      desc: "Self-hosted tracing and metrics for AI workloads, with HA and auto-scaling for vLLM to support performance testing.",
    },
    {
      name: "CI/CD for Containerized Java Apps",
      stack: ["Jenkins", "Ansible", "Kubernetes", "AWS", "Docker"],
      desc: "Automated pipeline: Jenkins for CI, Ansible for CD, zero-downtime deployments to Kubernetes on AWS.",
    },
    {
      name: "AWS Cloud Resume Challenge",
      stack: ["S3", "Lambda", "Route 53", "DynamoDB", "IaC", "GitHub Actions"],
      desc: "A serverless résumé site on AWS, provisioned as code and deployed through GitHub Actions.",
    },
    {
      name: "Image Dehazing with GMAN",
      stack: ["Python", "CNN", "Deep Learning"],
      desc: "Generic Model-Agnostic convolutional Network that restores colour and detail in hazy images (B.Tech project).",
    },
  ],

  /* --------------------------------------------------------------------
     BLOG / "TRANSMISSIONS"  — newest first. Copy one block per post.
     The section stays hidden while this array is empty.

     Example (uncomment and edit):
       {
         title: "How I cut our AWS bill by 34%",
         url: "https://medium.com/@you/your-post",
         date: "2026-01-15",            // YYYY-MM-DD
         tags: ["AWS", "FinOps"],
         summary: "One sentence on what the reader will learn.",
       },
     -------------------------------------------------------------------- */
  blogs: [],

  certifications: [
    "AWS Certified Solutions Architect – Associate (SAA-C03)",
    "AWS Certified Cloud Practitioner (CLF-C01)",
    "AWS Partner: Advanced AWS Well-Architected",
  ],
};
