
import StudentCard from '../components/StudentCard';

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="mb-6 text-3xl font-bold">
        Student Directory
      </h1>

      <div className="grid gap-4 sm:grid-cols-2">
        <StudentCard
          name="Asha"
          course="Full Stack + FDE"
          status="Enrolled"
        />

        <StudentCard
          name="Ravi"
          course="Full Stack + FDE"
          status="Pending"
        />

        <StudentCard
          name="Meera"
          course="React & Next.js"
          status="Enrolled"
        />

        <StudentCard
          name="Arjun"
          course="React & Next.js"
          status="Pending"
        />
      </div>
    </main>
  );
}
