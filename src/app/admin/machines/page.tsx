'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Wifi, WifiOff, Loader, Trash2, Pencil } from 'lucide-react';

type MachineStatus = 'Online' | 'Offline' | 'Pinging';

type Machine = {
  id: string;
  name: string;
  location: string;
  ipAddress: string;
  status: MachineStatus;
  lastPing: string;
};

const initialMachines: Machine[] = [
  {
    id: 'VM-001',
    name: 'Lobby Machine',
    location: 'Main Lobby',
    ipAddress: '192.168.1.101',
    status: 'Online',
    lastPing: '2m ago',
  },
  {
    id: 'VM-002',
    name: 'Cafeteria Unit',
    location: 'Cafeteria, 2nd Floor',
    ipAddress: '192.168.1.102',
    status: 'Offline',
    lastPing: '1h ago',
  },
  {
    id: 'VM-003',
    name: 'North Wing',
    location: 'North Wing, Entrance',
    ipAddress: '192.168.1.103',
    status: 'Online',
    lastPing: '5m ago',
  },
];

export default function MachinesPage() {
  const [machines, setMachines] = useState<Machine[]>(initialMachines);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [newMachine, setNewMachine] = useState({ name: '', location: '', ipAddress: '' });

  const handleAddMachine = () => {
    const newMachineData: Machine = {
      id: `VM-${String(machines.length + 1).padStart(3, '0')}`,
      name: newMachine.name,
      location: newMachine.location,
      ipAddress: newMachine.ipAddress,
      status: 'Offline',
      lastPing: 'Never',
    };
    setMachines([...machines, newMachineData]);
    setNewMachine({ name: '', location: '', ipAddress: '' });
    setIsSheetOpen(false);
  };

  const handlePing = (id: string) => {
    setMachines((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: 'Pinging' } : m))
    );

    // Simulate network request
    setTimeout(() => {
      setMachines((prev) =>
        prev.map((m) => {
          if (m.id === id) {
            const isSuccess = Math.random() > 0.3; // 70% chance of success
            return {
              ...m,
              status: isSuccess ? 'Online' : 'Offline',
              lastPing: 'Just now',
            };
          }
          return m;
        })
      );
    }, 2000);
  };

  const handleDelete = (id: string) => {
    setMachines(machines.filter(m => m.id !== id));
  }

  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Machines
          </h1>
          <p className="text-muted-foreground">
            Monitor and control all connected vending machines.
          </p>
        </div>
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild>
            <Button>
              <PlusCircle className="mr-2" />
              Add Machine
            </Button>
          </SheetTrigger>
          <SheetContent className="bg-[#0F0F0F] border-l border-gray-800 text-white">
            <SheetHeader>
              <SheetTitle className="text-white">Add a New Machine</SheetTitle>
              <SheetDescription className="text-gray-400">
                Enter the details for the new vending machine.
              </SheetDescription>
            </SheetHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right text-gray-300">
                  Name
                </Label>
                <Input
                  id="name"
                  value={newMachine.name}
                  onChange={(e) => setNewMachine({...newMachine, name: e.target.value})}
                  className="col-span-3 bg-gray-900 border-gray-700 text-white"
                  placeholder="e.g. Lobby Machine"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="location" className="text-right text-gray-300">
                  Location
                </Label>
                <Input
                  id="location"
                  value={newMachine.location}
                  onChange={(e) => setNewMachine({...newMachine, location: e.target.value})}
                  className="col-span-3 bg-gray-900 border-gray-700 text-white"
                   placeholder="e.g. Main Lobby, 1st Floor"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="ipAddress" className="text-right text-gray-300">
                  ESP32 IP
                </Label>
                <Input
                  id="ipAddress"
                  value={newMachine.ipAddress}
                  onChange={(e) => setNewMachine({...newMachine, ipAddress: e.target.value})}
                  className="col-span-3 bg-gray-900 border-gray-700 text-white"
                  placeholder="e.g. 192.168.1.105"
                />
              </div>
            </div>
            <SheetFooter>
              <Button type="submit" onClick={handleAddMachine}>Save Machine</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {machines.map((machine) => (
          <Card key={machine.id} className="bg-[#1E1E1E] border-gray-800 rounded-xl shadow-lg hover:shadow-primary/20 transition-shadow duration-300 flex flex-col">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-bold text-white">{machine.id}</CardTitle>
                <div className="flex items-center gap-2 text-sm">
                   <div className={`w-3 h-3 rounded-full ${
                      machine.status === 'Online' ? 'bg-green-500 shadow-[0_0_8px_2px_#22c55e]' : 
                      machine.status === 'Offline' ? 'bg-red-500' : 'bg-yellow-500'
                    }`} />
                  <span className={`${
                      machine.status === 'Online' ? 'text-green-400' : 
                      machine.status === 'Offline' ? 'text-red-400' : 'text-yellow-400'
                    }`}>
                    {machine.status}
                    </span>
                </div>
              </div>
              <CardDescription className="text-gray-400 pt-1">{machine.name}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="text-sm text-gray-300 space-y-2">
                <p>📍 {machine.location}</p>
                <p>🌐 {machine.ipAddress}</p>
                <p className="text-xs text-gray-500">Last ping: {machine.lastPing}</p>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2 pt-4">
              <Button variant="outline" size="sm" onClick={() => handlePing(machine.id)} disabled={machine.status === 'Pinging'}>
                {machine.status === 'Pinging' ? <Loader className="animate-spin h-4 w-4" /> : 'Ping'}
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Pencil className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-400" onClick={() => handleDelete(machine.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
