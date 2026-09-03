const fs = require("fs");
const path = require("path");

function buildPDF() {
  const streamData = `BT
/F1 18 Tf
50 740 Td
(ADARSH SINGH) Tj
0 -18 Td
/F1 9 Tf
(Email: adarshsingh011a@gmail.com  |  GitHub: github.com/07adarsh1  |  LinkedIn: linkedin.com/in/adarshsingh77) Tj
0 -24 Td
/F1 12 Tf
(EDUCATION) Tj
0 -14 Td
/F1 9 Tf
(SRM Institute of Science and Technology - B.Tech Computer Science Engineering  (2023 - 2027)  |  CGPA: 9.6 / 10) Tj
0 -22 Td
/F1 12 Tf
(FEATURED ENGINEERING PROJECTS) Tj
0 -14 Td
/F1 10 Tf
(1. SkillSnap - AI Resume Analyzer & Job Matcher [Live: https://skillsnap.space]) Tj
0 -12 Td
/F1 9 Tf
(   Stack: Node.js, Express.js, Firebase, Embeddings, Generative AI, REST APIs) Tj
0 -11 Td
(   Highlights: Processed 50+ candidate resumes, automated ATS scoring, and semantic job matching.) Tj
0 -15 Td
/F1 10 Tf
(2. Velora - Full-Stack E-Commerce Platform [Live: https://velora-ecommerce-dun.vercel.app]) Tj
0 -12 Td
/F1 9 Tf
(   Stack: React, Node.js, Express.js, MongoDB, TanStack Query, JWT) Tj
0 -11 Td
(   Highlights: 42 catalog items, 53 integration test suites, rotating refresh tokens, HMAC payment checks.) Tj
0 -15 Td
/F1 10 Tf
(3. SoulNest - AI-Powered Mental Wellness Platform [Smart India Hackathon 2025]) Tj
0 -12 Td
/F1 9 Tf
(   Stack: React, Node.js, Express.js, NLP, REST APIs. 6-member cross-functional hackathon team.) Tj
0 -11 Td
(   Highlights: 50+ demo users, conversational AI reflection, sentiment insight tracking.) Tj
0 -22 Td
/F1 12 Tf
(TECHNICAL SKILLS) Tj
0 -14 Td
/F1 9 Tf
(Languages: C++, Python, JavaScript, SQL  |  Frontend: React.js, Next.js, HTML5, CSS3, Tailwind CSS) Tj
0 -12 Td
(Backend: Node.js, Express.js, REST APIs, JWT, RBAC  |  Databases: MongoDB, MySQL, Firebase) Tj
0 -12 Td
(AI / ML: NLP, LLM Integration, Embeddings  |  Core CS: DSA, OOP, DBMS, OS, Computer Networks) Tj
0 -22 Td
/F1 12 Tf
(ACHIEVEMENTS & CERTIFICATIONS) Tj
0 -14 Td
/F1 9 Tf
(Smart India Hackathon 2025 Qualifier (Nationally selected among 10,000+ teams)) Tj
0 -12 Td
(180+ Data Structures & Algorithms problems solved on LeetCode) Tj
0 -12 Td
(Oracle Certified AI Foundations Associate  |  Commonwealth Bank Software Engineering Simulation) Tj
0 -12 Td
(Natural Language Processing - NPTEL  |  Certified Big Data & Data Science Bootcamp - C-DAC, Noida) Tj
ET`;

  const streamLength = Buffer.byteLength(streamData, "utf-8");

  const objects = [
    `1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj`,
    `2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj`,
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>\nendobj`,
    `4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj`,
    `5 0 obj\n<< /Length ${streamLength} >>\nstream\n${streamData}\nendstream\nendobj`,
  ];

  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  let currentOffset = 9; // length of '%PDF-1.4\n'

  const bodyParts = [];
  for (const obj of objects) {
    const offsetStr = String(currentOffset).padStart(10, "0");
    xref += `${offsetStr} 00000 n \n`;
    const objBuffer = Buffer.from(obj + "\n", "utf-8");
    currentOffset += objBuffer.length;
    bodyParts.push(objBuffer);
  }

  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${currentOffset}\n%%EOF\n`;

  const finalPdf = Buffer.concat([
    Buffer.from("%PDF-1.4\n", "utf-8"),
    ...bodyParts,
    Buffer.from(xref + trailer, "utf-8"),
  ]);

  const dest = path.join(__dirname, "..", "public", "resume.pdf");
  fs.writeFileSync(dest, finalPdf);
  console.log("Written resume.pdf to:", dest);
}

buildPDF();
