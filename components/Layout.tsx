import Link from 'next/link'
import ThemeToggle from './ThemeToggle'
export default function Layout({children}:{children:React.ReactNode}){
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 bg-white/60 backdrop-blur py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Link href="/"><span className="font-extrabold text-lg">دیدگر</span></Link>
          <nav className="flex items-center gap-4">
            <Link href="/book" className="text-sm">رزرو</Link>
            <Link href="/dashboard" className="text-sm">داشبورد</Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">{children}</main>
      <footer className="text-center py-6">© {new Date().getFullYear()} دیدگر</footer>
    </div>
  )
}
