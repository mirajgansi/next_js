import Link from "next/link";
import RegisterFrom from "../_components/register-from";
export default function register() {
    return (
        <div>
            <RegisterFrom/>
            <Link href="/login"> log in</Link>
        </div>
    );
}