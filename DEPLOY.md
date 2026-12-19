# დეპლოიმენტის ინსტრუქცია (Atlas → Render → Vercel)

თანმიმდევრობა მნიშვნელოვანია: ჯერ ბაზა, მერე Back-End, ბოლოს Front-End.

## 0. GitHub-ზე ატვირთვა

ერთი რეპოზიტორია (`backend/` და `frontend/` საქაღალდეებით):

```bash
cd future-careers
git init
git add .
git commit -m "Initial commit: Future Careers full stack app"
git branch -M main
git remote add origin https://github.com/<შენი-იუზერი>/future-careers.git
git push -u origin main
```

რეპოზიტორია ჯერ GitHub-ზე უნდა შექმნა (New repository, README-ს გარეშე). **შეამოწმე, რომ `.env` არ აიტვირთა.**

სასურველია Branch/PR სამუშაო პროცესი:
```bash
git checkout -b feature/ui-polish
# ცვლილებები...
git commit -am "Improve UI"
git push -u origin feature/ui-polish   # შემდეგ GitHub-ზე გახსენი Pull Request და გააერთიანე main-ში
```

## 1. MongoDB Atlas

1. [mongodb.com/atlas](https://www.mongodb.com/atlas) → შექმენი უფასო (M0) კლასტერი.
2. **Database Access** → Add New Database User: მიუთითე მომხმარებლის სახელი და პაროლი (მარტივი პაროლი აირჩიე, სპეციალური სიმბოლოების გარეშე, თორემ URL-ში encode მოგიწევს).
3. **Network Access** → Add IP Address → **Allow access from anywhere** (`0.0.0.0/0`), რადგან Render-ს ცვალებადი IP აქვს.
4. **Database → Connect → Drivers** და დააკოპირე connection string:
   ```
   mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/future-careers?retryWrites=true&w=majority
   ```
   `<user>` და `<password>` ჩაანაცვლე, ბაზის სახელი (`future-careers`) კი დატოვე `?`-მდე.

## 2. Back-End → Render

1. [render.com](https://render.com) → New → **Web Service** → დააკავშირე GitHub რეპოზიტორია.
2. პარამეტრები:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
3. **Environment Variables:**

   | გასაღები | მნიშვნელობა |
   |---|---|
   | `MONGODB_URI` | Atlas-ის connection string |
   | `JWT_SECRET` | გრძელი შემთხვევითი ტექსტი (მაგ. 40+ სიმბოლო) |
   | `JWT_EXPIRES_IN` | `7d` |
   | `GEMINI_API_KEY` | შენი Gemini გასაღები |
   | `GEMINI_MODEL` | `gemini-2.5-flash` |
   | `CLIENT_URL` | დროებით `http://localhost:5173` (Vercel-ის შემდეგ შეცვლი) |

4. Deploy. დასრულების შემდეგ გახსენი `https://<შენი-სერვისი>.onrender.com/api/health`. უნდა დაგიბრუნოს `{"success":true,"status":"ok"}`.

> Render-ის უფასო სერვისი უმოქმედობისას "იძინებს": პირველი მოთხოვნა ~30–60 წამს გასტანს. ჩაბარების წინ ერთხელ გახსენი ბმული, რომ გაიღვიძოს.

## 3. Front-End → Vercel

1. [vercel.com](https://vercel.com) → Add New → Project → აირჩიე იგივე რეპოზიტორია.
2. პარამეტრები:
   - **Root Directory:** `frontend`
   - **Framework Preset:** Vite (ავტომატურად ამოიცნობს)
3. **Environment Variables:** `VITE_API_URL` = `https://<შენი-სერვისი>.onrender.com/api` (ბოლოში `/api` აუცილებელია).
4. Deploy. `frontend/vercel.json` უზრუნველყოფს, რომ გვერდის განახლებისას (მაგ. `/plans`) 404 არ გამოვიდეს.

## 4. CORS-ის დასრულება

Vercel-ის მისამართი (მაგ. `https://future-careers.vercel.app`) ჩაწერე Render-ში:
`CLIENT_URL` = `https://future-careers.vercel.app` (ბოლოში `/`-ის გარეშე) და Render ავტომატურად თავიდან გაეშვება.

თუ Vercel-ს რამდენიმე მისამართი აქვს (preview), გამოყავი მძიმით: `https://a.vercel.app,https://b.vercel.app`.

## 5. საბოლოო შემოწმება

- [ ] Vercel-ის ბმულზე იხსნება მთავარი გვერდი
- [ ] რეგისტრაცია და შესვლა მუშაობს
- [ ] AI მრჩეველი აბრუნებს რეკომენდაციებს
- [ ] გეგმის შექმნა, რედაქტირება და წაშლა მუშაობს
- [ ] გვერდის განახლებისას (`F5`) 404 არ ჩანს
- [ ] ბრაუზერის კონსოლში CORS შეცდომა არ არის
- [ ] თიბისის ლოგოზე დაკლიკებით იხსნება tbceducation.ge

## ხშირი პრობლემები

| პრობლემა | მიზეზი და გადაწყვეტა |
|---|---|
| CORS შეცდომა ბრაუზერში | `CLIENT_URL` Render-ზე არ ემთხვევა Vercel-ის მისამართს (დააკვირდი `https`-ს და ბოლოში `/`-ს) |
| `Network Error` | `VITE_API_URL` არასწორია ან Render ჯერ "იღვიძებს" |
| Render-ზე `MongooseServerSelectionError` | Atlas Network Access-ში არ არის `0.0.0.0/0` ან `MONGODB_URI`-ში პაროლი არასწორია |
| AI-ს ბლოკი: "შეამოწმეთ API გასაღები" | `GEMINI_API_KEY` არასწორია, ან `GEMINI_MODEL` მოდელის სახელი აღარ არსებობს (შეამოწმე Google AI Studio-ში) |
| ცვლადის შეცვლის შემდეგ ძველი მნიშვნელობა მუშაობს | Vercel-ზე `VITE_` ცვლადის შეცვლის შემდეგ საჭიროა Redeploy |
