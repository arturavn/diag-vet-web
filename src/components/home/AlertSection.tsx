
import { useState } from "react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { X } from "lucide-react";

interface AlertProps {
  title: string;
  message: string;
  variant: "default" | "urgent";
}

const AlertSection = () => {
  const [alerts, setAlerts] = useState<AlertProps[]>([
    {
      title: "Aviso importante",
      message: "A partir de 01/06, os exames de sorologia para FIV e FELV estarão temporariamente suspensos devido a manutenção dos equipamentos.",
      variant: "urgent",
    },
    {
      title: "Lembrete",
      message: "Todas as amostras devem ser enviadas em temperatura adequada e acompanhadas de requisição. Para mais informações, consulte as instruções de envio de amostras.",
      variant: "default",
    },
  ]);

  const dismissAlert = (index: number) => {
    setAlerts(alerts.filter((_, i) => i !== index));
  };

  if (alerts.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {alerts.map((alert, index) => (
        <Alert 
          key={index} 
          className={`relative ${
            alert.variant === "urgent" ? "bg-brand-red/10 border-brand-red" : "bg-blue-50 border-brand-blue"
          }`}
        >
          <button 
            onClick={() => dismissAlert(index)} 
            className="absolute right-2 top-2"
            aria-label="Fechar alerta"
          >
            <X size={16} />
          </button>
          
          <AlertTitle 
            className={`${
              alert.variant === "urgent" ? "text-brand-red" : "text-brand-blue"
            } font-semibold`}
          >
            {alert.title}
          </AlertTitle>
          
          <AlertDescription>{alert.message}</AlertDescription>
        </Alert>
      ))}
    </div>
  );
};

export default AlertSection;
