// components/layout/SimpleFooter.tsx
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';

function Footer() {
    return (
        <footer className="bg-dark-20 py-6 mt-auto">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <p className="text-gray-400 text-sm mb-2">
                    © {new Date().getFullYear()} MovieDB. All rights reserved.
                </p>
                <div className="flex justify-center gap-4">
                    <a 
                        href="https://github.com/yazanabdalrazak26-del" 
                        target="_blank"
                        className="text-gray-400 hover:text-white transition"
                    >
                        <FontAwesomeIcon icon={faGithub} className="text-xl" />
                    </a>
                </div>
                <p className="text-gray-600 text-xs mt-2">
                    Data provided by TMDB
                </p>
            </div>
        </footer>
    );
}

export default Footer;