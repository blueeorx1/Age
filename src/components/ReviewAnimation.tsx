import { FileText, Check } from "lucide-react";

const ReviewAnimation = () => {
  return (
    <div className="relative w-24 h-24 mx-auto">
      {/* Document stack */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Back document */}
        <div className="absolute animate-[pulse_3s_ease-in-out_infinite]">
          <FileText className="w-16 h-16 text-primary/40" />
        </div>
        {/* Front document */}
        <div className="absolute animate-[bounce_2s_ease-in-out_infinite]">
          <FileText className="w-20 h-20 text-primary" />
        </div>
      </div>
      
      {/* Stamp/check icon that appears and fades */}
      <div className="absolute -bottom-1 -right-1 animate-[ping_2s_ease-in-out_infinite]">
        <div className="bg-green-500 rounded-full p-1.5">
          <Check className="w-4 h-4 text-white" />
        </div>
      </div>
    </div>
  );
};

export default ReviewAnimation;