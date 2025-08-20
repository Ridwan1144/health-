import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { X, Settings } from "lucide-react";

const CookieConsent = () => {
  const [showConsent, setShowConsent] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const consentGiven = localStorage.getItem('cookieConsent');
    if (!consentGiven) {
      setShowConsent(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setShowConsent(false);
    setShowSettings(false);
  };

  const handleDeny = () => {
    localStorage.setItem('cookieConsent', 'denied');
    setShowConsent(false);
    setShowSettings(false);
  };

  const handleManage = () => {
    setShowSettings(true);
  };

  if (!showConsent) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl bg-white shadow-2xl">
        <CardContent className="p-8">
          <div className="flex items-start justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-800">Manage Consent</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDeny}
              className="text-gray-500 hover:text-gray-700 p-1"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          
          <p className="text-gray-600 mb-6 leading-relaxed">
            To provide the best experiences, we use technologies like cookies to store and/or access 
            device information. Consenting to these technologies will allow us to process data such as 
            browsing behavior or unique IDs on this site. Not consenting or withdrawing consent, may 
            adversely affect certain features and functions.
          </p>

          {!showSettings ? (
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleAccept}
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg flex-1"
              >
                Accept
              </Button>
              <Button
                onClick={handleDeny}
                variant="outline"
                className="border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold px-8 py-3 rounded-lg flex-1"
              >
                Deny
              </Button>
              <Button
                onClick={handleManage}
                variant="outline"
                className="border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold px-8 py-3 rounded-lg flex items-center justify-center"
              >
                <Settings className="w-4 h-4 mr-2" />
                View preferences
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Detailed Settings */}
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-800">Functional</h4>
                    <span className="text-sm text-green-600 font-medium">Always active</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    The technical storage or access is strictly necessary for the legitimate purpose of enabling 
                    the use of a specific service explicitly requested by the subscriber or user.
                  </p>
                </div>
                
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-800">Preferences</h4>
                    <input type="checkbox" className="rounded" />
                  </div>
                  <p className="text-sm text-gray-600">
                    The technical storage or access is necessary for the legitimate purpose of storing 
                    preferences that are not requested by the subscriber or user.
                  </p>
                </div>
                
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-800">Statistics</h4>
                    <input type="checkbox" className="rounded" />
                  </div>
                  <p className="text-sm text-gray-600">
                    The technical storage or access that is used exclusively for statistical purposes.
                  </p>
                </div>
                
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-800">Marketing</h4>
                    <input type="checkbox" className="rounded" />
                  </div>
                  <p className="text-sm text-gray-600">
                    The technical storage or access is required to create user profiles to send advertising.
                  </p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={handleAccept}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg flex-1"
                >
                  Accept All
                </Button>
                <Button
                  onClick={handleDeny}
                  variant="outline"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold px-8 py-3 rounded-lg flex-1"
                >
                  Deny All
                </Button>
              </div>
            </div>
          )}
          
          <div className="mt-6 pt-4 border-t border-gray-200 text-center">
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
              <a href="/terms" className="hover:text-gray-700">Terms & Conditions</a>
              <a href="/privacy" className="hover:text-gray-700">Privacy Statement</a>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CookieConsent;