import "./globals.css";
import { Providers } from "@/store/providers";
import { UserMenu } from "@/components/UserMenu";

export const metadata = {
  title: "Meeting Manager",
  description: "Manage meeting rooms and reservations",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex h-screen">
        <Providers>
          <aside className="w-64 bg-gray-900 text-white p-4 flex flex-col justify-between ">
            <div>
              <h1 className="text-xl font-bold mb-6">Meeting Manager</h1>
              <nav className="space-y-2">
                <a href="/dashboard" className="block hover:text-gray-300">
                  Dashboard
                </a>
                <a href="/rooms" className="block hover:text-gray-300">
                  Rooms
                </a>
                <a href="/reservations" className="block hover:text-gray-300">
                  Reservations
                </a>
                <a href="/admin" className="block hover:text-gray-300">
                  Admin
                </a>
              </nav>
            </div>

            <UserMenu />
          </aside>

          <main className="flex-1 bg-gray-50 p-6 overflow-y-auto">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
