type Task = {
  id: string;
  title: string;
  done: boolean;
};

const demoTasks: Task[] = [
  { id: '1', title: 'Plan episode outline', done: true },
  { id: '2', title: 'Record setup video', done: false },
  { id: '3', title: 'Prepare thumbnail', done: false },
];

export default function DashboardPage() {
  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold">Dashboard</h2>
      <ul className="divide-y rounded-lg border bg-white">
        {demoTasks.map((t) => (
          <li key={t.id} className="flex items-center justify-between px-4 py-3">
            <span className={t.done ? 'line-through text-gray-400' : ''}>{t.title}</span>
            <span
              className={`rounded px-2 py-0.5 text-xs ${
                t.done ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
              }`}
            >
              {t.done ? 'Done' : 'Pending'}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
