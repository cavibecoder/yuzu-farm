import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative h-[600px] flex items-center justify-center text-white overflow-hidden">
      {/* Background Image Placeholder */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/yuzu-bg.jpg')",
          filter: "brightness(0.8)"
        }}
      />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1
          className="text-4xl md:text-6xl font-bold mb-6 tracking-tight"
          style={{ textShadow: "2px 2px 4px rgba(200, 200, 200, 0.8)" }}
        >
          自然の恵み、そのままに。
        </h1>
        <p
          className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90"
          style={{ textShadow: "1px 1px 2px rgba(200, 200, 200, 0.8)" }}
        >
          高知県の深い山奥で、太陽をたっぷり浴びて育った「ゆず」。
          香り高い、本物の味わいを食卓へお届けします。
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold text-lg px-8 py-6">
            <Link href="#products">商品を見る</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white/20 font-bold text-lg px-8 py-6">
            <Link href="#contact">お問い合わせ</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
