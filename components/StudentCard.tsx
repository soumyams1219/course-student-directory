type StudentCardProps = {
    name: string;
    course: string;
    status: 'Enrolled' | 'Pending';
};
export default function StudentCard({
    name, course, status
}: StudentCardProps) {
    return (
        <article className="rounded-xl border p-5 shadow-sm">
            <h2 className="text-xl font-bold">{name}</h2>
            <p className="mt-2">{course}</p>
            <p className="mt-2 text-sm">{status}</p>
        </article>
    );
}