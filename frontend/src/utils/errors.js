// axios-ის შეცდომიდან მომხმარებლისთვის გასაგები ტექსტის ამოღება
export function getErrorMessage(err) {
  if (err?.response?.data?.message) return err.response.data.message;
  if (err?.code === "ECONNABORTED") return "მოთხოვნას ძალიან დიდი დრო დასჭირდა, სცადეთ თავიდან";
  if (err?.request) return "სერვერთან კავშირი ვერ მოხერხდა. შეამოწმეთ ინტერნეტი და სცადეთ თავიდან";
  return "მოხდა გაუთვალისწინებელი შეცდომა";
}
