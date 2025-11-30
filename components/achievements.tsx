import { Trophy, Users, Calendar } from "lucide-react";

const achievements = [
    {
        label: "創業",
        value: "50年",
        description: "半世紀にわたり、ゆず一筋。",
        icon: Calendar,
    },
    {
        label: "年間出荷量",
        value: "10t",
        description: "全国の食卓へお届けしています。",
        icon: Trophy,
    },
    {
        label: "取引先",
        value: "100社+",
        description: "多くの飲食店様にご愛用頂いています。",
        icon: Users,
    },
];

export function Achievements() {
    return (
        <section className="py-20 bg-yellow-500 text-stone-900">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    {achievements.map((item, index) => (
                        <div key={index} className="flex flex-col items-center">
                            <item.icon className="w-12 h-12 mb-4 opacity-80" />
                            <div className="text-5xl font-bold mb-2">{item.value}</div>
                            <div className="text-xl font-bold mb-1">{item.label}</div>
                            <p className="text-stone-800 opacity-80">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
