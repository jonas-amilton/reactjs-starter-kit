import { useAuth } from '../contexts/AuthContext';

export function HomePage() {
  const { user } = useAuth();

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h1 className="text-2xl font-semibold text-slate-900">
        Olá, {user?.name || user?.email}
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Boilerplate pronto para começar.
      </p>
    </div>
  );
}
