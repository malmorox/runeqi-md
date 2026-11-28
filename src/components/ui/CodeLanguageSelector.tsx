import { useState } from 'react';
import { POPULAR_CODE_LANGUAGES } from '@constants/codeLanguages';

interface CodeLanguageSelectorProps {
    onSelect: (language: string) => void;
}

const CodeLanguageSelector = ({ onSelect }: CodeLanguageSelectorProps) => {
    const [showCustomInput, setShowCustomInput] = useState(false);
    const [customLanguage, setCustomLanguage] = useState('');

    const handleLanguageClick = (language: string) => {
        onSelect(language);
        setShowCustomInput(false);
        setCustomLanguage('');
    };

    const handleCustomSubmit = () => {
        if (customLanguage.trim()) {
            onSelect(customLanguage.trim());
            setCustomLanguage('');
            setShowCustomInput(false);
        }
    };

    if (showCustomInput) {
        return (
            <div className="code-language-custom">
                <div className="code-language-field">
                    <label className="code-language-label">
                        Specify language
                    </label>
                    <input
                        type="text"
                        value={customLanguage}
                        onChange={(e) => setCustomLanguage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleCustomSubmit()}
                        placeholder="ruby, go, rust..."
                        className="dropdown-input"
                        autoFocus
                    />
                </div>
                <div className="code-language-actions">
                    <button
                        onClick={handleCustomSubmit}
                        className="code-language-insert"
                    >
                        Insert
                    </button>
                    <button
                        onClick={() => {
                            setShowCustomInput(false);
                            setCustomLanguage('');
                        }}
                        className="code-language-cancel"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="code-language-picker">
            <div className="code-language-grid">
                {POPULAR_CODE_LANGUAGES.map((lang) => {
                    return (
                        <button
                            key={lang.value}
                            onClick={() => handleLanguageClick(lang.value)}
                            className="code-language-option"
                            title={lang.name}
                        >
                            <lang.icon size={20} />
                        </button>
                    );
                })}
            </div>
            
            <div className="code-language-more">
                <button
                    onClick={() => setShowCustomInput(true)}
                    className="code-language-other"
                >
                    Other language...
                </button>
            </div>
        </div>
    );
};

export default CodeLanguageSelector;