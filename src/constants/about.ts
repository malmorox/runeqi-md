import { FaGithub, FaBug, FaXTwitter } from 'react-icons/fa6';

const REPOSITORY_URL = 'https://github.com/malmorox/runeqi-md';
const TWITTER_URL = 'https://x.com/runeqimd';
export const LICENSE_URL = 'https://www.apache.org/licenses/LICENSE-2.0';

export const ABOUT_LINKS = [
    { label: 'Source code', href: REPOSITORY_URL, icon: FaGithub },
    { label: 'Issue tracker', href: `${REPOSITORY_URL}/issues`, icon: FaBug },
    { label: '@runeqimd', href: TWITTER_URL, icon: FaXTwitter },
];
