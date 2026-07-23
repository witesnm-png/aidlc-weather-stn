# Requirements Clarification Questions — Weather Dashboard

Please answer each question by placing the letter of your choice after the `[Answer]:` tag.
If none of the options match your needs, choose the last option and describe your preference.

---

## Question 1
Which weather data provider would you like to use?

A) OpenWeatherMap (free tier available, widely used)
B) WeatherAPI.com (free tier available, good coverage)
C) Open-Meteo (fully free, no API key required)
D) I already have an API key for a specific provider (describe after [Answer]:)
E) Other (please describe after [Answer]: tag below)

[Answer]: C

---

## Question 2
What frontend technology stack would you prefer?

A) React (with Vite or Create React App)
B) Vue.js
C) Plain HTML/CSS/JavaScript (no framework)
D) Next.js (React with SSR)
E) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 3
What backend technology stack would you prefer?

A) Node.js with Express
B) Python with FastAPI
C) Python with Flask
D) Java with Spring Boot
E) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 4
How should cities be stored/persisted between sessions?

A) In-memory only (data resets on server restart — simplest option)
B) JSON file on disk (lightweight persistence, no DB setup)
C) SQLite database (simple file-based DB)
D) PostgreSQL or MySQL (full relational database)
E) Other (please describe after [Answer]: tag below)

[Answer]: C

---

## Question 5
What weather information should be displayed per city?

A) Current conditions only (temperature, description, humidity, wind)
B) Current conditions + today's hourly forecast
C) Current conditions + 5-day daily forecast
D) Current conditions + both hourly and multi-day forecast
E) Other (please describe after [Answer]: tag below)

[Answer]: C

---

## Question 6
How should the cities dashboard be displayed?

A) Card grid layout — each city in its own card
B) List view — cities stacked vertically with weather info
C) Table layout — cities in rows with weather columns
D) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 7
Should the app support removing/deleting a city from the list?

A) Yes — users can add AND remove cities
B) No — add only, no deletion needed
C) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 8
Should weather data refresh automatically?

A) Yes — auto-refresh every few minutes while the page is open
B) No — only fetch when a city is added or the user manually refreshes
C) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 9
What is the deployment target for this application?

A) Local development only (run on my machine)
B) AWS (e.g., EC2, ECS, Lambda + S3)
C) Other cloud provider or hosting service (describe after [Answer]:)
D) Docker container (portable, local or cloud)
E) Other (please describe after [Answer]: tag below)

[Answer]: D

---

## Question 10
Do you need user authentication (login/accounts)?

A) No — single-user app, no authentication needed
B) Yes — basic username/password login
C) Yes — integrate with a third-party auth provider (Google, GitHub, etc.)
D) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question: Security Extensions
Should security extension rules be enforced for this project?

A) Yes — enforce all SECURITY rules as blocking constraints (recommended for production-grade applications)
B) No — skip all SECURITY rules (suitable for PoCs, prototypes, and experimental projects)
X) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## Question: Property-Based Testing Extension
Should property-based testing (PBT) rules be enforced for this project?

A) Yes — enforce all PBT rules as blocking constraints (recommended for projects with business logic, data transformations, serialization, or stateful components)
B) Partial — enforce PBT rules only for pure functions and serialization round-trips (suitable for projects with limited algorithmic complexity)
C) No — skip all PBT rules (suitable for simple CRUD applications, UI-only projects, or thin integration layers with no significant business logic)
X) Other (please describe after [Answer]: tag below)

[Answer]: C
