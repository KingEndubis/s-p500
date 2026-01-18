'use client'

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BellRing, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type Alert = {
  id: number;
  type: 'above' | 'below';
  value: number;
};

export default function AlertsCard() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [alertType, setAlertType] = useState<'above' | 'below'>('above');
  const [alertValue, setAlertValue] = useState('');
  const { toast } = useToast();

  const addAlert = (e: React.FormEvent) => {
    e.preventDefault();
    const value = parseFloat(alertValue);
    if (!alertValue || isNaN(value)) {
        toast({
            title: "Invalid Input",
            description: "Please enter a valid price for the alert.",
            variant: "destructive",
        })
      return;
    }
    const newAlert: Alert = {
      id: Date.now(),
      type: alertType,
      value: value,
    };
    setAlerts([newAlert, ...alerts]);
    setAlertValue('');
    toast({
        title: "Alert Set",
        description: `You will be notified when the price goes ${alertType} $${value}.`,
    })
  };

  const removeAlert = (id: number) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
    toast({
        title: "Alert Removed",
        variant: "default",
    })
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Custom Alerts</CardTitle>
        <CardDescription>Set price alerts for SPY. These alerts are stored only in your browser.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={addAlert} className="flex items-center gap-2 mb-4">
          <Select value={alertType} onValueChange={(v: 'above' | 'below') => setAlertType(v)}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="above">Above</SelectItem>
              <SelectItem value="below">Below</SelectItem>
            </SelectContent>
          </Select>
          <Input
            type="number"
            value={alertValue}
            onChange={(e) => setAlertValue(e.target.value)}
            placeholder="Price $"
            className="flex-1"
            step="0.01"
          />
          <Button type="submit" size="icon" aria-label="Add Alert">
            <BellRing className="h-4 w-4" />
          </Button>
        </form>
        <div className="space-y-2">
          {alerts.length === 0 ? (
            <div className="text-sm text-center text-muted-foreground py-4 border-2 border-dashed rounded-lg">
                <p>No active alerts.</p>
            </div>
          ) : (
            alerts.map(alert => (
              <div key={alert.id} className="flex items-center justify-between p-2 rounded-md bg-secondary/50">
                <p className="text-sm">
                  Notify when price is <span className="font-semibold">{alert.type} ${alert.value.toFixed(2)}</span>
                </p>
                <Button variant="ghost" size="icon" onClick={() => removeAlert(alert.id)} aria-label="Remove alert">
                  <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                </Button>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
