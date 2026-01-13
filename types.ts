
export interface PhilosophicalAttributes {
  theism?: string;
  metaphysics?: string;
  epistemology?: string;
  soteriology?: string;
  ethics?: string;
}

export interface NodeData {
  description?: string;
  philosophical_attributes?: PhilosophicalAttributes;
  organizational_structure?: string;
  leads_to?: string;
  quote?: string;
  quote_author?: string;
  icon?: string;
}

export interface WorldviewNode {
  id: string;
  name: string;
  data: NodeData;
  children?: WorldviewNode[];
}

export interface RawNode {
  description?: string;
  quote?: string;
  quote_author?: string;
  icon?: string;
  branches?: string[] | Record<string, RawNode>;
  subtypes?: Record<string, RawNode>;
  historical_lineages?: Record<string, RawNode>;
  examples?: string[] | Record<string, RawNode>;
  philosophical_attributes?: PhilosophicalAttributes;
  organizational_structure?: string;
  leads_to?: string;
}

export interface Thread {
  worldview: string;
  quote: string;
  connection: string;
  source?: string;
}
