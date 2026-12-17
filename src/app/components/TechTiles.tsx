import tech, { type TechName } from "@/content/tech";

export default function TechTiles({ names }: { names: TechName[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {names.map((key) => {
        const { name, icon: Icon } = tech[key];
        return (
          <li
            key={key}
            title={name}
            className="flex size-12 items-center justify-center rounded-lg bg-steel/25 backdrop-blur-sm transition-all hover:-translate-y-1 hover:rotate-2"
          >
            <Icon aria-hidden className="size-6" />
            <span className="sr-only">{name}</span>
          </li>
        );
      })}
    </ul>
  );
}
