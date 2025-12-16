export default async function Page({
    params
}: {
    params: Promise<{ id: string }>;
}) {
    const { id} = await params;
    return (
        <div>
            <button className="border rounded-2xl bg-red-500 text-2xl">
                delete
        </button>
        </div>
    );
}