# Build & up
docker-compose up --build

# Backend
cd backend
npm install
npm test

# Frontend
cd frontend
npm install
npm run dev

# Executar E2E (Playwright)
npx playwright test
