import { useMemo, useState } from "react";
import { CheckIcon, ChevronDownIcon, CopyIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type CounterType = "profile" | "repo" | "repos";

const counterTypes: { value: CounterType; label: string }[] = [
  { value: "profile", label: "Profile" },
  { value: "repo", label: "Repository" },
  { value: "repos", label: "All repositories" },
];

const badgeStyles = [
  { value: "modern", label: "Modern" },
  { value: "modern-square", label: "Modern square" },
  { value: "modern-outline", label: "Modern outline" },
  { value: "flat-square", label: "Flat square" },
  { value: "flat", label: "Flat" },
  { value: "for-the-badge", label: "For the badge" },
  { value: "social", label: "Social" },
  { value: "plastic", label: "Plastic" },
];

export function BadgeBuilder() {
  const [type, setType] = useState<CounterType>("profile");
  const [username, setUsername] = useState("remvze");
  const [repo, setRepo] = useState("gitviews");
  const [style, setStyle] = useState("modern");
  const [label, setLabel] = useState("");
  const [labelColor, setLabelColor] = useState("black");
  const [color, setColor] = useState("white");
  const [base, setBase] = useState("");
  const [copied, setCopied] = useState(false);

  const badgeUrl = useMemo(() => {
    const user = username.trim() || "your-username";
    const repository = repo.trim() || "your-repo";
    let path = `/user/${encodeURIComponent(user)}.svg`;

    if (type === "repo")
      path = `/repo/${encodeURIComponent(user)}/${encodeURIComponent(repository)}.svg`;
    if (type === "repos") path = `/user/${encodeURIComponent(user)}/repos.svg`;

    const params = new URLSearchParams();
    if (style !== "flat-square") params.set("style", style);
    if (label.trim()) params.set("label", label.trim());
    if (labelColor !== "black") params.set("label-color", labelColor);
    const defaultColor = style.startsWith("modern") ? "white" : "grey";
    if (color !== defaultColor) params.set("color", color);
    if (base && Number(base) > 0) params.set("base", base);

    return `https://gitviews.com${path}${params.size ? `?${params}` : ""}`;
  }, [base, color, label, labelColor, repo, style, type, username]);

  const previewUrl = useMemo(() => {
    const params = new URLSearchParams({
      style,
      label:
        label.trim() || (type === "profile" ? "Profile Views" : "Repo Views"),
      "label-color": labelColor,
      color,
    });
    return `/preview.svg?${params}`;
  }, [color, label, labelColor, style, type]);

  const markdown = `![GitHub Views](${badgeUrl})`;

  async function copyMarkdown() {
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <Card className="mx-auto w-full max-w-2xl gap-3 bg-card/80 py-3 shadow-sm">
      <CardHeader className="mb-2 px-3">
        <Tabs
          value={type}
          onValueChange={(value) => setType(value as CounterType)}
        >
          <TabsList className="h-auto w-full overflow-hidden">
            {counterTypes.map((item) => (
              <TabsTrigger
                className="min-h-8 px-3"
                value={item.value}
                key={item.value}
              >
                {item.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </CardHeader>

      <CardContent className="space-y-4 px-3">
        <div className="grid gap-3">
          <div className="space-y-2">
            <Label htmlFor="username">GitHub username</Label>
            <Input
              id="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </div>
          {type === "repo" && (
            <div className="space-y-2">
              <Label htmlFor="repository">Repository</Label>
              <Input
                id="repository"
                value={repo}
                onChange={(event) => setRepo(event.target.value)}
              />
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="style">Badge style</Label>
          <Select
            value={style}
            onValueChange={(value) => setStyle(value ?? "modern")}
          >
            <SelectTrigger id="style" className="w-full">
              <SelectValue>
                {badgeStyles.find((item) => item.value === style)?.label}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {badgeStyles.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Collapsible>
          <CollapsibleTrigger className="group flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
            Customize badge
            <ChevronDownIcon className="size-4 transition-transform group-data-panel-open:rotate-180" />
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="label">Label</Label>
                <Input
                  id="label"
                  placeholder="Default label"
                  value={label}
                  onChange={(event) => setLabel(event.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="label-color">Label color</Label>
                <Input
                  id="label-color"
                  value={labelColor}
                  disabled={style === "modern-outline"}
                  onChange={(event) => setLabelColor(event.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="counter-color">Counter color</Label>
                <Input
                  id="counter-color"
                  value={color}
                  onChange={(event) => setColor(event.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="previous-views">Previous views</Label>
                <Input
                  id="previous-views"
                  type="number"
                  min="0"
                  placeholder="0"
                  value={base}
                  onChange={(event) => setBase(event.target.value)}
                />
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>

        <Separator />

        <div className="flex flex-col gap-3">
          <div className="rounded-xl border bg-muted/30 p-3 sm:p-4">
            <div className="mb-4 flex items-center justify-between">
              <Badge variant="secondary">Badge preview</Badge>
              <span className="text-xs text-muted-foreground">
                Live preview
              </span>
            </div>
            <div className="flex min-h-16 items-center justify-center">
              <img
                className="h-7 w-auto drop-shadow-sm sm:h-8"
                src={previewUrl}
                alt="Your GitViews badge preview"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <code className="min-w-0 flex-1 overflow-x-auto rounded-lg bg-muted px-3 py-2 text-xs whitespace-nowrap text-muted-foreground">
              {markdown}
            </code>
            <Button
              variant="outline"
              onClick={copyMarkdown}
              aria-label="Copy Markdown"
            >
              {copied ? (
                <CheckIcon data-icon="inline-start" />
              ) : (
                <CopyIcon data-icon="inline-start" />
              )}
              {copied ? "Copied" : "Copy"}
            </Button>
          </div>
        </div>
      </CardContent>
      <CardFooter className="px-3 py-3 text-xs text-muted-foreground">
        Paste the generated Markdown into any GitHub README.
      </CardFooter>
    </Card>
  );
}
