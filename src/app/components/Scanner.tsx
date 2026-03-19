import { Search } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export const Scanner = ({ value, setValue, onScan, loading }: any) => {
  return (
    <div className="flex gap-4">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-3 text-gray-400" />
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter TRON Address"
          className="pl-10"
        />
      </div>

      <Button onClick={onScan} disabled={loading}>
        {loading ? "Scanning..." : "Scan"}
      </Button>
    </div>
  );
};