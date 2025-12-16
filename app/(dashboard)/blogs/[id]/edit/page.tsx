export default async function Edi({
    params
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    return (
        <div>
            <div className="mx-auto border">
                <div>
                    <label >
                        edit blog
                    </label>
                </div>
                <button className="border rounded-2xl bg-blue-900 p-2">edit</button>
            </div>
        </div>
    );
}