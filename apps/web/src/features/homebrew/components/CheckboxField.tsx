/** Natives Kontrollkästchen im App-Stil – sendet „on“ bzw. den angegebenen Wert. */
export function CheckboxField(props: {
  readonly name: string;
  readonly label: string;
  readonly checked: boolean;
  readonly value?: string;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm">
      <input
        type="checkbox"
        name={props.name}
        value={props.value}
        defaultChecked={props.checked}
        className="size-4 rounded border-input accent-primary"
      />
      {props.label}
    </label>
  );
}
