"use client";
import { useId, useState } from "react";
import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/link";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogDismiss,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetDismiss,
} from "@/components/ui/sheet";
import { Tooltip } from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { ToastProvider, Toast } from "@/components/ui/toast";
import { ThemeScope, type SectionTheme } from "@/components/ui/theme-scope";
import styles from "./preview.module.css";
function Examples({ theme }: { theme: SectionTheme }) {
  const id = useId();
  const [toast, setToast] = useState(false);
  return (
    <ThemeScope theme={theme} className={styles.examples}>
      <ToastProvider>
        <h2>{theme === "light" ? "Light theme" : "Dark theme"}</h2>
        <section>
          <h3>Buttons & links</h3>
          <div className={styles.row}>
            {(
              ["primary", "secondary", "outline", "ghost", "danger"] as const
            ).map((variant) => (
              <Button key={variant} variant={variant}>
                {variant}
              </Button>
            ))}
            <Button disabled>Disabled</Button>
            <Button loading>Loading</Button>
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
            <Tooltip content="Technical icon specimen">
              <Button
                size="icon"
                variant="outline"
                aria-label="Component information"
              >
                <Icon icon={Info} />
              </Button>
            </Tooltip>
          </div>
          <TextLink href="#fields">Inspect field specimens</TextLink>
        </section>
        <section>
          <h3>Fields</h3>
          <div className={styles.grid}>
            <label>
              Text input
              <Input placeholder="Technical specimen" />
            </label>
            <label>
              Required input
              <Input required />
            </label>
            <label>
              Disabled input
              <Input disabled value="Disabled" readOnly />
            </label>
            <div>
              <label htmlFor={`${id}-invalid`}>Invalid input</label>
              <Input
                id={`${id}-invalid`}
                aria-invalid="true"
                aria-describedby={`${id}-error`}
              />
              <span id={`${id}-error`}>Error: enter a specimen value.</span>
            </div>
            <label>
              Read-only input
              <Input readOnly value="Read only" />
            </label>
            <label>
              Textarea
              <Textarea placeholder="Technical specimen" />
            </label>
            <div>
              <label htmlFor={`${id}-select`}>Select specimen</label>
              <Select defaultValue="one">
                <SelectTrigger id={`${id}-select`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="one">Option one</SelectItem>
                  <SelectItem value="two">Option two</SelectItem>
                  <SelectItem value="three" disabled>
                    Unavailable option
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label htmlFor={`${id}-disabled-select`}>Disabled select</label>
              <Select disabled>
                <SelectTrigger id={`${id}-disabled-select`}>
                  <SelectValue placeholder="Disabled" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Unavailable</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className={styles.row}>
            <label className={styles.choice}>
              <Checkbox id={`${id}-check`} /> Checkbox specimen
            </label>
            <label className={styles.choice}>
              <Checkbox defaultChecked="indeterminate" /> Mixed state
            </label>
            <label className={styles.choice}>
              <Checkbox disabled /> Disabled checkbox
            </label>
          </div>
          <RadioGroup
            defaultValue="one"
            aria-label="Radio specimen"
            className={styles.row}
          >
            <label className={styles.choice}>
              <RadioGroupItem value="one" /> Radio one
            </label>
            <label className={styles.choice}>
              <RadioGroupItem value="two" /> Radio two
            </label>
            <label className={styles.choice}>
              <RadioGroupItem value="three" disabled /> Disabled radio
            </label>
          </RadioGroup>
        </section>
        <section>
          <h3>Badges & structure</h3>
          <div className={styles.row}>
            {(["neutral", "success", "warning", "danger", "info"] as const).map(
              (tone) => (
                <Badge key={tone} tone={tone}>
                  {tone}
                </Badge>
              ),
            )}
          </div>
          <Separator />
          <Skeleton label="Loading specimen" />
        </section>
        <section>
          <h3>Disclosure & tabs</h3>
          <Accordion type="single" collapsible>
            <AccordionItem value="sample">
              <AccordionTrigger>Accordion specimen</AccordionTrigger>
              <AccordionContent>
                Technical content is visible while expanded.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="disabled" disabled>
              <AccordionTrigger>Unavailable disclosure</AccordionTrigger>
              <AccordionContent>Disabled</AccordionContent>
            </AccordionItem>
          </Accordion>
          <Tabs defaultValue="first">
            <TabsList aria-label="Specimen tabs">
              <TabsTrigger value="first">First</TabsTrigger>
              <TabsTrigger value="second">Second</TabsTrigger>
              <TabsTrigger value="disabled" disabled>
                Unavailable
              </TabsTrigger>
            </TabsList>
            <TabsContent value="first">First technical panel.</TabsContent>
            <TabsContent value="second">Second technical panel.</TabsContent>
          </Tabs>
        </section>
        <section>
          <h3>Overlays & feedback</h3>
          <div className={styles.row}>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Open dialog</Button>
              </DialogTrigger>
              <DialogContent>
                <div className={styles.row}>
                  <DialogTitle>Dialog specimen</DialogTitle>
                  <DialogDismiss />
                </div>
                <DialogDescription>
                  Technical modal with focus containment and restoration.
                </DialogDescription>
                <label>
                  Modal input
                  <Input />
                </label>
              </DialogContent>
            </Dialog>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline">Open sheet</Button>
              </SheetTrigger>
              <SheetContent>
                <div className={styles.row}>
                  <SheetTitle>Sheet specimen</SheetTitle>
                  <SheetDismiss label="Close sheet" />
                </div>
                <SheetDescription>Technical drawer specimen.</SheetDescription>
                <label>
                  Sheet input
                  <Input />
                </label>
              </SheetContent>
            </Sheet>
            <Button variant="outline" onClick={() => setToast(true)}>
              Show notification
            </Button>
            <Toast
              open={toast}
              onOpenChange={setToast}
              title="Specimen notification"
              description="This is local technical feedback only."
            />
          </div>
        </section>
      </ToastProvider>
    </ThemeScope>
  );
}
export function UIShowcase() {
  return (
    <div className={styles.preview}>
      <h1>UI component preview</h1>
      <p>Phase 03A · Development only · Technical specimens</p>
      <div id="fields" className={styles.themes}>
        <Examples theme="light" />
        <Examples theme="dark" />
      </div>
    </div>
  );
}
