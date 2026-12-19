import TbcLogo from "./TbcLogo";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-brand-100 bg-white">
      <div className="container-page flex flex-col items-start gap-3 py-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <TbcLogo className="h-8" />
        <p>მომავლის პროფესიების გზამკვლევი · ფინალური პროექტი · AI რეკომენდაციები საინფორმაციოა და არა საბოლოო გადაწყვეტილება</p>
      </div>
    </footer>
  );
}
