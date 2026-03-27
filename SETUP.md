# PM Internship AI Advisor
**Find Your Perfect Internship Match**

PM Internship AI Advisor is a comprehensive full-stack application that helps Indian youth find ideal internship recommendations under the Prime Minister Internship Scheme. By analyzing their resumes and profiles using OpenRouter AI, it generates top sector matches, skill gaps, and a personalized learning roadmap.

---

## 📋 Prerequisites
Before you begin, ensure you have the following installed:
- Node.js version `^18.17.0` or `^20.x` or later
- MySQL (using XAMPP, Railway, or any local MySQL server)
- An account specifically for Google Cloud (for Google OAuth)
- An account for OpenRouter (to access Mistral 7B Instruct)

---

## 🚀 Step-by-step Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/pm-internship-advisor.git
   cd pm-internship-advisor
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Environment Variables**
   - Copy `.env.example` to `.env`
   ```bash
   cp .env.example .env
   ```
   - Open `.env` and fill in each variable according to the instructions in the next section.

4. **Set up MySQL Database**
   - Ensure your MySQL server is running (e.g., using XAMPP or Railway).
   - Update `DATABASE_URL` in `.env`.
   - Run Prisma migrations to generate the database schema:
   ```bash
   npx prisma migrate dev --name init
   ```
   - This command will automatically generate the Prisma Client. If you need to generate it manually later, run:
   ```bash
   npx prisma generate
   ```

5. **Run the Development Server**
   ```bash
   npm run dev
   ```
   - Make sure all `.env` values are properly set.
   - The app should be running at `http://localhost:3000`.

---

## 🔑 How to Get API Keys

### OpenRouter API Key
1. Go to [OpenRouter](https://openrouter.ai/) and create an account.
2. Navigate to your **Settings** or **API Keys**.
3. Create a new key and assign it to `OPENROUTER_API_KEY` in your `.env`.

### Google OAuth Credentials
1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project.
3. In the left menu, select **APIs & Services** > **Credentials**.
4. Click **Create Credentials** > **OAuth client ID**.
5. Set Application type to **Web application**.
6. Under **Authorized redirect URIs**, add: `http://localhost:3000/api/auth/callback/google`
7. Copy the generated `Client ID` to `GOOGLE_CLIENT_ID` and `Client Secret` to `GOOGLE_CLIENT_SECRET`.

### NextAuth Secret
1. Run the following command in terminal:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
2. Paste the generated output into `NEXTAUTH_SECRET` in your `.env`.

---

## 🗄️ Database Setup
The app uses MySQL as the data source with Prisma ORM. 
- A schema configuration can be found in `prisma/schema.prisma`. 
- To sync models with your database schema, run `npx prisma db push` or `npx prisma migrate dev`.
- Make sure to review the `mysql://user:password@host:port/dbname` format for the `DATABASE_URL` in your `.env`.

---

## 🌍 Deployment Options

### Connecting Railway for MySQL
1. Log in to [Railway](https://railway.app/).
2. Click **New Project** > **Provision MySQL**.
3. Click on the MySQL project and go to the **Connect** tab.
4. Copy the **MySQL Connection URL** (in the Prisma format) and use it as `DATABASE_URL` during production deployment.

### Deploying to Vercel
1. Push your code to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your GitHub repository.
4. In the Environment Variables segment, add all the values situated in your `.env` (including the Railway connection string).
5. Ensure the Vercel branch setup defaults to executing `npm run build` which will build the project.
6. Click **Deploy**.

---

## 🧪 Testing the Application
Follow these steps to ensure full functionality:
1. **Visit Home:** Browse to `http://localhost:3000`. Navigate seamlessly using the navbar.
2. **Login / Register:** Click **Get Started**, register using the custom credentials or Google OAuth and make sure it automatically navigates to `/apply`.
3. **Wizard Step 1:** Fill out realistic university or generic student data. Note validation prompts work seamlessly.
4. **Wizard Step 2:** Use the drag and drop feature to upload a PDF resume. Verify the client-side parsing previews raw text correctly.
5. **Wizard Step 3:** Select interested sectors and input generic interests. Submit to proceed.
6. **Results Evaluation:** Watch the Analysis screen progress. Observe matching results in dashboard showcasing skills, strengths, and Rechart visualizations. Make sure to log any progress tracked through the user roadmap paths.

---

## 🛠️ Troubleshooting

1. **Error:** `TypeError: Module "pdfjs-dist" has no exported member...`
   - *Fix:* Clear `<appDataDir>/.next`, and review NextJs configuration imports in `next.config.ts`.
2. **Error:** `PrismaClientInitializationError: Can't reach database server...`
   - *Fix:* Double-check your MySQL instance is running and the credentials within `DATABASE_URL` match.
3. **Error:** NextAuth throws `MissingSecretError`.
   - *Fix:* Ensure `NEXTAUTH_SECRET` is populated in your environment variables.
4. **Error:** OpenRouter returns `401 Unauthorized`.
   - *Fix:* Confirm funds/credits or key permissions for Mistral 7B via your OpenRouter dashboard.
5. **Error:** Resume parsing doesn't start or `pdf.worker` crashes.
   - *Fix:* Disable browser ad-blockers for local development, as they may block some scripts imported via CDN.
6. **Error:** Google Login says `redirect_uri_mismatch`.
   - *Fix:* Ensure you added `/api/auth/callback/google` EXACTLY like this on Google Cloud Console.
7. **Error:** Server error on `/api/analyze` request.
   - *Fix:* The payload is potentially large or schema mismatch from AI. Usually restarting handles timeout issues.
8. **Error:** `P1012: The datasource property url is no longer supported.`
   - *Fix:* Assure the version of your used `@prisma/client` and `prisma` CLI correlates globally for execution requirements (v5 vs v7 changes).
9. **Error:** `bcryptjs` breaking in Next.js Server Components.
   - *Fix:* Exclude it from the edge/client bundler explicitly via `serverExternalPackages` inside your `next.config.ts`.
10. **Error:** Styles not propagating or appearing.
    - *Fix:* Delete `.next` directory and restart the builder using `npm run dev`. Verify `globals.css` structure isn't stripped.

---

## 📁 Folder Structure

- `app/` - The Next.js 14 structured pages and layouts. (Protected Pages, Landing, NextAuth implementation)
- `app/api/` - Houses all serverless capabilities for database modifications, profile analysis logic, and external queries.
- `components/` - Segments out all reusable elements grouped logically into UI layouts including:
  - `landing/` - Frontpage marketing layout logic.
  - `shared/` - Common UI (Navbars, Loading Screens).
  - `ui/` - Abstracted generalized components (Buttons, Dropdowns).
  - `wizard/` - Profile assembly tracking forms mapping context states to `/apply`.
  - `results/` & `roadmap/` - AI-generated recommendation abstractions.
- `lib/` - Important backend implementations (Parsers, Singleton databases, Type specifications, Schema logic).
- `store/` - Zustand cross-component form storage mechanism (`useAppStore.ts`).
- `prisma/` - Database models and schemas.

---

## 📚 Updating Resources (Skills Mapping)

If you'd like to adjust roadmap logic or insert new courses to be matched:
1. Open `src/lib/skillResources.ts`.
2. Locate the exported object array `export const skillResources: Record<string, SkillResource>`.
3. Fill down the key string mapped to learning materials consisting of properties: `platform`, `title`, `url`, `duration`, `difficulty`.
4. Your application will automatically digest the variables next runtime build.
