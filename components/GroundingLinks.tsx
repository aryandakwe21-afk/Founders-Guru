import React from 'react';
import { GroundingLink } from '../types';

interface GroundingLinksProps {
  links: GroundingLink[];
}

const GroundingLinks: React.FC<GroundingLinksProps> = ({ links }) => {
  if (!links || links.length === 0) {
    return null;
  }

  return (
    <div className="mt-4 p-4 bg-primary-light rounded-md border border-blue-200">
      <h3 className="text-lg font-semibold text-text-primary mb-2">Sources:</h3>
      <ul className="list-disc list-inside text-sm text-text-muted">
        {links.map((link, index) => (
          <li key={index} className="mb-1">
            <a 
              href={link.uri} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-primary hover:underline"
            >
              {link.title || link.uri}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default GroundingLinks;