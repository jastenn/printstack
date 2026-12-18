import * as React from "react";
import { BaseDirectory } from '@tauri-apps/plugin-fs';
import * as Log from '@tauri-apps/plugin-log';
import { open } from '@tauri-apps/plugin-dialog';
import { convertFileSrc, invoke } from "@tauri-apps/api/core";
import { joinSync } from "@/lib/utils";

import { ArrowDownWideNarrow, ArrowUpIcon, ArrowUpWideNarrow, FolderOpenIcon, SquareCheckIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

import directoryIcon from "@/assets/filetype-icons/directory.png";
// import imageFileIcon from "@/assets/filetype-icons/image.png";
import pdfFileIcon from "@/assets/filetype-icons/pdf.png";
import documentFileIcon from "@/assets/filetype-icons/document.png";
import presentationFileIcon from "@/assets/filetype-icons/presentation.png";
import spreadsheetFileIcon from "@/assets/filetype-icons/spreadsheet.png";
import unknownFileIcon from "@/assets/filetype-icons/unknown.png";
import { ButtonGroup } from "@/components/ui/button-group";
import { Toggle } from "@/components/ui/toggle";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SelectRootChangeEventDetails } from "@base-ui/react/select";

function getIconForEntry(entry: AppFileInfo, baseDir: string): string {
    if (entry.isDir) {
        return directoryIcon;
    }

    var extension = entry.name.split('.').pop()?.toLowerCase();

    if (extension == "png" || extension == "jpg" || extension == "jpeg" || extension == "webp") {
        return convertFileSrc(joinSync(baseDir, entry.name));
    } else if (extension == "pdf") {
        return pdfFileIcon;
    } else if (extension == "doc" || extension == "docx") {
        return documentFileIcon;
    } else if (extension == "ppt" || extension == "pptx") {
        return presentationFileIcon;
    } else if (extension == "xls" || extension == "xlsx") {
        return spreadsheetFileIcon;
    } else {
        return unknownFileIcon;
    }
}

type AppFileInfo = {
    name: string;
    path: string;
    isDir: boolean;
    size: number;
    modifiedMs: number;
}

let sortOptions = [
    { value: "Modified", label: "Modified" },
    { value: "Name", label: "Name" },
    { value: "Size", label: "Size" },
]

export default function PrintingPage() {
    let [activeDir, activeDirPath] = React.useState<string | null>();
    let [descending, setDescending] = React.useState<boolean>(true);
    let [selectedEnabled, setSelectedEnabled] = React.useState<boolean>(false);
    let [sortBy, setSortBy] = React.useState<string>(sortOptions[0].value);
    let [dirTreeHistory, setDirTreeHistory] = React.useState<string[]>([]);
    let [files, setFiles] = React.useState<AppFileInfo[]>([]);

    React.useEffect(() => {
        let ignore = false;
        if (!activeDir) {
            return;
        }
        
        invoke<Array<AppFileInfo>>("sorted_list_dir", {
            dir: activeDir,
            sortBy: sortBy,
            descending: descending,
            foldersFirst: true,
        }).then((result) => {
            if (ignore) {
                return;
            }
            setFiles(result);
        }).catch((error) => {
            Log.error(`Error listing files in ${activeDir}: ${error}`);
        });

        return () => {
            ignore = true;
        }
    }, [activeDir, descending, sortBy]);

    let selectFolder = async () => {
        let folder = await open({ 
            directory: true,
            recursive: true,
            multiple: false,
            defaultPath: BaseDirectory.Document.toString(),
        })
        if (!folder) {
            return;
        }

        activeDirPath(folder)
    } 

    let selectEntry = (entry: AppFileInfo) => {
        if (entry.isDir) {
            setDirTreeHistory((prev) => [...prev, activeDir!]);
            activeDirPath(joinSync(activeDir!, entry.name));
        }
    }

    let dirUpButtonClick = () => {
        if (dirTreeHistory.length < 1) {
            return;
        }

        setDirTreeHistory((prev) => {
            let newHistory = [...prev];
            activeDirPath(newHistory.pop());
            return newHistory;
        });
    }

    let selectToggleChange = () => {
        setSelectedEnabled(!selectedEnabled);
    }

    let sortBySelectChange = (value: string | null): void => {
        if (!value) {
            return;
        }

        setSortBy(value);
    }

    let descendingToggleClick = () => {
        setDescending(!descending);
    }

    return (
        <div className="py-2">
            <div className="flex justify-between items-center mb-3">
                <div className="relative">
                    <h1 className="text-lg font-semibold leading-none">Files</h1>
                    { activeDir && (
                        <a href="#" 
                            className="absolute top-full left-0 translate-y-1 p-0 text-muted-foreground h-6 hover:underline focus:underline text-nowrap" 
                            onClick={selectFolder}>
                            <FolderOpenIcon height="2"/>
                            <div>{activeDir ?? "None"}</div>
                        </a>
                    )}
                </div>
                <ButtonGroup>
                    <ButtonGroup className="hidden sm:flex">
                        <Button 
                            aria-label="Go Back" 
                            size="icon-md" variant="outline" 
                            disabled={dirTreeHistory.length < 1} 
                            onClick={dirUpButtonClick}>
                            <ArrowUpIcon aria-hidden="true" />
                        </Button>
                    </ButtonGroup>
                    <ButtonGroup>
                        <Toggle variant="outline" pressed={selectedEnabled} onClick={selectToggleChange}>
                            <SquareCheckIcon
                                aria-hidden="true"
                                className="group-aria-pressed/toggle:fill-foreground group-aria-pressed/toggle:text-background"
                            />
                            Select
                        </Toggle>
                    </ButtonGroup>
                    <ButtonGroup>
                        <Select items={sortOptions} defaultValue="Modified" onValueChange={sortBySelectChange}>
                            <SelectTrigger aria-label="Fruit" className="w-48">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    {sortOptions.map((item) => (
                                        <SelectItem key={item.value} value={item.value}>
                                            {item.label}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                        <Toggle variant="outline" pressed={descending} onClick={descendingToggleClick}>
                            <ArrowUpWideNarrow aria-hidden="true" className="group-aria-pressed/toggle:hidden"/>
                            <ArrowDownWideNarrow aria-hidden="true" className="hidden group-aria-pressed/toggle:block"/>
                        </Toggle>
                    </ButtonGroup>
                </ButtonGroup>
            </div>

            {
                activeDir ? 
                (
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(100px,1fr))] gap-4">
                        {files.map((entry) => (
                            <button key={entry.name} 
                                className="hover:bg-blue-100 flex flex-col items-center justify-center p-1" 
                                onClick={() => selectEntry(entry)}>
                                <img src={getIconForEntry(entry, activeDir)} alt={entry.name} className="w-20 h-24 object-contain" />
                                <p className="text-sm font-medium text-center overflow-hidden text-ellipsis text-nowrap w-full">{entry.name}</p>
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full mt-5">
                        <p className="text-muted-foreground">No folder selected</p>
                        <Button variant="outline" className="mt-1" size="lg" onClick={selectFolder}>
                            Select folder
                            <FolderOpenIcon className="ml-2" data-icon="inline-end" />
                        </Button>
                    </div>
                )                        
            }
        </div>
    )
}