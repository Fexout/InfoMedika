import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="mt-14 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col justify-between gap-4 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6">
        <p>
          <strong className="text-slate-700">Disclaimer:</strong> Informasi di
          InfoMedika bersifat edukasi dan bukan pengganti konsultasi dokter.
        </p>
        <div className="flex flex-wrap gap-4 font-medium text-slate-600">
          <Link to="/artikel" className="hover:text-teal-600">
            Artikel
          </Link>
          <Link to="/kalkulator" className="hover:text-teal-600">
            Kalkulator
          </Link>
          <Link to="/cek-gejala" className="hover:text-teal-600">
            Cek Gejala
          </Link>
        </div>
      </div>
    </footer>
  );
}
