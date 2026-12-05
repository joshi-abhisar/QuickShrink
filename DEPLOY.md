# Traxl — Deployment Guide (Netlify + Render)

Yeh project **2 parts** mein deploy hota hai:

| Part | Platform | Free tier |
|------|----------|-----------|
| Frontend (React) | **Netlify** | Haan |
| Backend (Spring Boot) | **Render** | Haan (with limits) |
| Database | **Render PostgreSQL** ya **Neon** | Haan |

---

## Step 0: GitHub par code push karo

Abhi project git repo nahi hai. Pehle GitHub par repo banao:

1. [github.com/new](https://github.com/new) par jao — repo name: `traxl-url-shortener`
2. Terminal mein:

```powershell
cd "x:\Deepak\UseCases\AI Projects\QuickShrink-upgraded"
git init -b main
git add .
git commit -m "Prepare Traxl for deployment"
git remote add origin https://github.com/YOUR_USERNAME/traxl-url-shortener.git
git push -u origin main
```

> `.env` files gitignore mein hain — secrets push nahi honge.

---

## Step 1: Database (PostgreSQL)

### Option A — Render PostgreSQL (recommended, same dashboard)

1. [render.com](https://render.com) → Sign up
2. **New +** → **PostgreSQL**
3. Name: `traxl-db`, Region: Singapore (ya closest)
4. Create karne ke baad **Connections** tab se ye values copy karo:
   - Internal Database URL
   - Username, Password, Host, Port, Database name

**JDBC URL format** (Render ke liye):

```
jdbc:postgresql://dpg-xxxxx-a.singapore-postgres.render.com:5432/traxl_db_xxxx
```

### Option B — Neon (free, fast)

1. [neon.tech](https://neon.tech) → Create project
2. Connection string copy karo aur `jdbc:` prefix add karo:

```
jdbc:postgresql://ep-xxxxx.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
```

---

## Step 2: Backend deploy (Render)

1. Render dashboard → **New +** → **Web Service**
2. GitHub repo connect karo
3. Settings:

| Setting | Value |
|---------|-------|
| Name | `traxl-backend` |
| Root Directory | `url-shortener-sb` |
| Runtime | **Docker** |
| Instance Type | Free |

4. **Environment Variables** add karo:

```env
DATABASE_URL=jdbc:postgresql://HOST:5432/DATABASE?sslmode=require
DATABASE_USERNAME=your_db_user
DATABASE_PASSWORD=your_db_password
DATABASE_DRIVER=org.postgresql.Driver
DATABASE_DIALECT=org.hibernate.dialect.PostgreSQLDialect
JWTS_SECRET_KEY=ek-bohot-lamba-random-secret-min-32-chars
FRONTEND_URL=https://YOUR-SITE.netlify.app
```

> `FRONTEND_URL` abhi placeholder rakho — Step 3 ke baad update karoge.

5. **Create Web Service** → deploy ~5–10 min lagta hai
6. Deploy hone ke baad URL milega, jaise: `https://traxl-backend.onrender.com`

**Test:** Browser mein `https://traxl-backend.onrender.com/api/auth/test` (404 aana normal hai — matlab server up hai)

---

## Step 3: Frontend deploy (Netlify)

1. [netlify.com](https://netlify.com) → Sign up → **Add new site** → **Import from Git**
2. GitHub repo select karo
3. Build settings:

| Setting | Value |
|---------|-------|
| Base directory | `url-shortener-react` |
| Build command | `npm run build` |
| Publish directory | `url-shortener-react/dist` |

4. **Environment variables**:

```env
VITE_BACKEND_URL=https://traxl-backend.onrender.com
VITE_REACT_FRONT_END_URL=https://YOUR-SITE.netlify.app
```

> Pehli baar `VITE_REACT_FRONT_END_URL` mein temporary Netlify URL daal sakte ho; deploy ke baad actual URL se update karo.

5. **Deploy site**

Netlify URL milega jaise: `https://traxl-app.netlify.app`

---

## Step 4: Final wiring (important)

Deploy ke baad **dono jagah URLs update** karo:

### Render (backend) — `FRONTEND_URL` update:

```
FRONTEND_URL=https://traxl-app.netlify.app
```

Render → Service → Environment → Save → **Manual Deploy** (redeploy)

### Netlify (frontend) — env update:

```
VITE_REACT_FRONT_END_URL=https://traxl-app.netlify.app
VITE_BACKEND_URL=https://traxl-backend.onrender.com
```

Netlify → Site settings → Environment → **Trigger deploy**

---

## Step 5: Smoke test

- [ ] `https://your-site.netlify.app` — landing page load
- [ ] Register / Login
- [ ] Short URL create
- [ ] Custom alias
- [ ] `/s/your-alias` redirect
- [ ] Dashboard search / QR code

---

## Common issues

| Problem | Fix |
|---------|-----|
| CORS error | `FRONTEND_URL` Render par exact Netlify URL hona chahiye (no trailing `/`) |
| Backend slow / 502 | Render free tier cold start ~30s — pehli request wait karo |
| DB connection fail | `DATABASE_URL` mein `?sslmode=require` add karo (PostgreSQL cloud) |
| Short links 404 | `VITE_REACT_FRONT_END_URL` sahi Netlify URL hona chahiye |
| Build fail (Java) | Docker runtime use karo — `Dockerfile` already fixed hai |

---

## Custom domain (optional)

**Netlify:** Site settings → Domain management → Add custom domain  
**Render:** Service → Settings → Custom Domain

Domain set karne ke baad dono env vars mein naya domain update karo aur redeploy.

---

## Cost summary (free tier)

- Netlify: Free (100GB bandwidth/month)
- Render Web Service: Free (750 hrs/month, sleeps after 15 min idle)
- Render PostgreSQL: Free 90 days, phir $7/month — ya Neon free tier use karo permanently free ke liye
