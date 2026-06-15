import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import { showcaseStyles } from './styles';

interface CopyCodeBlockProps {
  code: string;
}

export const CopyCodeBlock: React.FC<CopyCodeBlockProps> = ({ code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    Clipboard.setString(code);
    setCopied(true);
    Alert.alert('Скопировано', 'Код скопирован в буфер обмена');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <View style={showcaseStyles.codeBlock}>
      <TouchableOpacity style={showcaseStyles.copyButton} onPress={handleCopy}>
        <Text style={showcaseStyles.copyButtonText}>{copied ? '✓ Готово' : 'Копировать'}</Text>
      </TouchableOpacity>
      <Text style={showcaseStyles.codeText}>{code}</Text>
    </View>
  );
};
