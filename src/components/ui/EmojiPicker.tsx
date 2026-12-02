import {
    EmojiPicker,
    type Emoji,
    type EmojiPickerListCategoryHeaderProps,
    type EmojiPickerListEmojiProps,
    type EmojiPickerListRowProps
} from 'frimousse';

interface EmojiSelectorProps {
    onSelect: (emoji: string) => void;
}

const CategoryHeader = ({ category, ...props }: EmojiPickerListCategoryHeaderProps) => (
    <div {...props} className="emoji-picker-category">
        {category.label}
    </div>
);

const Row = ({ children, ...props }: EmojiPickerListRowProps) => (
    <div {...props} className="emoji-picker-row">
        {children}
    </div>
);

const EmojiButton = ({ emoji, ...props }: EmojiPickerListEmojiProps) => (
    <button {...props} className="emoji-picker-emoji">
        {emoji.emoji}
    </button>
);

const EmojiSelector = ({ onSelect }: EmojiSelectorProps) => {
    const handleEmojiSelect = (emoji: Emoji) => {
        onSelect(emoji.emoji);
    };

    return (
        <EmojiPicker.Root className="emoji-picker" onEmojiSelect={handleEmojiSelect}>
            <EmojiPicker.Search className="emoji-picker-search" placeholder="Search emoji..." />
            <EmojiPicker.Viewport className="emoji-picker-viewport panel-scroll">
                <EmojiPicker.Loading className="emoji-picker-loading">Loading…</EmojiPicker.Loading>
                <EmojiPicker.Empty className="emoji-picker-empty">No emoji found.</EmojiPicker.Empty>
                <EmojiPicker.List
                    className="emoji-picker-list"
                    components={{ CategoryHeader, Row, Emoji: EmojiButton }}
                />
            </EmojiPicker.Viewport>
        </EmojiPicker.Root>
    );
};

export default EmojiSelector;
