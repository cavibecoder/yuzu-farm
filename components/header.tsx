import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-100">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="text-xl font-bold text-stone-800">
                    <Link href="/">ゆず農園</Link>
                </div>

                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
                    <Link href="#" className="hover:text-yellow-600 transition-colors">ホーム</Link>
                    <Link href="#features" className="hover:text-yellow-600 transition-colors">こだわり</Link>
                    <Link href="#products" className="hover:text-yellow-600 transition-colors">商品一覧</Link>
                    <Link href="#contact" className="hover:text-yellow-600 transition-colors">お問い合わせ</Link>
                </nav>

                <div className="md:hidden">
                    <Button variant="ghost" size="sm">
                        Menu
                    </Button>
                </div>
            </div>
        </header>
    );
}
