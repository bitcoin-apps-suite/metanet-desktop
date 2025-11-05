import React, { useEffect } from 'react';
import { UserInterface } from '@bsv/brc100-ui-react-components';

interface CustomUserInterfaceProps {
  onWalletReady: any;
  nativeHandlers?: any;
  appVersion?: string;
  appName?: string;
}

const CustomUserInterface: React.FC<CustomUserInterfaceProps> = (props) => {
  // Apply basic dark theme styling only
  useEffect(() => {
    // Apply minimal theming to avoid conflicts
    const applyTheme = () => {
      document.body.style.backgroundColor = '#0F0F0F';
      document.body.style.color = '#FFFFFF';
      document.body.classList.add('bitcoin-apps-suite-theme');
    };

    // Apply theme with a small delay to ensure DOM is ready
    setTimeout(applyTheme, 100);
  }, []);

  // Return the default UserInterface with just theming
  return <UserInterface {...props} />;
};

export default CustomUserInterface;