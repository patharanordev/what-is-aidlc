"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { DocumentSample, SampleFile } from "@/core/domain";
import { useI18n } from "@/shared/i18n";
import { Badge, Button, Tabs, TabsContent, TabsList, TabsTrigger, ToggleGroup, ToggleGroupItem } from "@/shared/ui/shadcn";
import { SampleCode } from "./SampleCode";
import styles from "./Samples.module.css";

type Mode = "raw" | "page";
const FIDELITY_VARIANT = { documented: "accent", named: "outline", guessed: "warn" } as const;

/** One sample: file tabs, what the file is, how real the format is, and its text. */
export function SampleView({ sample }: { sample: DocumentSample }) {
  const { t } = useI18n();
  const [first] = sample.files;
  if (sample.files.length === 1 && first) return <FileView file={first} />;
  return (
    <Tabs defaultValue={first?.path}>
      <TabsList aria-label={t.samples.files}>
        {sample.files.map((f) => (
          <TabsTrigger key={f.path} value={f.path}>
            {f.name}
          </TabsTrigger>
        ))}
      </TabsList>
      {sample.files.map((f) => (
        <TabsContent key={f.path} value={f.path}>
          <FileView file={f} />
        </TabsContent>
      ))}
    </Tabs>
  );
}

function FileView({ file }: { file: SampleFile }) {
  const { t, text } = useI18n();
  const s = t.samples;
  const [mode, setMode] = useState<Mode>("raw");
  const [copied, setCopied] = useState<boolean | null>(null);

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(file.content);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={styles.view}>
      <h3 className={styles.name}>{file.name}</h3>
      <p className={styles.path}>{file.path}</p>
      <p className={styles.note}>
        <Badge variant={FIDELITY_VARIANT[file.fidelity]} className="mr-1.5 align-[1px]">
          {s.fidelity[file.fidelity]}
        </Badge>
        {text(file.note)}
      </p>
      <div className={styles.toolbar}>
        {file.isHtml && (
          <ToggleGroup type="single" variant="outline" size="sm" value={mode} onValueChange={(v) => v && setMode(v as Mode)}>
            <ToggleGroupItem value="raw">{s.raw}</ToggleGroupItem>
            <ToggleGroupItem value="page">{s.page}</ToggleGroupItem>
          </ToggleGroup>
        )}
        <Button variant="outline" size="sm" onClick={copyText}>
          {copied ? <Check /> : <Copy />}
          {copied === true ? s.copied : copied === false ? s.copyFailed : s.copy}
        </Button>
      </div>
      {file.isHtml && mode === "page" ? (
        <iframe className={styles.frame} sandbox="" srcDoc={file.content} title={file.name} />
      ) : (
        <SampleCode file={file} />
      )}
      <p className={styles.notice}>{s.notice}</p>
    </div>
  );
}
