interface SwitchProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
}

// On/off control: a native checkbox announced as a switch. The thumb is drawn on a sibling, since pseudo-elements
// on inputs aren't reliable
const Switch = ({ checked, onChange }: SwitchProps) => (
    <span className="switch">
        <input
            type="checkbox"
            role="switch"
            checked={checked}
            onChange={e => onChange(e.target.checked)}
            className="switch-input"
        />
        <span aria-hidden className="switch-thumb" />
    </span>
);

export default Switch;
