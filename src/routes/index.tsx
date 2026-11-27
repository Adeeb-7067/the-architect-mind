import { createFileRoute } from "@tanstack/react-router";
import { Threshold } from "@/components/site/Threshold";
import { Form } from "@/components/site/Form";
import { Material } from "@/components/site/Material";
import { Light } from "@/components/site/Light";
import { Dissection } from "@/components/site/Dissection";
import { Proportion } from "@/components/site/Proportion";
import { Archive } from "@/components/site/Archive";
import { Atmosphere } from "@/components/site/Atmosphere";
import { Exit } from "@/components/site/Exit";
import { Cursor } from "@/components/site/Cursor";
import { SpatialIndex } from "@/components/site/Index";
import { Practice } from "@/components/site/Practice";
import { Process } from "@/components/site/Process";
import { Voices } from "@/components/site/Voices";


const TITLE = "Atelier Nocte — Interior Architecture";
const DESC =
  "A scroll-driven spatial essay: threshold, form, material, light and proportion, from the interior architecture studio Atelier Nocte.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-void text-ivory">
      <h1 className="sr-only">
        Atelier Nocte — interior architecture studio, Mumbai and Lisbon
      </h1>
      <Cursor />
      <SpatialIndex />
      <Threshold />
      <Practice />
      <Form />
      <Material />
      <Light />
      <Dissection />
      <Proportion />
      <Process />
      <Archive />
      <Voices />
      <Atmosphere />
      <Exit />
    </main>
  );
}

