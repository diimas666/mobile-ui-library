import React, { useState } from 'react';
import { StatusBar } from 'react-native';
import { ShowcaseHome, ComponentDetail } from './src/showcase';
import { ComponentDoc } from './src/showcase/types';

function App(): React.JSX.Element {
  const [selected, setSelected] = useState<ComponentDoc | null>(null);

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
      {selected ? (
        <ComponentDetail component={selected} onBack={() => setSelected(null)} />
      ) : (
        <ShowcaseHome onSelect={setSelected} />
      )}
    </>
  );
}

export default App;
