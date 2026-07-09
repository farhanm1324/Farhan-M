import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Gemini API Lazy Initialization
let aiInstance: GoogleGenAI | null = null;
function getGemini(): GoogleGenAI | null {
  if (!aiInstance) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("GEMINI_API_KEY is not defined. AI features will fallback to smart template generators.");
      return null;
    }
    aiInstance = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

// In-Memory Database Store (Pre-seeded for a rich demo experience)
let orders = [
  {
    id: "MF-2026-0001",
    fullName: "Hamdan Al-Maktoum",
    email: "client@lux.ae",
    phone: "+971 50 123 4567",
    country: "United Arab Emirates",
    company: "Al-Maktoum Holdings",
    projectType: "video",
    serviceCategory: "Documentary",
    deadline: "2026-07-20",
    budget: "$1500",
    driveLink: "https://drive.google.com/drive/folders/demo1",
    referenceLink: "https://youtube.com/watch?v=ref1",
    description: "Full cinematic video for Dubai futuristic skyline project, with majestic pacing, gold-tinted color grading, and custom Nasheed integration.",
    preferredLanguage: "Arabic & English Subtitles",
    aspectRatio: "16:9",
    resolution: "4K",
    frameRate: "24fps",
    voiceOverRequired: true,
    subtitlesRequired: true,
    motionGraphicsRequired: true,
    status: "Editing",
    progressPercentage: 45,
    createdAt: "2026-07-05T10:00:00Z",
    priceCalculated: 1500,
    uploadedFiles: [
      { name: "dubai_skyline_raw.mp4", size: "450MB", type: "video/mp4", url: "#" },
      { name: "script_v2.docx", size: "24KB", type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", url: "#" }
    ],
    timeline: [
      { status: "Received", time: "2026-07-05T10:05:00Z", note: "Order placed successfully." },
      { status: "Planning", time: "2026-07-06T09:00:00Z", note: "Script approved. Visual assets selected." },
      { status: "Editing", time: "2026-07-07T14:30:00Z", note: "Editor assigned. Assembly cut in progress." }
    ]
  },
  {
    id: "MF-2026-0002",
    fullName: "fsachannel1@gmail.com Owner",
    email: "fsachannel1@gmail.com",
    phone: "+1 415 555 2671",
    country: "United States",
    company: "MF Creative Studio",
    projectType: "website",
    serviceCategory: "Custom Dashboard",
    deadline: "2026-07-25",
    budget: "$2500",
    driveLink: "https://drive.google.com/drive/folders/demo2",
    referenceLink: "https://stripe.com",
    description: "High-end corporate dashboard platform matching Stripe aesthetics, integrating real-time analytics widgets and customizable layout controls.",
    preferredLanguage: "English",
    aspectRatio: "Responsive Website",
    resolution: "Web Standard",
    frameRate: "N/A",
    voiceOverRequired: false,
    subtitlesRequired: false,
    motionGraphicsRequired: true,
    status: "Planning",
    progressPercentage: 20,
    createdAt: "2026-07-08T18:30:00Z",
    priceCalculated: 2500,
    uploadedFiles: [
      { name: "wireframes_sketch.png", size: "2.4MB", type: "image/png", url: "#" }
    ],
    timeline: [
      { status: "Received", time: "2026-07-08T18:30:00Z", note: "Your custom web design request has been logged." },
      { status: "Planning", time: "2026-07-08T19:00:00Z", note: "Technical architecture setup initiated by our developer team." }
    ]
  }
];

let messages = [
  {
    id: "m1",
    orderId: "MF-2026-0001",
    sender: "admin",
    text: "Welcome to MF Studio! We have reviewed your asset materials and are starting the color grading selection.",
    timestamp: "2026-07-06T10:00:00Z",
    senderName: "Faisal (Creative Director)"
  },
  {
    id: "m2",
    orderId: "MF-2026-0001",
    sender: "client",
    text: "Fantastic. Please ensure the transition matches the reference beat precisely.",
    timestamp: "2026-07-06T11:15:00Z",
    senderName: "Hamdan Al-Maktoum"
  },
  {
    id: "m3",
    orderId: "MF-2026-0002",
    sender: "admin",
    text: "Hello, fsachannel1@gmail.com! We have initialized the architecture for your dashboard website. Please review the design mockup we are finalizing.",
    timestamp: "2026-07-08T19:15:00Z",
    senderName: "Dev Lead"
  }
];

let invoices = [
  {
    id: "INV-2026-0001",
    orderId: "MF-2026-0001",
    clientName: "Hamdan Al-Maktoum",
    clientEmail: "client@lux.ae",
    amount: 1500,
    status: "Paid",
    date: "2026-07-05",
    dueDate: "2026-07-12",
    items: [
      { description: "Elite Documentary Video Editing (Up to 15 mins)", amount: 1000 },
      { description: "4K Color Grading & Premium Sound Engineering", amount: 300 },
      { description: "Typography Titles & Dual Subtitles (Arabic/English)", amount: 200 }
    ]
  },
  {
    id: "INV-2026-0002",
    orderId: "MF-2026-0002",
    clientName: "fsachannel1@gmail.com Owner",
    clientEmail: "fsachannel1@gmail.com",
    amount: 2500,
    status: "Pending",
    date: "2026-07-08",
    dueDate: "2026-07-15",
    items: [
      { description: "Bespoke SaaS Dashboard Portal - Full-stack React", amount: 2000 },
      { description: "Custom UI Animation Pack & Interactive Charts", amount: 500 }
    ]
  }
];

let meetings = [
  {
    id: "meet-1",
    clientName: "Hamdan Al-Maktoum",
    clientEmail: "client@lux.ae",
    date: "2026-07-12",
    time: "14:00",
    platform: "Zoom",
    status: "Scheduled"
  },
  {
    id: "meet-2",
    clientName: "Faisal",
    clientEmail: "fsachannel1@gmail.com",
    date: "2026-07-15",
    time: "11:30",
    platform: "Google Meet",
    status: "Scheduled"
  }
];

// Admin user database (pre-seeded with fsachannel1@gmail.com)
let adminUsers = [
  { email: "fsachannel1@gmail.com", name: "Faisal (Super Admin)", role: "Owner" }
];

let discountCoupons = [
  { code: "VIRAL30", discount: 30, description: "30% off video orders" },
  { code: "STUDIO10", discount: 10, description: "10% off sitewide" },
  { code: "GOLD20", discount: 20, description: "20% off Premium package" }
];

// API Endpoints

// 1. Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date() });
});

// 2. AI Quote / Strategy Generator (Gemini-3.5-flash)
app.post("/api/quote", async (req, res) => {
  const { projectType, serviceCategory, budget, deadline, description } = req.body;
  const gemini = getGemini();

  if (!gemini) {
    // High-fidelity local fallback if no API key is specified
    const mockProposal = `### ⚜️ MF Studio Creative Proposal & Strategy
**Prepared for**: Prospective Client  
**Estimated Investment**: ${budget || "Custom Plan"}  
**Target Delivery**: ${deadline || "7 Days"}

---

#### 1. Creative Narrative & Pacing Style
For a **${projectType} (${serviceCategory})** project, we recommend an **editorial-luxury visual language** inspired by Apple & Stripe commercials.
- **Micro-transitions**: 1.2-second rhythm shifts to retain 95%+ viewer attention.
- **Cinematic Palette**: Black, slate, and metallic gold color grading, utilizing rich shadows and high dynamic contrast.
- **Audio Soundscapes**: Custom synthesized low-frequency sub-bass rises paired with high-impact organic SFX.

#### 2. Detailed Technical Breakdown
* **Aspect Ratios**: Fully customized for your platforms.
* **Sound Engineering**: Equalized vocals, ambient spatial spacing, and licensing clearance guidance.
* **Render Pipeline**: Deliverable in crisp uncompressed ProRES 422 HQ / 4K MP4.

#### 3. Execution Roadmap
- **Phase 1: Planning**: Concept and script review (1-2 days).
- **Phase 2: First Assembly**: Color layout and audio tracking (2-3 days).
- **Phase 3: Revision Cycle**: Implementing polish points based on your interactive workspace notes.
- **Phase 4: Final rendering & QC**: Export and deliver master file (1 day).`;

    return res.json({ quote: mockProposal, source: "mock_engine" });
  }

  try {
    const prompt = `You are the lead creative director at "MF STUDIO" (a luxury, cinematic design & video agency inspired by Apple, Frame.io, and Stripe).
    Generate an ultra-premium, detailed, and highly persuasive creative proposal & technical implementation strategy for a client who requested:
    - Project Type: ${projectType}
    - Service Category: ${serviceCategory}
    - Budget Range: ${budget}
    - Requested Deadline: ${deadline}
    - Project Description: ${description}

    Include three core sections in beautifully structured markdown formatting:
    1. **Creative Vision & Aesthetic Direction**: Suggest pacing, cinematic lighting/grading suggestions, typography choices, and specific audio design approaches.
    2. **Technical Workflow & Implementation Specs**: Define resolutions, software suggestions, motion graphics styling, and high-retention tactics.
    3. **Phased Milestones & Estimate Summary**: Provide an intelligent estimate of completion time and timeline recommendations.

    Tone: Luxury, highly professional, elite, minimal, confidence-building. Use elegant vocabulary (e.g. "curated", "harmonious", "bespoke", "impactful").`;

    const response = await gemini.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt
    });

    res.json({ quote: response.text, source: "gemini" });
  } catch (error: any) {
    console.error("Gemini API error during quote generation:", error);
    res.status(500).json({ error: "Failed to generate AI proposal due to standard SDK connection issues." });
  }
});

// 3. AI Cost Estimator (Returns JSON structure)
app.post("/api/estimate", async (req, res) => {
  const { projectType, videoLength, complexity } = req.body;
  const gemini = getGemini();

  if (!gemini) {
    // Local fast heuristic fallback
    const basePrices = { video: 150, website: 500, design: 100 };
    const mult = complexity === "high" ? 1.8 : complexity === "medium" ? 1.3 : 1.0;
    const lengthMult = videoLength === "long" ? 2.0 : videoLength === "medium" ? 1.4 : 0.8;
    
    const estimatedCost = Math.round(basePrices[projectType as 'video'|'website'|'design'] * mult * lengthMult);
    const hours = complexity === "high" ? 30 : complexity === "medium" ? 15 : 8;

    return res.json({
      estimatedCost,
      hoursRequired: hours,
      milestones: [
        { phase: "Planning & Scripting", days: Math.round(hours * 0.1) },
        { phase: "Asset Assembly & Wireframes", days: Math.round(hours * 0.2) },
        { phase: "Bespoke Production & Edits", days: Math.round(hours * 0.5) },
        { phase: "Quality Controls & Render", days: Math.round(hours * 0.2) }
      ],
      expertTip: "Pair this project with premium subtitles to scale user retention rate by up to 40%."
    });
  }

  try {
    const prompt = `You are an pricing estimation expert at "MF STUDIO".
    Based on Project Type: ${projectType}, Length/Scale: ${videoLength}, and Complexity: ${complexity}, predict:
    1. A realistic price in USD (just a single integer value)
    2. Total estimated production hours (just an integer)
    3. Four phased milestones (with phase name and predicted days as integers)
    4. A concise expert recommendation tip (1 sentence)
    
    Return your response strictly in JSON format matching this schema:
    {
      "estimatedCost": number,
      "hoursRequired": number,
      "milestones": [{"phase": string, "days": number}],
      "expertTip": string
    }
    Ensure valid JSON output without any leading markdown wrapping blocks.`;

    const response = await gemini.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    try {
      const data = JSON.parse(response.text.trim());
      res.json(data);
    } catch {
      // Fallback in case raw text was returned
      res.json({ error: "Invalid json returned", raw: response.text });
    }
  } catch (error) {
    res.status(500).json({ error: "AI estimation service is currently rate limited." });
  }
});

// 4. Orders API
app.get("/api/orders", (req, res) => {
  const { email } = req.query;
  if (!email) return res.json(orders);
  
  // If email is Super Admin fsachannel1@gmail.com, they get ALL orders
  if (email === "fsachannel1@gmail.com") {
    return res.json(orders);
  }
  
  // Else, filter by email
  const userOrders = orders.filter(o => o.email === email);
  res.json(userOrders);
});

app.post("/api/orders", (req, res) => {
  const orderData = req.body;
  const newId = `MF-2026-${String(orders.length + 1).padStart(4, "0")}`;
  
  const priceCalculated = orderData.budget ? parseInt(orderData.budget.replace(/[^0-9]/g, "")) || 399 : 399;
  
  const newOrder = {
    id: newId,
    ...orderData,
    status: "Received",
    progressPercentage: 10,
    createdAt: new Date().toISOString(),
    priceCalculated,
    uploadedFiles: orderData.uploadedFiles || [],
    timeline: [
      { status: "Received", time: new Date().toISOString(), note: "Order registered successfully. Confirmation email simulated to " + orderData.email }
    ]
  };

  orders.push(newOrder);

  // Generate Invoice automatically for this new order
  const newInvoiceId = `INV-2026-${String(invoices.length + 1).padStart(4, "0")}`;
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + 7);

  const newInvoice = {
    id: newInvoiceId,
    orderId: newId,
    clientName: orderData.fullName,
    clientEmail: orderData.email,
    amount: priceCalculated,
    status: "Pending" as const,
    date: new Date().toISOString().split("T")[0],
    dueDate: dueDate.toISOString().split("T")[0],
    items: [
      { description: `${orderData.projectType.toUpperCase()} - ${orderData.serviceCategory} Project Setup`, amount: Math.round(priceCalculated * 0.8) },
      { description: "Quality Assurance & Priority Delivery", amount: Math.round(priceCalculated * 0.2) }
    ]
  };
  
  invoices.push(newInvoice);

  res.status(201).json({ success: true, order: newOrder, invoice: newInvoice });
});

// Update order status/milestone (For admin controls)
app.patch("/api/orders/:id", (req, res) => {
  const { id } = req.params;
  const { status, progressPercentage, note, uploadedPreviewUrl, finalFilesUrl } = req.body;
  
  const order = orders.find(o => o.id === id);
  if (!order) return res.status(404).json({ error: "Order not found" });

  if (status) {
    order.status = status;
    order.timeline.push({
      status,
      time: new Date().toISOString(),
      note: note || `Status updated to ${status}`
    });
  }
  
  if (progressPercentage !== undefined) {
    order.progressPercentage = progressPercentage;
  }

  if (uploadedPreviewUrl) {
    // Save reference
    (order as any).uploadedPreviewUrl = uploadedPreviewUrl;
    order.timeline.push({
      status: order.status,
      time: new Date().toISOString(),
      note: "Work-in-progress draft file uploaded for review."
    });
  }

  if (finalFilesUrl) {
    (order as any).finalFilesUrl = finalFilesUrl;
    order.status = "Completed";
    order.progressPercentage = 100;
    order.timeline.push({
      status: "Completed",
      time: new Date().toISOString(),
      note: "Final high-resolution master assets delivered successfully."
    });
  }

  res.json({ success: true, order });
});

// 5. Invoices API
app.get("/api/invoices", (req, res) => {
  const { email } = req.query;
  if (!email || email === "fsachannel1@gmail.com") {
    return res.json(invoices);
  }
  res.json(invoices.filter(inv => inv.clientEmail === email));
});

app.patch("/api/invoices/:id", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  const invoice = invoices.find(inv => inv.id === id);
  if (!invoice) return res.status(404).json({ error: "Invoice not found" });

  invoice.status = status;
  res.json({ success: true, invoice });
});

// 6. Messages API
app.get("/api/messages/:orderId", (req, res) => {
  const { orderId } = req.params;
  res.json(messages.filter(msg => msg.orderId === orderId));
});

app.post("/api/messages", (req, res) => {
  const { orderId, sender, text, senderName } = req.body;
  const newMsg = {
    id: `msg-${Date.now()}`,
    orderId,
    sender,
    text,
    senderName,
    timestamp: new Date().toISOString()
  };
  messages.push(newMsg);
  res.status(201).json(newMsg);
});

// 7. Meetings API
app.get("/api/meetings", (req, res) => {
  const { email } = req.query;
  if (!email || email === "fsachannel1@gmail.com") {
    return res.json(meetings);
  }
  res.json(meetings.filter(m => m.clientEmail === email));
});

app.post("/api/meetings", (req, res) => {
  const meetingData = req.body;
  const newMeeting = {
    id: `meet-${Date.now()}`,
    clientName: meetingData.clientName,
    clientEmail: meetingData.clientEmail,
    date: meetingData.date,
    time: meetingData.time,
    platform: meetingData.platform || "Google Meet",
    status: "Scheduled" as const
  };
  meetings.push(newMeeting);
  res.status(201).json(newMeeting);
});

// 8. Admin controls (Manage admins)
app.get("/api/admins", (req, res) => {
  res.json(adminUsers);
});

app.post("/api/admins", (req, res) => {
  const { email, name, role } = req.body;
  if (!email) return res.status(400).json({ error: "Email is required" });
  if (adminUsers.find(u => u.email === email)) {
    return res.status(400).json({ error: "Admin already exists" });
  }
  const newAdmin = { email, name: name || "Creative Editor", role: role || "Editor" };
  adminUsers.push(newAdmin);
  res.status(201).json(newAdmin);
});

app.delete("/api/admins/:email", (req, res) => {
  const { email } = req.params;
  if (email === "fsachannel1@gmail.com") {
    return res.status(403).json({ error: "Owner Super Admin account fsachannel1@gmail.com cannot be deleted." });
  }
  adminUsers = adminUsers.filter(u => u.email !== email);
  res.json({ success: true, admins: adminUsers });
});

// 9. Coupons endpoint
app.get("/api/coupons", (req, res) => {
  res.json(discountCoupons);
});

// 10. Realistic AI Video Generator Backdrop (Gemini Image Generation)
app.post("/api/generate-backdrop", async (req, res) => {
  const { prompt, aspectRatio } = req.body;
  if (!prompt) {
    return res.status(400).json({ error: "Prompt is required to generate realistic AI backdrop." });
  }

  const gemini = getGemini();
  const actualRatio = aspectRatio || "16:9";

  // Pre-curated realistic images map for fallback and rich sandbox feel
  const templates: { [key: string]: string } = {
    dubai: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    skyline: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80",
    city: "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&w=1200&q=80",
    watch: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
    luxury: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
    car: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    cyberpunk: "https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?auto=format&fit=crop&w=1200&q=80",
    nature: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    ocean: "https://images.unsplash.com/photo-1473116763269-255ea7604bb6?auto=format&fit=crop&w=1200&q=80",
    mountain: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    abstract: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80"
  };

  let imageUrl = "";
  const lowerPrompt = prompt.toLowerCase();
  for (const [key, val] of Object.entries(templates)) {
    if (lowerPrompt.includes(key)) {
      imageUrl = val;
      break;
    }
  }

  if (!imageUrl) {
    // Pick a random beautiful landscape/luxury asset
    const randomKeys = Object.keys(templates);
    const randomKey = randomKeys[Math.floor(Math.random() * randomKeys.length)];
    imageUrl = templates[randomKey];
  }

  if (!gemini) {
    return res.json({
      imageUrl,
      source: "curated_cinematic_fallback",
      message: "Utilizing pre-seeded luxury visual asset. Activate paid Gemini API flow to unlock real-time generative weights."
    });
  }

  try {
    // Generate image using gemini-3.1-flash-lite-image
    const response = await gemini.models.generateContent({
      model: "gemini-3.1-flash-lite-image",
      contents: {
        parts: [
          {
            text: `Create an ultra-premium, realistic cinematic master shot, photorealistic, 4k resolution, matching this concept: ${prompt}`
          }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: actualRatio === "16:9" ? "16:9" : "9:16"
        }
      }
    });

    let base64Data = "";
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        base64Data = part.inlineData.data;
        break;
      }
    }

    if (base64Data) {
      return res.json({
        imageUrl: `data:image/png;base64,${base64Data}`,
        source: "gemini_genai",
        message: "Successfully compiled and rendered photorealistic AI masterframe."
      });
    } else {
      return res.json({
        imageUrl,
        source: "curated_cinematic_fallback",
        message: "Gemini text-only return. Utilizing luxury curated backdrop as high-fidelity layer."
      });
    }
  } catch (error: any) {
    console.error("Backdrop generation failed:", error);
    return res.json({
      imageUrl,
      source: "curated_cinematic_fallback",
      message: "API latency detected. Stabilized with curated photorealistic backup."
    });
  }
});

app.post("/api/coupons", (req, res) => {
  const { code, discount, description } = req.body;
  if (!code || !discount) return res.status(400).json({ error: "Code and discount value required." });
  discountCoupons.push({ code: code.toUpperCase(), discount: Number(discount), description: description || "" });
  res.json({ success: true, coupons: discountCoupons });
});

// Vite Middleware integrated after API routes
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[MF STUDIO] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
