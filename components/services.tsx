import { Leaf, Truck, Heart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
    {
        title: "無農薬栽培",
        description: "化学肥料や農薬を使わず、自然の力だけで育てています。皮まで安心してお使いいただけます。",
        icon: Leaf,
    },
    {
        title: "産地直送",
        description: "収穫したその日に箱詰めし、新鮮なまま皆様のもとへお届けします。香りが違います。",
        icon: Truck,
    },
    {
        title: "手作業の加工",
        description: "ゆず酢やジャムなど、一つひとつ手作業で丁寧に加工しています。昔ながらの製法です。",
        icon: Heart,
    },
];

export function Services() {
    return (
        <section id="features" className="py-20 bg-stone-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold mb-4 text-stone-800">ゆず農園のこだわり</h2>
                    <p className="text-stone-600">私たちが大切にしている3つの約束</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
                            <CardHeader className="flex flex-col items-center pt-8 pb-4">
                                <div className="p-4 rounded-full bg-yellow-100 mb-4">
                                    <service.icon className="w-8 h-8 text-yellow-600" />
                                </div>
                                <CardTitle className="text-xl font-bold text-stone-800">{service.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="text-center text-stone-600 pb-8 px-6">
                                {service.description}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
