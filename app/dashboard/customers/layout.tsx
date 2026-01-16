export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="border border-black">
            {children}
        </div>
    );
}