import { Button } from "@/components/ui/button";
import { FolderOpenIcon } from "lucide-react";
import * as React from "react";

export default function PrintingPage() {
    let [filePath, _] = React.useState<string>("/path/to/file");

    return (
        <div className="py-2">
            <div>
                <h1 className="text-lg font-semibold leading-none">Files</h1>
                <Button variant="link" className="p-0 text-muted-foreground h-6">
                    <FolderOpenIcon height="2"/>
                    <div>{filePath}</div>
                </Button>
            </div>
        </div>
    )
}