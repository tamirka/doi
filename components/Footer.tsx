
import React from 'react';

const Footer = (): React.ReactNode => {
    return (
        <footer className="text-center py-8 border-t border-gray-800 mt-16">
            <p className="text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} Soundwave Animation Director. All Rights Reserved.
            </p>
        </footer>
    );
};

export default Footer;
