
import React from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  phoneNumber: string;
  message?: string;
  className?: string;
}

const WhatsAppButton = ({ 
  phoneNumber, 
  message = "Olá! Gostaria de mais informações sobre o DIAGNOSTIC.", 
  className 
}: WhatsAppButtonProps) => {
  const formattedPhone = phoneNumber.replace(/\D/g, "");
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${formattedPhone}?text=${encodedMessage}`;

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 shadow-lg transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2",
              className
            )}
            aria-label="Contato via WhatsApp"
          >
            <img 
              src="/lovable-uploads/477af812-0d3a-4ca9-a760-ebb5af97b6c7.png" 
              alt="WhatsApp" 
              className="h-10 w-10" 
            />
          </a>
        </TooltipTrigger>
        <TooltipContent side="left">
          <p>Fale conosco pelo WhatsApp</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default WhatsAppButton;
