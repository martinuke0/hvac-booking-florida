import './globals.css'

export const metadata = {
  title: 'CoolFix Florida - HVAC Booking',
  description: 'Book AC repair fast in high-demand Florida markets. More demand than supply.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <header className="bg-blue-600 text-white p-4">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">CoolFix FL</h1>
            <nav>
              <a href="/" className="mr-4 hover:underline">Request Service</a>
              <a href="/providers" className="hover:underline">Provider Dashboard</a>
            </nav>
          </div>
        </header>
        <main className="max-w-4xl mx-auto p-4">{children}</main>
        <footer className="text-center text-sm text-gray-500 p-4 mt-8">
          Solving real HVAC shortages in Florida. Deploy on Vercel in minutes.
        </footer>
      </body>
    </html>
  )
}
