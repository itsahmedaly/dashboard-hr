type Props = {
  title: string;
  value: string;
  color: string;
  monthly: string;
  language: "ar" | "en";
};

export default function StatCard({ title, value, color, monthly, language }: Props) {
  return (
    <div className={`${color} text-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg  transform hover:scale-105 transition-transform duration-200`}>
      <h3 className="text-xl md:text-2xl font-semibold mb-2 md:mb-3 leading-relaxed min-h-10 md:min-h-12 ">
        {title}
      </h3>
      <div className={` gap-2 ${language === "ar" ? "flex-row" : "flex-row-reverse"}`}>
        <span className="text-xl md:text-2xl font-bold">{value}</span>
        <span className="text-xl md:text-2xl opacity-90 font-bold">{monthly}</span>
      </div>
    </div>
  );
}