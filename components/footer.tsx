import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-stone-900 text-stone-400 py-12">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-4 md:mb-0">
                        <h3 className="text-xl font-bold text-white mb-2">ゆず農園</h3>
                        <p className="text-sm">高知県の自然と共に生きる。</p>
                    </div>

                    <div className="flex gap-6 text-sm">
                        <Link href="#" className="hover:text-white transition-colors">ホーム</Link>
                        <Link href="#features" className="hover:text-white transition-colors">こだわり</Link>
                        <Link href="#contact" className="hover:text-white transition-colors">お問い合わせ</Link>
                    </div>
                </div>

                <div className="border-t border-stone-800 mt-8 pt-8 text-center text-xs">
                    &copy; {new Date().getFullYear()} Yuzu Farm. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
