# მომავლის პროფესიების გზამკვლევი

ვებაპლიკაცია, რომელიც ახალგაზრდებს ციფრული პროფესიის არჩევაში ეხმარება. მომხმარებელი პასუხობს კითხვებს, **Google Gemini** გვირჩევს შესაფერის პროფესიებს, ქმნის სწავლის გეგმას და ჩატში მენტორივით პასუხობს შეკითხვებს. გეგმები ინახება ბაზაში და მომხმარებელი პროგრესს აღნიშნავს.

> ფინალური პროექტი · თემა: ციფრული პროფესიები და მომავლის ტექნოლოგიები

**Live ბმულები** (შეავსე დეპლოიმენტის შემდეგ):
- Front-End (Vercel): `...`
- Back-End API (Render): `...`

## პროექტის მიზანი

ქართულ ენაზე სანდო და გასაგები ინფორმაცია ციფრულ პროფესიებზე მწირია, ახალგაზრდები კი ხშირად შემთხვევით ირჩევენ მიმართულებას. პლატფორმა ერთ ადგილას აერთიანებს პროფესიების კატალოგს, AI რეკომენდაციებს, პერსონალურ სწავლის გეგმას და AI მენტორს.

## ძირითადი ფუნქციები

- **პროფესიების კატალოგი** ძებნითა და კატეგორიების ფილტრით (საჯარო)
- **AI კარიერული მრჩეველი**: ინტერესებისა და უნარების მიხედვით 3 რეკომენდაცია (Gemini)
- **სწავლის გეგმების CRUD**: შექმნა (ხელით ან AI-ით), ნახვა, რედაქტირება, წაშლა
- **პროგრესის თვალყურის დევნება**: დავალებების მონიშვნა, დამატება, წაშლა
- **AI მენტორი**: ჩატი არჩეული პროფესიის კონტექსტში
- რეგისტრაცია/შესვლა (bcrypt + JWT) და დაცული გვერდები

## გამოყენებული ტექნოლოგიები

| ნაწილი | ტექნოლოგია |
|---|---|
| Front-End | React 18, React Router 6, Axios, Tailwind CSS 4 (Mobile-First), Vite |
| Back-End | Node.js, Express 4, express-validator, helmet, cors, express-rate-limit |
| ბაზა | MongoDB (Atlas) + Mongoose |
| უსაფრთხოება | bcryptjs (bcrypt ალგორითმი), JSON Web Token |
| AI | Google Gemini API (მხოლოდ Back-End-იდან) |
| ჰოსტინგი | Vercel (Front), Render (Back), MongoDB Atlas (ბაზა) |

## ფაილური სტრუქტურა

```
future-careers/
├── backend/
│   ├── server.js              # შესვლის წერტილი
│   └── src/
│       ├── app.js             # Express, CORS, მარშრუტები
│       ├── config/            # ბაზა, გარემოს ცვლადების შემოწმება
│       ├── controllers/       # ბიზნეს ლოგიკა (auth, plans, ai, careers)
│       ├── data/              # პროფესიების კატალოგი
│       ├── middleware/        # auth (JWT), validate, errorHandler, rateLimit
│       ├── models/            # User, Plan (Mongoose)
│       ├── routes/            # API მარშრუტები
│       ├── services/gemini.js # Gemini API-სთან მუშაობა
│       └── utils/             # AppError, asyncHandler
└── frontend/
    ├── public/                # favicon, tbc-logo.png
    └── src/
        ├── api/               # axios კლიენტი და სერვისები
        ├── components/        # ხელახლა გამოყენებადი კომპონენტები
        ├── context/           # AuthContext, ToastContext
        ├── pages/             # გვერდები (9)
        └── utils/             # useApi hook, შეცდომები, დამხმარე ფუნქციები
```

## ლოკალურად გაშვება

საჭიროა: Node.js 18+, MongoDB Atlas-ის (ან ლოკალური MongoDB-ის) მისამართი და Gemini API გასაღები ([Google AI Studio](https://aistudio.google.com/)).

**1. Back-End**
```bash
cd backend
npm install
cp .env.example .env     # Windows: copy .env.example .env  და შეავსე მნიშვნელობები
npm run dev
```
სერვერი ჩაირთვება `http://localhost:5000`-ზე. შემოწმება: `http://localhost:5000/api/health`.

**2. Front-End** (ახალ ტერმინალში)
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
აპლიკაცია გაიხსნება `http://localhost:5173`-ზე.

**3. თიბისის ლოგო:** ჩამოტვირთე ლოგო დავალებაში მოცემული ბმულიდან და შეინახე როგორც `frontend/public/tbc-logo.png`. ლოგოზე დაკლიკებით მომხმარებელი გადადის https://www.tbceducation.ge/-ზე.

## გარემოს ცვლადები (.env)

**backend/.env**

| ცვლადი | აღწერა |
|---|---|
| `PORT` | სერვერის პორტი (ნაგულისხმევი 5000) |
| `MONGODB_URI` | MongoDB Atlas-ის connection string |
| `JWT_SECRET` | ტოკენის საიდუმლო გასაღები (მინიმუმ 16 სიმბოლო, შემთხვევითი) |
| `JWT_EXPIRES_IN` | ტოკენის ვადა (მაგ. `7d`) |
| `GEMINI_API_KEY` | Google Gemini API გასაღები |
| `GEMINI_MODEL` | მოდელის სახელი (ნაგულისხმევი `gemini-2.5-flash`) |
| `CLIENT_URL` | Front-End-ის მისამართი CORS-ისთვის (რამდენიმე მისამართი გამოყავი მძიმით) |

**frontend/.env**

| ცვლადი | აღწერა |
|---|---|
| `VITE_API_URL` | Back-End API-ს მისამართი, მაგ. `http://localhost:5000/api` |

`.env` ფაილები არ იტვირთება GitHub-ზე (`.gitignore`).

## მონაცემთა ბაზის სქემა

**User**
| ველი | ტიპი | შენიშვნა |
|---|---|---|
| name | String | 2–50 სიმბოლო |
| email | String | უნიკალური, lowercase |
| password | String | bcrypt ჰეში, ბაზიდან ავტომატურად არ იკითხება |
| createdAt / updatedAt | Date | ავტომატური |

**Plan** (მთავარი ობიექტი, სრული CRUD)
| ველი | ტიპი | შენიშვნა |
|---|---|---|
| user | ObjectId → User | მფლობელი |
| career | String | 2–100 სიმბოლო |
| level | String | `beginner` / `intermediate` |
| hoursPerWeek | Number | 1–60 |
| summary | String | მაქს. 1000 |
| phases | Array | `{ title, duration, tasks: [{ text, done }] }` |
| notes | String | მაქს. 2000 |
| status | String | `planned` / `in-progress` / `completed` |
| aiGenerated | Boolean | შექმნილია AI-ით თუ არა |

## API Endpoints

საბაზისო მისამართი: `/api`. 🔒 = საჭიროა `Authorization: Bearer <token>`.

| მეთოდი | მისამართი | აღწერა |
|---|---|---|
| POST | `/auth/register` | რეგისტრაცია `{name, email, password}` |
| POST | `/auth/login` | შესვლა `{email, password}` → `{token, user}` |
| GET | `/auth/me` 🔒 | მიმდინარე მომხმარებელი |
| GET | `/careers?q=&category=` | პროფესიების სია |
| GET | `/careers/:slug` | ერთი პროფესია |
| GET | `/plans?status=` 🔒 | ჩემი გეგმები |
| POST | `/plans` 🔒 | გეგმის შექმნა |
| GET | `/plans/:id` 🔒 | ერთი გეგმა |
| PUT | `/plans/:id` 🔒 | გეგმის განახლება |
| DELETE | `/plans/:id` 🔒 | გეგმის წაშლა |
| POST | `/ai/recommend` 🔒 | AI რეკომენდაციები `{interests[], skills[], about, hoursPerWeek}` |
| POST | `/ai/plan` 🔒 | AI სწავლის გეგმა `{career, level, hoursPerWeek}` |
| POST | `/ai/chat` 🔒 | AI მენტორი `{message, history[], topic}` |
| GET | `/health` | სერვერის სტატუსი |

შეცდომის ფორმატი: `{ "success": false, "message": "...", "details": [...] }`.
ტესტირებისთვის შეგიძლია გამოიყენო `postman/future-careers.postman_collection.json` (Postman-ში: Import).

## უსაფრთხოება

- პაროლები ინახება bcrypt ჰეშად, ბაზიდან `select: false`-ით არ იკითხება
- Gemini API გასაღები მხოლოდ სერვერზეა, Front-End კოდში არ ხვდება
- მონაცემების ვალიდაცია სერვერზე (express-validator + Mongoose) და კლიენტზე
- ყველა გეგმა მხოლოდ მფლობელისთვისაა ხელმისაწვდომი (მოთხოვნა `user`-ით ფილტრდება)
- CORS მხოლოდ `CLIENT_URL`-ში მითითებული მისამართებისთვის, helmet, rate limit AI და ავტორიზაციის მარშრუტებზე
- AI-ს მიწოდებული მომხმარებლის ტექსტი შეზღუდულია და მონაცემად აისახება (prompt injection-ის შესამცირებლად)
- JWT ინახება `localStorage`-ში. ეს მარტივი და გავრცელებული გადაწყვეტაა, თუმცა XSS-ის რისკი არსებობს. პროდუქციისთვის უკეთესია httpOnly cookie

## AI-ს გამოყენება დეველოპმენტში

პროექტის არქიტექტურის დაგეგმვასა და კოდის პირველ ვერსიაზე AI ასისტენტი გამოვიყენე, შემდეგ კი კოდი თავად გადავიარე, გავიაზრე და გავტესტე.

## ავტორი

[სახელი გვარი] · [კურსის დასახელება]
