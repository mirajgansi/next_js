export default function userLayout({children}: {children: React.ReactNode}) {
    return (
        <section>
            Users layout header
            {children}
            users layout footer
        </section>
    );
}