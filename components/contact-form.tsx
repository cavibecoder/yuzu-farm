"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function ContactForm() {
    return (
        <section id="contact" className="py-20 bg-white">
            <div className="container mx-auto px-4 max-w-2xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold mb-4 text-stone-800">お問い合わせ</h2>
                    <p className="text-stone-600">
                        商品に関するご質問や、お取引のご相談など、<br className="hidden md:inline" />
                        お気軽にお問い合わせください。
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>お問い合わせフォーム</CardTitle>
                        <CardDescription>以下のフォームに必要事項をご入力ください。</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="space-y-2">
                                <Label htmlFor="name">お名前</Label>
                                <Input id="name" placeholder="山田 太郎" required />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email">メールアドレス</Label>
                                <Input id="email" type="email" placeholder="taro@example.com" required />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="message">お問い合わせ内容</Label>
                                <Textarea
                                    id="message"
                                    placeholder="お問い合わせ内容をご記入ください"
                                    className="min-h-[150px]"
                                    required
                                />
                            </div>

                            <Button type="submit" className="w-full bg-stone-800 hover:bg-stone-700 text-white font-bold py-6">
                                送信する
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </section>
    );
}
