'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Copy, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function MachineSetupPage() {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [ipAddress, setIpAddress] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ machine_id: string; esp32_code: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleGenerateMachine = async () => {
    if (!name || !location || !ipAddress) {
      setError('All fields are required.');
      return;
    }
    setError(null);
    setIsLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/machines', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, location, ipAddress }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate machine configuration.');
      }

      const data = await response.json();
      if(data.success) {
        setResult({ machine_id: data.machine.id, esp32_code: data.esp32_code });
      } else {
        throw new Error(data.error || 'An unknown error occurred.');
      }

    } catch (err: any) {
      setError(err.message);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: err.message || "Could not generate machine configuration.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyCode = () => {
    if (result?.esp32_code) {
      navigator.clipboard.writeText(result.esp32_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({
        title: "Code Copied!",
        description: "The ESP32 firmware code has been copied to your clipboard.",
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 sm:p-6 min-h-full">
      <Card className="w-full max-w-2xl bg-[#1E1E1E] border-gray-800 shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-white tracking-tight">Machine Setup</CardTitle>
          <CardDescription className="text-gray-400">
            Enter the details to generate a new machine configuration and firmware.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="grid gap-2">
            <Label htmlFor="name" className="text-gray-300">Machine Name</Label>
            <Input
              id="name"
              type="text"
              placeholder="e.g., Lobby Machine"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-gray-900 border-gray-700 text-white"
              disabled={isLoading}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="location" className="text-gray-300">Location</Label>
            <Input
              id="location"
              type="text"
              placeholder="e.g., Main Lobby, 1st Floor"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="bg-gray-900 border-gray-700 text-white"
              disabled={isLoading}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="ipAddress" className="text-gray-300">ESP32 IP Address</Label>
            <Input
              id="ipAddress"
              type="text"
              placeholder="e.g., 192.168.1.105"
              value={ipAddress}
              onChange={(e) => setIpAddress(e.target.value)}
              className="bg-gray-900 border-gray-700 text-white"
              disabled={isLoading}
            />
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button onClick={handleGenerateMachine} disabled={isLoading} className="w-full transition-colors duration-300">
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            {isLoading ? 'Generating...' : 'Generate Machine'}
          </Button>

          {result && (
            <div className="mt-6 animate-in fade-in-5 duration-500">
              <h3 className="text-lg font-semibold text-white">Generation Successful!</h3>
              <div className="mt-4 space-y-4">
                <div className="flex items-center gap-2">
                  <p className="text-gray-400">Machine ID:</p>
                  <span className="font-mono text-primary bg-primary/10 px-2 py-1 rounded-md">{result.machine_id}</span>
                </div>
                <div>
                   <div className="flex justify-between items-center mb-2">
                    <Label className="text-gray-300">ESP32 Firmware Code</Label>
                     <Button variant="ghost" size="sm" onClick={handleCopyCode} className="text-gray-400 hover:text-white">
                      {copied ? <Check className="mr-2 h-4 w-4 text-green-500" /> : <Copy className="mr-2 h-4 w-4" />}
                      {copied ? 'Copied!' : 'Copy Code'}
                    </Button>
                  </div>
                  <ScrollArea className="h-72 w-full rounded-md border border-gray-700">
                     <pre className="text-xs bg-black/50 p-4 rounded-md overflow-x-auto">
                      <code className="text-white font-mono">{result.esp32_code}</code>
                    </pre>
                  </ScrollArea>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
