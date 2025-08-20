import React from "react";
import { Button } from "./ui/button";
import { 
  Car, 
  PersonStanding, 
  Bike, 
  Plane,
  Clock,
  Home,
  Train,
  Camera
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const TransportModes = () => {
  const navigate = useNavigate();
  
  const transportModes = [
    { 
      icon: Car, 
      label: "DRIVE", 
      path: "/drive",
      bgColor: "bg-blue-400 hover:bg-blue-500"
    },
    { 
      icon: PersonStanding, 
      label: "WALK", 
      path: "/walk",
      bgColor: "bg-green-400 hover:bg-green-500"
    },
    { 
      icon: Bike, 
      label: "CYCLE", 
      path: "/cycle",
      bgColor: "bg-orange-400 hover:bg-orange-500"
    },
    { 
      icon: Plane, 
      label: "DRONE", 
      path: "/drone",
      bgColor: "bg-purple-400 hover:bg-purple-500"
    },
    { 
      icon: Clock, 
      label: "TIMELAPSE", 
      path: "/timelapse",
      bgColor: "bg-red-400 hover:bg-red-500"
    },
    { 
      icon: Home, 
      label: "WINDOW", 
      path: "/window",
      bgColor: "bg-indigo-400 hover:bg-indigo-500"
    },
    { 
      icon: Train, 
      label: "TRAIN", 
      path: "/train",
      bgColor: "bg-yellow-400 hover:bg-yellow-500"
    },
    { 
      icon: Camera, 
      label: "VLOG", 
      path: "/vlog",
      bgColor: "bg-pink-400 hover:bg-pink-500"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Transport Mode Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-16">
          {transportModes.map((mode, index) => (
            <Button
              key={index}
              className={`${mode.bgColor} text-white font-bold py-6 px-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 flex flex-col items-center space-y-2 h-24`}
              onClick={() => navigate(mode.path)}
            >
              <mode.icon className="w-6 h-6" />
              <span className="text-xs font-semibold">{mode.label}</span>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TransportModes;