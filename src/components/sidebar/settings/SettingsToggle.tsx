import Switch from '@components/ui/Switch';

const SettingsToggle = ({
    label,
    checked,
    onChange
}: {
    label: string;
    checked: boolean;
    onChange: (v: boolean) => void;
}) => (
    <label className="settings-row">
        {label}
        <Switch checked={checked} onChange={onChange} />
    </label>
);

export default SettingsToggle;
