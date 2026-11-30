import { Button } from "./Button";

interface Props { title: string; path: string; backTo: string; backLabel: string }

export const NotFound = ({ title, path, backTo, backLabel }: Props) => (
  <div className="docs missing"><h1>{title}</h1><p className="mono">{path}</p><Button to={backTo}>{backLabel}</Button></div>
);
