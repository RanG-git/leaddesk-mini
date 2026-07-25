# LeadDesk Mini — 3-Minute Walkthrough Script

**[0:00–0:20] Intro**
"Hi, I'm [your name], and this is LeadDesk Mini — a full-stack Lead Management System I built for the Digital Heroes internship task. It's a React and Node/Express application backed by MongoDB, with JWT-based admin authentication. Let me walk through it."

**[0:20–0:50] Landing Page**
"This is the public landing page — dark theme, glassmorphism cards, and a hero section built with Framer Motion animations. Scrolling down, we've got a services section, a 'why choose us' block, testimonials, and an FAQ, all leading toward the lead capture form."

**[0:50–1:20] Submitting a Lead**
"Here's the lead form. It validates on the client with React Hook Form — try submitting empty, and you get inline errors instantly. Let's fill it out and submit... and we get a toast confirmation. Behind the scenes, that request also gets validated again on the server with express-validator, so bad data can never reach the database even if someone bypasses the frontend."

**[1:20–1:40] Database**
"Switching to MongoDB Atlas — here's the lead we just submitted, stored with its status defaulted to 'New,' plus automatic createdAt and updatedAt timestamps."

**[1:40–2:00] Authentication**
"Now let's log into the admin dashboard. This isn't a hardcoded check — the backend hashes and compares passwords with bcrypt, and on success issues a JWT that the frontend stores and attaches to every future request. If I try to hit /admin without a valid token, I get redirected straight back to login."

**[2:00–2:30] Dashboard**
"Here's the dashboard — live stats for total, new, contacted, and closed leads, a searchable and filterable table, and pagination. I can search by name or email, filter by status, and everything updates in real time."

**[2:30–2:45] Status Update**
"Let's toggle this lead's status from New to Contacted — updates instantly, no page reload. I can also delete a lead, which prompts a confirmation modal first so nothing gets removed by accident."

**[2:45–3:00] Deployment & Future Improvements**
"The frontend is deployed on Vercel, the backend on Render, and the database on MongoDB Atlas. Looking ahead, I'd like to add email notifications on new lead submission, CSV export from the dashboard, and a token blocklist for proper server-side logout. Thanks for watching."
