
import React from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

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
          <motion.a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 shadow-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2",
              className
            )}
            aria-label="Contato via WhatsApp"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 15,
              delay: 0.2
            }}
          >
            <motion.div
              className="relative w-10 h-10"
              whileHover={{ rotate: [0, -10, 10, -10, 10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <img 
                src="/lovable-uploads/477af812-0d3a-4ca9-a760-ebb5af97b6c7.png" 
                alt="WhatsApp" 
                className="w-full h-full" 
              />
              <motion.span
                className="absolute inset-0 rounded-full bg-white"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 1.2, 0], opacity: [0, 0.5, 0] }}
                transition={{ repeat: Infinity, repeatDelay: 3, duration: 1 }}
              />
            </motion.div>
          </motion.a>
        </TooltipTrigger>
        <TooltipContent side="left" className="bg-green-600 text-white border-green-700">
          <p>Fale conosco pelo WhatsApp</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default WhatsAppButton;
